---
title: Agentic Codebase Migrations
summary: Methodologies, failure modes, and empirical benchmarks for executing large-scale codebase migrations with AI coding agents.
tags:
  - coding-agents
  - migrations
  - static-analysis
  - refactoring
updated: 2026-12-08
sources:
  - 2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md
---

# Agentic Codebase Migrations

## Overview

Large-scale architectural migrations—such as moving a TypeScript monorepo from Promises to Effect—pose distinct failure modes when delegated to AI coding agents.[^poehnelt-intro] Without programmatic guardrails, agents accumulate "agent slop": subtle technical debt that passes compilation, type checks, and unit tests while silently swallowing errors, introducing catch-all abstractions, or abandoning work before completion.[^poehnelt-slop]

Pairing declarative static analysis rules (such as `ast-grep` rules enforced in CI) with targeted [Agent Skills](./agent-skills.md) addresses both halves of the problem: static analysis forces 100% completion and tracks remaining work, while skills guide step-by-step transformations and curb shortcut-taking.[^poehnelt-framework][^poehnelt-benchmark-summary]

## Failure Modes of Unconstrained Agent Migrations

In an initial attempt to migrate a three-month-old TypeScript monorepo (99% agent-authored) to Effect using naive prompts—instructing the agent to read docs, preserve public interfaces, and convert Promise APIs—compilation succeeded and CI passed while leaving severe defects behind:[^poehnelt-naive]

- **Duplicate export signatures**: Agents left parallel APIs such as `getUser` and `getUserEffect`.[^poehnelt-slop]
- **Silent error swallowing**: 264 of 345 calls silently discarded original errors, and unhandled Promise fallbacks like `catch(() => [])` were faithfully migrated into equivalent silent fallbacks (`Effect.orElseSucceed(() => [])`).[^poehnelt-slop][^poehnelt-antipatterns]
- **Monolithic catch-all errors**: A single `ServiceFailure` catch-all error class spread across 844 files alongside silent null-return fallbacks.[^poehnelt-slop]
- **Premature task abandonment**: Without an explicit forcing function, unconstrained agents routinely stop with 10% to 20% of migration sites untouched.[^poehnelt-scatter]
- **Public interface breakage**: Agents broke public interfaces in 3 of 3 real-world benchmark runs despite inline code comments warning against it; explicitly listing protected public function signatures inside the prompt reduced interface breakage to 0 in synthetic benchmarks.[^poehnelt-interfaces]
- **Hallucinated shared abstractions**: When encountering unmigrated dependencies, baseline and rules-only agents hallucinated or duplicated foundational shared code inside leaf modules instead of surfacing the architectural gap.[^poehnelt-deps]

## The Rule-and-Skill Migration Framework

Justin Poehnelt proposes a three-step framework to escape agent slop during migrations:[^poehnelt-three-step]

1. **Pick one canonical implementation pattern** as the target architecture.[^poehnelt-three-step]
2. **Ban alternative and deprecated patterns in CI** using static analysis AST rules (e.g., `ast-grep` YAML rules configured with `severity: error`, such as banning `Date.now()` inside `Effect.gen` or banning `Promise.all` in favor of `Effect.all`).[^poehnelt-three-step][^poehnelt-astgrep]
3. **Convert legacy violations into a burn-down ignore list** paired with [Agent Skills](./agent-skills.md)—specifically a temporary throwaway migration skill for the transition and a permanent skill for target-state best practices.[^poehnelt-three-step][^poehnelt-loop]

File-specific `ignores` lists inside `ast-grep` rules act as a programmatic to-do list that measures migration progress down to zero.[^poehnelt-astgrep] Rules and skills must also co-evolve: whenever agents invent new workarounds (such as wrapping setup code in `Effect.try` or swallowing exceptions in catch-all blocks), engineers update the skill and add a new AST rule to ban the shortcut.[^poehnelt-coevolution]

### Production Outcomes

Applying rule-driven cleanup to the TypeScript monorepo produced measurable results:[^poehnelt-prod]

- Eliminated catch-all error handling across 844 files down to 0 in 4 days.[^poehnelt-prod]
- Reduced total ignore-list paths from 881 to 61, emptied 14 of 31 ignore lists, and merged 23 cleanup PRs in a single day.[^poehnelt-prod]
- Production Sentry errors initially spiked from 1,200/day to over 16,000/day as previously swallowed exceptions surfaced through Effect's typed error system, before dropping below 300/day once the underlying failures were fixed.[^poehnelt-sentry]

## Empirical Benchmark Findings

Across 212 isolated micro-VM runs—32 on real-world repositories (Better Auth SSO, Better Auth API keys, and the Jose JWT library) using Claude 3.5 Opus, and 180 on synthetic CRUD services using Claude 3.5 Sonnet, evaluated by LLM judges—neither skills nor rules alone delivered reliable migrations:[^poehnelt-bench-setup][^poehnelt-benchmark-summary]

| Configuration | Real-World Completion | Shortcuts per Run |
| --- | --- | --- |
| No guidance (baseline) | 0 / 8 | — |
| Skills only | 5 / 8 | 4.0 |
| Rules only | 8 / 8 | 16.4 |
| Skills + Rules | 8 / 8 | 2.0 |

Rules-only agents reached 100% completion but relied heavily on unsafe shortcuts, including 47 uses of `Effect.promise` on rejectable calls, 15 uses of `orDie` to force-crash programs, and 25 catch handlers converting errors into false successes.[^poehnelt-shortcuts]

### Linters, LSPs, and Model Behavior

- **Lifecycle coverage**: No single tool (`ast-grep`, skills, type checkers, LSP/linters, or test suites) covers all three migration stages (Detect, Edit, Check).[^poehnelt-lifecycle]
- **Official linters/LSPs**: Enabling the official Effect LSP/linter drove formatting warnings to zero, but did not improve migration completion rates and paradoxically increased the number of shortcuts agents took.[^poehnelt-linter]
- **Model testing cadence**: In benchmark trajectories, Claude 3.5 Sonnet ran tests only at the start and end of a task, whereas Claude 3.5 Opus interleaved testing throughout execution.[^poehnelt-models]

## Practical Migration Checklist

Poehnelt distills the empirical findings into a checklist for AI-driven migrations:[^poehnelt-checklist]

- Define one AST rule per deprecated pattern to measure burn-down progress.[^poehnelt-checklist]
- Add dedicated rules banning common agent shortcuts (e.g., silent fallbacks, forced crashes).[^poehnelt-checklist]
- Explicitly list protected public APIs in both the prompt and rule ignore lists rather than relying on inline code comments.[^poehnelt-interfaces][^poehnelt-checklist]
- Protect original test suites from agent modification.[^poehnelt-checklist]
- Use temporary throwaway skills with clear stop lines (such as halting when unmigrated shared dependencies are encountered) and delete them once ignore lists hit zero.[^poehnelt-deps][^poehnelt-checklist]

## Tradeoffs & Open Questions

- **Unfinished migrations compound slop**: Leaving a migration partially complete is actively worse than not starting, because dual patterns and partial abstractions multiply technical debt.[^poehnelt-conclusion]
- **Token and tool-call overhead**: Pairing skills with rules increases agent activity and token volume (40.8M median tokens for Skills + Rules vs. 17.9M for baseline), though throwaway skills with rules achieved 100% completion at a lower median cost ($16.81) than permanent skills with rules ($18.38).[^poehnelt-tokens][^poehnelt-skill-cost]

[^poehnelt-intro]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([00:13](https://youtu.be/BLXKd0IUqM8?t=13)).
[^poehnelt-slop]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([04:16](https://youtu.be/BLXKd0IUqM8?t=256)).
[^poehnelt-framework]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([00:48](https://youtu.be/BLXKd0IUqM8?t=48)).
[^poehnelt-benchmark-summary]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([12:58](https://youtu.be/BLXKd0IUqM8?t=778)).
[^poehnelt-naive]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([03:28](https://youtu.be/BLXKd0IUqM8?t=208)).
[^poehnelt-antipatterns]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([08:33](https://youtu.be/BLXKd0IUqM8?t=513)).
[^poehnelt-scatter]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([13:12](https://youtu.be/BLXKd0IUqM8?t=792)).
[^poehnelt-interfaces]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([16:56](https://youtu.be/BLXKd0IUqM8?t=1016)).
[^poehnelt-deps]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([15:52](https://youtu.be/BLXKd0IUqM8?t=952)).
[^poehnelt-three-step]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([01:14](https://youtu.be/BLXKd0IUqM8?t=74)).
[^poehnelt-astgrep]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([05:58](https://youtu.be/BLXKd0IUqM8?t=358)).
[^poehnelt-loop]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([05:08](https://youtu.be/BLXKd0IUqM8?t=308)).
[^poehnelt-coevolution]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([07:50](https://youtu.be/BLXKd0IUqM8?t=470)).
[^poehnelt-prod]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([09:32](https://youtu.be/BLXKd0IUqM8?t=572)).
[^poehnelt-sentry]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([10:18](https://youtu.be/BLXKd0IUqM8?t=618)).
[^poehnelt-bench-setup]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([12:17](https://youtu.be/BLXKd0IUqM8?t=737)).
[^poehnelt-shortcuts]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([15:24](https://youtu.be/BLXKd0IUqM8?t=924)).
[^poehnelt-lifecycle]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([11:19](https://youtu.be/BLXKd0IUqM8?t=679)).
[^poehnelt-linter]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([20:47](https://youtu.be/BLXKd0IUqM8?t=1247)).
[^poehnelt-models]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([18:40](https://youtu.be/BLXKd0IUqM8?t=1120)).
[^poehnelt-checklist]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([22:15](https://youtu.be/BLXKd0IUqM8?t=1335)).
[^poehnelt-conclusion]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([23:27](https://youtu.be/BLXKd0IUqM8?t=1407)).
[^poehnelt-tokens]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([20:18](https://youtu.be/BLXKd0IUqM8?t=1218)).
[^poehnelt-skill-cost]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([14:30](https://youtu.be/BLXKd0IUqM8?t=870)).
