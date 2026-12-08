---
title: Agent Skills
summary: Reusable and disposable context instruction sets that guide AI coding agents through architectural conventions and codebase transformations.
tags:
  - coding-agents
  - skills
  - prompting
  - migrations
updated: 2026-12-08
sources:
  - 2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md
---

# Agent Skills

## Overview

Agent skills are structured prompt or procedural instruction sets provided to AI coding agents to guide how they write new code or transform existing code.[^poehnelt-loop] In the context of [Agentic Codebase Migrations](./agentic-codebase-migrations.md), Justin Poehnelt distinguishes between two complementary tiers of skills: **permanent skills** and **throwaway skills**.[^poehnelt-tiers]

## Permanent vs. Throwaway Skills

- **Permanent skills** evolve slowly and capture enduring target-state best practices and architectural conventions (such as tagged errors, retries, and layer design in Effect).[^poehnelt-tiers]
- **Throwaway skills** are ephemeral, procedural migration guides crafted for a one-time transition from a legacy pattern to a target pattern, designed to be deleted within days once static analysis ignore lists reach zero.[^poehnelt-tiers]

HumanLayer's open-source repository independently adopted the same dual-skill pattern, pairing an `effect-program-design` permanent skill with a `migrate-orpc-to-effect` throwaway skill.[^poehnelt-humanlayer]

### Co-Evolution with Static Analysis Rules

During active migrations, skills and static analysis rules co-evolve: as agents invent new shortcuts (for example, wrapping setup code in `Effect.try` or swallowing exceptions in catch-all blocks), developers update the skill to prohibit the pattern and add a corresponding `ast-grep` rule to enforce the ban programmatically.[^poehnelt-coevolution]

## Empirical Impact on Agent Behavior

Across a 212-run benchmark evaluating Effect migrations on real-world and synthetic repositories, throwaway skills outperformed permanent skills during transitions because they specify explicit transformation steps from legacy code to target code rather than only describing the desired end state:[^poehnelt-bench-setup][^poehnelt-skill-comparison]

- **Completion and cost**: Without static analysis rules, a throwaway skill achieved 99% migration completion compared to 84% for a permanent skill and 77% for the unguided baseline. Paired with rules, the throwaway skill reached 100% completion at a lower median cost ($16.81 vs. $18.38).[^poehnelt-skill-comparison]
- **Faster time to first edit**: Baseline agents spent the first 51% of execution time reading files before making their first edit, whereas skill-equipped agents began editing at 28% of execution time.[^poehnelt-gantt]
- **Higher verification and edit activity**: Skill-guided runs executed roughly twice as many shell commands (152 vs. 76 baseline) and more file edits (44 vs. 29 baseline), reflecting active refactoring and compilation checks.[^poehnelt-tools]
- **Architectural discipline**: When encountering unmigrated shared dependencies, skill-guided agents stopped and reported the architectural gap rather than hallucinating or duplicating foundational code in leaf modules.[^poehnelt-deps]
- **Explanatory documentation**: Skill-prompted agents wrote explanatory comments on 75% to 78% of fallback handlers (versus 0% for baseline), documenting edge cases and retries instead of silently ignoring errors.[^poehnelt-comments]

## Tradeoffs & Limitations

- **Insufficient on their own for 100% completion**: In real-world repository benchmarks, skills alone completed only 5 of 8 runs (averaging 4.0 shortcuts per run), because agents frequently stopped early without a programmatic forcing function like CI-enforced AST rules.[^poehnelt-bench-results][^poehnelt-scatter]
- **Higher token consumption**: Skill runs consumed 2.6x the token volume of baseline runs (46.6M median tokens vs. 17.9M baseline; 40.8M for Skills + Rules).[^poehnelt-tokens]

[^poehnelt-loop]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([05:08](https://youtu.be/BLXKd0IUqM8?t=308)).
[^poehnelt-tiers]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([06:38](https://youtu.be/BLXKd0IUqM8?t=398)).
[^poehnelt-humanlayer]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([07:26](https://youtu.be/BLXKd0IUqM8?t=446)).
[^poehnelt-coevolution]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([07:50](https://youtu.be/BLXKd0IUqM8?t=470)).
[^poehnelt-bench-setup]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([12:17](https://youtu.be/BLXKd0IUqM8?t=737)).
[^poehnelt-skill-comparison]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([14:30](https://youtu.be/BLXKd0IUqM8?t=870)).
[^poehnelt-gantt]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([18:18](https://youtu.be/BLXKd0IUqM8?t=1098)).
[^poehnelt-tools]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([19:48](https://youtu.be/BLXKd0IUqM8?t=1188)).
[^poehnelt-deps]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([15:52](https://youtu.be/BLXKd0IUqM8?t=952)).
[^poehnelt-comments]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([17:33](https://youtu.be/BLXKd0IUqM8?t=1053)).
[^poehnelt-bench-results]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([12:58](https://youtu.be/BLXKd0IUqM8?t=778)).
[^poehnelt-scatter]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([13:12](https://youtu.be/BLXKd0IUqM8?t=792)).
[^poehnelt-tokens]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([20:18](https://youtu.be/BLXKd0IUqM8?t=1218)).
