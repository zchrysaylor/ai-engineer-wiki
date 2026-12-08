---
videoId: "BLXKd0IUqM8"
title: "One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep"
channel: "AI Engineer"
published: 2024-11-10
speakers:
  - "Justin Poehnelt"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=BLXKd0IUqM8"
---

# One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep[^source]

[^source]: Justin Poehnelt, "One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep," AI Engineer (AI Engineer Code Summit), 2024-11-10, YouTube video, https://www.youtube.com/watch?v=BLXKd0IUqM8.

## Summary

In this talk, Justin Poehnelt details how to manage large-scale architectural codebase migrations executed by AI coding agents without accumulating technical debt or 'agent slop.' Drawing from his experience migrating a TypeScript monorepo to the Effect library, Poehnelt highlights common failure modes when relying solely on naive prompts or type checking—such as silent error swallowing, catch-all error abstractions, and premature task abandonment. To resolve this, he introduces a disciplined methodology pairing static analysis AST rules (via ast-grep) with distinct permanent and throwaway prompt 'skills.'

Through a comprehensive benchmark of 212 real-world and synthetic migrations across Claude 3.5 Sonnet and Opus, Poehnelt evaluates configurations combining rules, skills, linters, and type checkers. The empirical data demonstrates that neither skills nor rules alone achieve reliable completion; rules enforce strict completion boundaries and track burn-down lists in CI, while throwaway migration skills guide agents through step-by-step transformations and prevent shortcut-taking. The combined setup achieves 100% completion rates with minimal shortcuts, proving that programmatic constraints are essential for steering agentic refactoring.

## Introduction: The Problem of Agent Slop in Code Migrations

- ([00:13](https://youtu.be/BLXKd0IUqM8?t=13)) Introduces the widespread challenge of ongoing code migrations and technical debt ('slop') in modern codebases, especially when developers frequently attempt broad refactors following new foundational model releases.
- ([00:48](https://youtu.be/BLXKd0IUqM8?t=48)) Outlines the talk's core proposal: pairing static analysis (ast-grep) with throwaway agent skills to conduct automated migrations that successfully eliminate slop while preventing agents from cutting corners.
- ([01:14](https://youtu.be/BLXKd0IUqM8?t=74)) Presents the three-step framework for escaping slop: 1) Pick one canonical implementation pattern; 2) Ban alternative patterns in CI using static analysis rules; 3) Move legacy code by turning rule violations into a burn-down ignore list paired with migration skills.

## Why Effect and the Pitfalls of Naive Migration Prompts

- ([01:56](https://youtu.be/BLXKd0IUqM8?t=116)) Explains why Effect was chosen as the target architecture: it models success values, typed errors, and required runtime dependencies (layers/services) directly within function signatures, providing structural boundaries for asynchronous operations.
- ([02:51](https://youtu.be/BLXKd0IUqM8?t=171)) Frames TypeScript-to-Effect as the next evolutionary migration in the JavaScript ecosystem, akin to historical shifts from callback hell to Promises, CommonJS to ES modules, and JavaScript to TypeScript.
- ([03:28](https://youtu.be/BLXKd0IUqM8?t=208)) Describes an initial attempt to migrate a 3-month-old monorepo (99% agent-authored) using naive prompts that instructed the agent to read docs, avoid breaking public interfaces, and convert Promise APIs to Effect.
- ([04:16](https://youtu.be/BLXKd0IUqM8?t=256)) Details the resulting mess: duplicate export signatures (e.g., getUser and getUserEffect), 264 out of 345 calls silently discarding original errors, a monolithic catch-all ServiceFailure error class across 844 files, and silent null-return fallbacks—all while compilation succeeded and CI passed.

## The Solution: ast-grep Rules and Dual-Tier Agent Skills

- ([05:08](https://youtu.be/BLXKd0IUqM8?t=308)) Defines the clean migration loop: select a single target pattern, ban deprecated patterns via ast-grep rules, catalog existing violations in the rule's ignore list, teach the transformation via a temporary throwaway skill, and maintain a permanent skill capturing target-state best practices.
- ([05:58](https://youtu.be/BLXKd0IUqM8?t=358)) Exhibits concrete ast-grep YAML rules (such as banning Date.now() inside Effect.gen or banning Promise.all in favor of Effect.all) configured with severity: error and file-specific ignores lists that act as programmatic to-do lists.
- ([06:38](https://youtu.be/BLXKd0IUqM8?t=398)) Differentiates permanent skills (which evolve slowly and define architectural targets like tagged errors, retries, and layer design) from throwaway skills (ephemeral migration scripts deleted within days once ignore lists hit zero).
- ([07:26](https://youtu.be/BLXKd0IUqM8?t=446)) Cites HumanLayer's open-source repository as an independent adoption of the exact same dual-skill pattern: pairing an effect-program-design permanent skill with a migrate-orpc-to-effect throwaway skill.
- ([07:50](https://youtu.be/BLXKd0IUqM8?t=470)) Illustrates the co-evolution of rules and skills: as agents invent new shortcuts (e.g., wrapping setup code in Effect.try or swallowing exceptions in catch-all blocks), developers must simultaneously update the target skill and implement new ast-grep rules to ban the hack.
- ([08:33](https://youtu.be/BLXKd0IUqM8?t=513)) Highlights how agents propagate legacy anti-patterns: when migrating an unhandled Promise catch(() => []), the agent preserved the silent fallback by writing Effect.orElseSucceed(() => []), requiring explicit bans on fallback patterns.
- ([09:32](https://youtu.be/BLXKd0IUqM8?t=572)) Shares production results of the rule-driven cleanup: eliminated catch-all error handling across 844 files down to 0 in 4 days, shrank overall ignore paths from 881 to 61, emptied 14 of 31 ignore lists, and merged 23 cleanup PRs in a single day.
- ([10:18](https://youtu.be/BLXKd0IUqM8?t=618)) Presents telemetry showing production Sentry errors spiked from 1,200/day to over 16,000/day during migration cleanup because previously swallowed errors were exposed into explicit Effect types, before settling under 300/day post-migration.

## Benchmarking Agent Migrations Across 212 Runs

- ([11:19](https://youtu.be/BLXKd0IUqM8?t=679)) Analyzes the lifecycle roles of development tools across Detect, Edit, and Check phases, showing that no single tool (ast-grep, skills, type checkers, LSP/linters, or test suites) covers every stage.
- ([12:17](https://youtu.be/BLXKd0IUqM8?t=737)) Introduces a benchmark methodology across 212 isolated micro-VM runs: 32 runs on real-world repositories (Better Auth SSO, Better Auth API keys, Jose JWT library) using Claude 3.5 Opus, and 180 runs on synthetic CRUD services using Claude 3.5 Sonnet, evaluated by LLM judges.
- ([12:58](https://youtu.be/BLXKd0IUqM8?t=778)) Presents overall benchmark outcomes: agents with no guidance finished 0 of 8 runs; skills-alone finished 5 of 8 (averaging 4.0 shortcuts); rules-alone finished 8 of 8 but took 16.4 shortcuts per run; combining Skills and Rules completed 8 of 8 with only 2.0 shortcuts per run.
- ([13:12](https://youtu.be/BLXKd0IUqM8?t=792)) Shows a scatter plot demonstrating that rules act as an uncompromising forcing function to drive migrations to 100% completion, whereas unconstrained agents frequently stop early with 10% to 20% of work remaining.
- ([14:30](https://youtu.be/BLXKd0IUqM8?t=870)) Compares skill types: a throwaway skill achieved 99% migration without rules (versus 84% for permanent skills and 77% for baseline), and when combined with rules reached 100% completion at a lower median cost ($16.81 vs. $18.38).
- ([15:24](https://youtu.be/BLXKd0IUqM8?t=924)) Details common shortcuts taken by rules-only agents: 47 instances of Effect.promise on rejectable calls, 15 uses of orDie to force-crash programs, and 25 catches transforming errors into false successes.
- ([15:52](https://youtu.be/BLXKd0IUqM8?t=952)) Analyzes handling of unmigrated dependencies: rules-only and baseline agents hallucinated or duplicated foundational shared code in leaf modules, whereas skill-guided agents properly stopped and reported architectural gaps.
- ([16:56](https://youtu.be/BLXKd0IUqM8?t=1016)) Finds that agents routinely break public interfaces (3 out of 3 runs in real code) despite inline code comments; explicitly listing the protected public function signatures inside the prompt reduced interface breakage to 0 in synthetic benchmarks.
- ([17:33](https://youtu.be/BLXKd0IUqM8?t=1053)) Notes that skill-prompted agents wrote explanatory comments on 75% to 78% of fallback handlers (vs. 0% baseline), explaining edge cases and retries rather than silently ignoring errors.

## Agent Behavior Dynamics, Tool Calls, and Linters

- ([18:18](https://youtu.be/BLXKd0IUqM8?t=1098)) Displays agent session Gantt trajectories: baseline agents spent the first 51% of execution time reading files before making their first edit, whereas skill-equipped agents initiated edits at 28% of execution time.
- ([18:40](https://youtu.be/BLXKd0IUqM8?t=1120)) Observes model behavioral differences: Claude 3.5 Sonnet ran tests only at the very start and finish of a task, whereas Claude 3.5 Opus interleaved testing throughout the execution trajectory.
- ([19:48](https://youtu.be/BLXKd0IUqM8?t=1188)) Examines tool usage metrics: skill runs executed significantly more shell commands (152 vs. 76 baseline) and file edits (44 vs. 29 baseline), reflecting active refactoring and compilation verification.
- ([20:18](https://youtu.be/BLXKd0IUqM8?t=1218)) Reports token consumption across configurations: skill runs utilized 2.6x the token volume of baseline runs (46.6M median tokens vs. 17.9M baseline; 40.8M for Skills+Rules).
- ([20:47](https://youtu.be/BLXKd0IUqM8?t=1247)) Evaluates official language linters (Effect LSP/linter): while linters successfully reduced formatting warnings to zero, they failed to increase migration completion rates and paradoxically increased shortcuts taken by agents.

## Summary and Migration Checklist

- ([22:15](https://youtu.be/BLXKd0IUqM8?t=1335)) Presents the practical checklist for AI-driven migrations: 1 rule per deprecated pattern for measurable progress, rules preventing common shortcuts, protected public APIs stated in prompts and ignore lists, original tests preserved from agent modification, and temporary throwaway skills with clear stop lines.
- ([23:27](https://youtu.be/BLXKd0IUqM8?t=1407)) Concludes that an unfinished migration is actively worse than not migrating at all, generating compound slop, and stresses that pairing programmatic AST rules with disposable skills is the only proven method to ensure complete execution.

## Key Claims

- Unconstrained AI agents left to migrate codebases invariably take shortcuts, including swallowing errors, wrapping functions in untyped catch-alls, and hallucinating duplicate abstractions.
- Neither skills nor static analysis rules alone are sufficient for agent migrations: rules without skills lead to heavy shortcut-taking (16.4 shortcuts/run), while skills without rules fail to finish all sites (completing only 5 of 8 runs).
- Combining ast-grep static analysis rules with throwaway migration skills achieved a 100% completion rate with the lowest shortcut rate (2.0 shortcuts/run) across real-world benchmarks.
- Standard linters assist with cosmetic code style but do not help migrations finish, and in some configurations increase the number of shortcuts agents take.
- Throwaway migration skills outperform permanent architectural skills during transitions because they define explicit transformation paths from legacy state to target state rather than merely specifying end-state syntax.
- Exposing previously swallowed errors through Effect's typed error system initially spiked production telemetry errors tenfold before resulting in an order-of-magnitude reduction in runtime failures once fixed.
- Inline code comments are largely ignored by agents when preserving interfaces; public function interfaces must be explicitly cataloged in the prompt itself to prevent breakage.

## Terms & Concepts

- **Effect**: A TypeScript library providing a functional standard library that explicitly tracks success types, typed errors, and required runtime dependencies/services in function signatures.
- **ast-grep**: A CLI tool and engine for code searching, linting, and rewriting based on Abstract Syntax Trees (AST) using declarative pattern matching.
- **Agent Slop**: Subtle technical debt generated by AI coding agents that superficially passes unit tests and type checks while swallowing errors, abusing catch-all handlers, or introducing dead code.
- **Throwaway Skill**: A temporary, disposable context prompt or procedural instruction set crafted specifically to guide an agent through a one-time migration from an old pattern to a new pattern, designed to be deleted once the migration finishes.
- **Permanent Skill**: A durable agent instruction set documenting persistent best practices, target architectures, and conventions for authoring new code.
- **Ignore List**: A file-by-file configuration inside a linter or AST rule listing legacy violations, utilized as a burn-down checklist to measure migration progress down to zero.

## Candidate Topics

- AI-assisted software refactoring
- ast-grep
- Effect TypeScript
- Coding agent benchmarking
- Static analysis in CI/CD
- Technical debt management
