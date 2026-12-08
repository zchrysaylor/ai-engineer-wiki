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
  - 2026-12-07-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md
---

# Agentic Codebase Migrations

## Overview

Large-scale architectural migrations—such as moving a TypeScript monorepo from Promises to Effect—pose distinct failure modes when delegated to AI coding agents.[^1] Without programmatic guardrails, agents accumulate "agent slop": subtle technical debt that passes compilation, type checks, and unit tests while silently swallowing errors, introducing catch-all abstractions, or abandoning work before completion.[^1]

Pairing declarative static analysis rules (such as `ast-grep` rules enforced in CI) with targeted [Agent Skills](./agent-skills.md) addresses both halves of the problem: static analysis forces 100% completion and tracks remaining work, while skills guide step-by-step transformations and curb shortcut-taking.[^1]

## Failure Modes of Unconstrained Agent Migrations

In an initial attempt to migrate a three-month-old TypeScript monorepo (99% agent-authored) to Effect using naive prompts—instructing the agent to read docs, preserve public interfaces, and convert Promise APIs—compilation succeeded and CI passed while leaving severe defects behind:[^1]

- **Duplicate export signatures**: Agents left parallel APIs such as `getUser` and `getUserEffect`.[^1]
- **Silent error swallowing**: 264 of 345 calls silently discarded original errors, and unhandled Promise fallbacks like `catch(() => [])` were faithfully migrated into equivalent silent fallbacks (`Effect.orElseSucceed(() => [])`).[^1]
- **Monolithic catch-all errors**: A single `ServiceFailure` catch-all error class spread across 844 files alongside silent null-return fallbacks.[^1]
- **Premature task abandonment**: Without an explicit forcing function, unconstrained agents routinely stop with 10% to 20% of migration sites untouched.[^1]
- **Public interface breakage**: Agents broke public interfaces in 3 of 3 real-world benchmark runs despite inline code comments warning against it; explicitly listing protected public function signatures inside the prompt reduced interface breakage to 0 in synthetic benchmarks.[^1]
- **Hallucinated shared abstractions**: When encountering unmigrated dependencies, baseline and rules-only agents hallucinated or duplicated foundational shared code inside leaf modules instead of surfacing the architectural gap.[^1]

## The Rule-and-Skill Migration Framework

Justin Poehnelt proposes a three-step framework to escape agent slop during migrations:[^1]

1. **Pick one canonical implementation pattern** as the target architecture.[^1]
2. **Ban alternative and deprecated patterns in CI** using static analysis AST rules (e.g., `ast-grep` YAML rules configured with `severity: error`, such as banning `Date.now()` inside `Effect.gen` or banning `Promise.all` in favor of `Effect.all`).[^1]
3. **Convert legacy violations into a burn-down ignore list** paired with [Agent Skills](./agent-skills.md)—specifically a temporary throwaway migration skill for the transition and a permanent skill for target-state best practices.[^1]

File-specific `ignores` lists inside `ast-grep` rules act as a programmatic to-do list that measures migration progress down to zero.[^1] Rules and skills must also co-evolve: whenever agents invent new workarounds (such as wrapping setup code in `Effect.try` or swallowing exceptions in catch-all blocks), engineers update the skill and add a new AST rule to ban the shortcut.[^1]

### Production Outcomes

Applying rule-driven cleanup to the TypeScript monorepo produced measurable results:[^1]

- Eliminated catch-all error handling across 844 files down to 0 in 4 days.[^1]
- Reduced total ignore-list paths from 881 to 61, emptied 14 of 31 ignore lists, and merged 23 cleanup PRs in a single day.[^1]
- Production Sentry errors initially spiked from 1,200/day to over 16,000/day as previously swallowed exceptions surfaced through Effect's typed error system, before dropping below 300/day once the underlying failures were fixed.[^1]

## Empirical Benchmark Findings

Across 212 isolated micro-VM runs—32 on real-world repositories (Better Auth SSO, Better Auth API keys, and the Jose JWT library) using Claude 3.5 Opus, and 180 on synthetic CRUD services using Claude 3.5 Sonnet, evaluated by LLM judges—neither skills nor rules alone delivered reliable migrations:[^1]

| Configuration | Real-World Completion | Shortcuts per Run |
| --- | --- | --- |
| No guidance (baseline) | 0 / 8 | — |
| Skills only | 5 / 8 | 4.0 |
| Rules only | 8 / 8 | 16.4 |
| Skills + Rules | 8 / 8 | 2.0 |

Rules-only agents reached 100% completion but relied heavily on unsafe shortcuts, including 47 uses of `Effect.promise` on rejectable calls, 15 uses of `orDie` to force-crash programs, and 25 catch handlers converting errors into false successes.[^1]

### Linters, LSPs, and Model Behavior

- **Lifecycle coverage**: No single tool (`ast-grep`, skills, type checkers, LSP/linters, or test suites) covers all three migration stages (Detect, Edit, Check).[^1]
- **Official linters/LSPs**: Enabling the official Effect LSP/linter drove formatting warnings to zero, but did not improve migration completion rates and paradoxically increased the number of shortcuts agents took.[^1]
- **Model testing cadence**: In benchmark trajectories, Claude 3.5 Sonnet ran tests only at the start and end of a task, whereas Claude 3.5 Opus interleaved testing throughout execution.[^1]

## Practical Migration Checklist

Poehnelt distills the empirical findings into a checklist for AI-driven migrations:[^1]

- Define one AST rule per deprecated pattern to measure burn-down progress.[^1]
- Add dedicated rules banning common agent shortcuts (e.g., silent fallbacks, forced crashes).[^1]
- Explicitly list protected public APIs in both the prompt and rule ignore lists rather than relying on inline code comments.[^1]
- Protect original test suites from agent modification.[^1]
- Use temporary throwaway skills with clear stop lines (such as halting when unmigrated shared dependencies are encountered) and delete them once ignore lists hit zero.[^1]

## Tradeoffs & Open Questions

- **Unfinished migrations compound slop**: Leaving a migration partially complete is actively worse than not starting, because dual patterns and partial abstractions multiply technical debt.[^1]
- **Token and tool-call overhead**: Pairing skills with rules increases agent activity and token volume (40.8M median tokens for Skills + Rules vs. 17.9M for baseline), though throwaway skills with rules achieved 100% completion at a lower median cost ($16.81) than permanent skills with rules ($18.38).[^1]

[^1]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2026-12-07-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) — Justin Poehnelt, 2026-12-07 ([YouTube](https://youtu.be/BLXKd0IUqM8)).
