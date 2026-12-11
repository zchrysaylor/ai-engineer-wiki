---
title: Agent Skills
summary: Reusable and disposable context instruction sets that guide AI coding agents through architectural conventions and codebase transformations.
tags:
  - coding-agents
  - skills
  - prompting
  - migrations
updated: 2026-12-11
sources:
  - 2026-12-07-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md
  - 2026-12-09-afk-engineering-part-1-from-terminal-to-remote-agents-gurwzk.md
  - 2026-12-09-afk-engineering-part-2-gemini-managed-agents-philipp-sch-8y9s9n.md
  - 2026-12-11-forget-agi-you-re-surrounded-by-low-hanging-fruit-zqhioi.md
---

# Agent Skills

## Overview

Agent skills are structured prompt or procedural instruction sets provided to AI coding agents to guide how they write new code or transform existing code.[^1] In the context of [Agentic Codebase Migrations](./agentic-codebase-migrations.md), Justin Poehnelt distinguishes between two complementary tiers of skills: **permanent skills** and **throwaway skills**.[^1]

## Permanent vs. Throwaway Skills

- **Permanent skills** evolve slowly and capture enduring target-state best practices and architectural conventions (such as tagged errors, retries, and layer design in Effect).[^1]
- **Throwaway skills** are ephemeral, procedural migration guides crafted for a one-time transition from a legacy pattern to a target pattern, designed to be deleted within days once static analysis ignore lists reach zero.[^1]

HumanLayer's open-source repository independently adopted the same dual-skill pattern, pairing an `effect-program-design` permanent skill with a `migrate-orpc-to-effect` throwaway skill.[^1]

### Co-Evolution with Static Analysis Rules

During active migrations, skills and static analysis rules co-evolve: as agents invent new shortcuts (for example, wrapping setup code in `Effect.try` or swallowing exceptions in catch-all blocks), developers update the skill to prohibit the pattern and add a corresponding `ast-grep` rule to enforce the ban programmatically.[^1]

## Empirical Impact on Agent Behavior

Across a 212-run benchmark evaluating Effect migrations on real-world and synthetic repositories, throwaway skills outperformed permanent skills during transitions because they specify explicit transformation steps from legacy code to target code rather than only describing the desired end state:[^1]

- **Completion and cost**: Without static analysis rules, a throwaway skill achieved 99% migration completion compared to 84% for a permanent skill and 77% for the unguided baseline. Paired with rules, the throwaway skill reached 100% completion at a lower median cost ($16.81 vs. $18.38).[^1]
- **Faster time to first edit**: Baseline agents spent the first 51% of execution time reading files before making their first edit, whereas skill-equipped agents began editing at 28% of execution time.[^1]
- **Higher verification and edit activity**: Skill-guided runs executed roughly twice as many shell commands (152 vs. 76 baseline) and more file edits (44 vs. 29 baseline), reflecting active refactoring and compilation checks.[^1]
- **Architectural discipline**: When encountering unmigrated shared dependencies, skill-guided agents stopped and reported the architectural gap rather than hallucinating or duplicating foundational code in leaf modules.[^1]
- **Explanatory documentation**: Skill-prompted agents wrote explanatory comments on 75% to 78% of fallback handlers (versus 0% for baseline), documenting edge cases and retries instead of silently ignoring errors.[^1]

## Interactive Elicitation Skills, Cognitive Ergonomics, and Workflow Templates

Beyond static procedural guides, custom agent skills can be designed to actively pull implicit context out of human developers.[^2] In Google Antigravity, Ivan Leo (2026-12-09) uses a **"Grill Me" skill**—a custom prompt where the agent interviews the developer to surface unwritten edge cases, priorities, and implicit engineering rules before or during implementation (see [Autonomous Engineering Workflows](./autonomous-engineering-workflows.md)).[^2]

However, evaluating Matt Pocock's `grill-me` skill, Lucas Meijer (2026-12-11) observes that reading large markdown walls of multiple-choice questions induces reading and decision fatigue over time.[^4] To improve **cognitive ergonomics**, Meijer created **`lplan`** (`github.com/lucasmeijer/lucas-skills`), which formats agent recommendations into top-level decision statements with expandable fold-out details for rationale and alternatives, paired with a shorthand response protocol (e.g., typing `3b` approves items 1–2, selects alternative 3b, and tells the agent items 4+ were unread).[^4] Meijer also relies on compact static workflow prompt templates—such as `/simplify` (post-implementation refactoring to reuse shared code, delete dead code, and clean up shortcuts) and `/land` (commit, push, rebase when necessary, and delete the workspace).[^4]

Both migration workflows and general AFK engineering emphasize active lifecycle management for skills and rules rather than letting instructions accumulate indefinitely:[^1][^2][^4]

- **Encode repeated friction**: Under Leo's "Twice Is a Pattern" rule (`Hit Friction → Notice Twice → Encode into Rule/Tool → Delete Stale Rules`), any instruction or code review comment repeated twice to an agent is codified into a persistent rule, linter, or hook.[^2] Similarly, Meijer (2026-12-11) recommends creating an automation skill or template after repeating a manual task 2–3 times.[^4]
- **Prune stale instructions**: Just as Poehnelt deletes throwaway migration skills once static analysis ignore lists reach zero[^1], Leo audits agent retrospectives weekly to delete stale rules and keep instruction sets tight.[^2]

## Layered Knowledge and Progressive Disclosure

In **Gemini Managed Agents**, Philipp Schmid (2026-12-09) organizes agent instructions into a three-layer knowledge architecture designed to avoid bloating system prompts with every tool or workflow specification upfront:[^3]

1. **System Instructions**: Core agent identity.[^3]
2. **`AGENTS.md`**: Always-loaded core guidelines.[^3]
3. **`SKILL.md` (Progressive Disclosure)**: Task-specific skill specs mounted dynamically into context based on task requirements rather than embedded in static system instructions.[^3]

## Tradeoffs & Limitations

- **Insufficient on their own for 100% completion**: In real-world repository benchmarks, skills alone completed only 5 of 8 runs (averaging 4.0 shortcuts per run), because agents frequently stopped early without a programmatic forcing function like CI-enforced AST rules.[^1]
- **Higher token consumption**: Skill runs consumed 2.6x the token volume of baseline runs (46.6M median tokens vs. 17.9M baseline; 40.8M for Skills + Rules).[^1]

[^1]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2026-12-07-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) — Justin Poehnelt, 2026-12-07 ([YouTube](https://youtu.be/BLXKd0IUqM8)).
[^2]: [AFK Engineering (Part 1): From Terminal to Remote Agents](../sources/2026-12-09-afk-engineering-part-1-from-terminal-to-remote-agents-gurwzk.md) — Ivan Leo (Google DeepMind), 2026-12-09 ([YouTube](https://youtu.be/GURwzKssTnk)).
[^3]: [AFK Engineering (Part 2): Gemini Managed Agents — Philipp Schmid, Google DeepMind](../sources/2026-12-09-afk-engineering-part-2-gemini-managed-agents-philipp-sch-8y9s9n.md) — Philipp Schmid (Google DeepMind), 2026-12-09 ([YouTube](https://youtu.be/8y9S9nh60zQ)).
[^4]: [Forget AGI. You're Surrounded by Low-Hanging Fruit](../sources/2026-12-11-forget-agi-you-re-surrounded-by-low-hanging-fruit-zqhioi.md) — Lucas Meijer, 2026-12-11 ([YouTube](https://youtu.be/-ZQHi-OiED0)).
