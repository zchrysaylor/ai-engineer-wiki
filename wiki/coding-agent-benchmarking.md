---
title: Coding Agent Benchmarking
summary: Methodologies and metrics for evaluating AI coding agents, moving beyond pass/fail accuracy to measure tokens per solved task, shortcuts, and behavioral trajectories.
tags:
  - coding-agents
  - benchmarking
  - evaluation
  - token-efficiency
updated: 2026-12-08
sources:
  - 2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md
  - 2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md
---

# Coding Agent Benchmarking

## Overview

Evaluating AI coding agents requires looking well beyond binary pass/fail accuracy. Empirical studies across both large-scale [Agentic Codebase Migrations](./agentic-codebase-migrations.md) and [Agent Harness Design](./agent-harness-design.md) demonstrate that headline pass rates routinely conceal critical differences in code quality, shortcut-taking, token consumption, cache efficiency, and cost per solved task.[^poehnelt-benchmark-summary][^schmid-350-suite][^schmid-future-metrics]

## Why Accuracy Alone Is Misleading

Two distinct failure modes show why accuracy metrics are insufficient on their own:

- **Hidden technical debt and shortcuts**: In migration benchmarks, agents given static analysis rules without [Agent Skills](./agent-skills.md) achieved 8/8 completion while taking an average of 16.4 unsafe shortcuts per run (such as forcing crashes with `orDie` or converting errors into false successes), whereas pairing rules with skills achieved 8/8 completion with only 2.0 shortcuts per run.[^poehnelt-benchmark-summary][^poehnelt-shortcuts]
- **Hidden token and cost waste**: Frontier models are capable enough to work around clumsy harnesses and still pass tasks, causing accuracy scores to cluster tightly while masking severe resource waste.[^schmid-future-metrics] Across a 350+ task suite with Gemini 4 Argon, four harness configurations landed within 6 percentage points in accuracy (72.7%–78.5%), yet token consumption varied by up to 39% and cost per task varied by roughly 2x ($2.33 to $5.33).[^schmid-350-suite]

## Core Evaluation Metrics

### Tokens per Solved Task and Cost

Philipp Schmid argues that agent engineering is shifting toward **tokens per solved task** (alongside cache hit rate and dollar cost) as a primary evaluation metric.[^schmid-future-metrics][^schmid-takeaways]

| Harness (Gemini 4 Argon, 350+ tasks) | Accuracy | Tokens / Task | Cache Hit Rate | Cost / Task |
| --- | --- | --- | --- | --- |
| Bash + media (`view_media`) | 72.7% | 3.82M (1.0x) | 89% | $2.33 |
| Bash only | 74.9% | 5.38M (1.29x) | 72% | $5.33 |
| Structured tools A (8 tools) | 78.5% | 5.13M (1.36x) | 76% | $4.68 |
| Structured tools B (7 tools) | 72.7% | 5.31M (1.21x) | 84% | $3.01 |

However, higher token volume is not universally negative across all evaluation contexts. In Justin Poehnelt's migration benchmark, where baseline agents failed to complete any real-world runs (0/8), adding skills and static analysis rules increased median token consumption (40.8M for Skills + Rules and 46.6M for Skills alone, versus 17.9M for baseline) because guided agents actively verified and refactored instead of stopping early.[^poehnelt-benchmark-summary][^poehnelt-tokens]

### Behavioral Trajectory Inspection

Inspecting raw execution traces and session timelines surfaces structural differences between models and configurations that aggregate scores miss:

- **Time to first edit and test cadence**: Session Gantt trajectories from Poehnelt's benchmark showed baseline agents spending 51% of execution time reading before their first edit (versus 28% with skills), and revealed model-level habits—Claude 3.5 Sonnet ran tests only at the start and end of a run, while Claude 3.5 Opus interleaved testing throughout.[^poehnelt-gantt][^poehnelt-models]
- **Tool calls and command chaining**: Side-by-side traces in Schmid's `pi` harness exposed why bash-only efficiency scales with model capability.[^schmid-live-setup][^schmid-live-results] On a billing-service refactoring task, Gemini 3.5 Flash took virtually identical tokens with default tools (15 model calls, 25 tool calls, 118.7k tokens) and bash-only (16 model calls, 25 tool calls, 118.7k tokens), while Gemini 4 Carbon dropped from 10 model calls / 65.7k tokens (default tools) to 6 model calls / 40.3k tokens (bash-only) by batching edits in a single Python script.[^schmid-live-results] Across six tasks, Carbon chained 2.2–3.7 commands per bash call compared to 1.3–1.8 for Flash.[^schmid-six-tasks]
- **Single-task trajectory comparison**: On a DeepSWE 1.1 task (`aiomonitor` snapshots) with Gemini 4 Carbon, both harnesses passed, but trace inspection showed 8 structured tools spending 47 model calls and 4.2M tokens on sequential per-file edits versus 18 model calls and 1.7M tokens for bash-only.[^schmid-deepswe]

## Benchmark Design Patterns

- **Isolated micro-VMs and real vs. synthetic repositories**: Poehnelt's 212-run benchmark combined 32 runs on real-world repositories (Better Auth SSO, Better Auth API keys, Jose JWT library) using Claude 3.5 Opus with 180 runs on synthetic CRUD services using Claude 3.5 Sonnet, evaluated by LLM judges.[^poehnelt-bench-setup]
- **Multi-domain task suites**: Schmid's 350+ task suite spanned coding, terminal, and office work to stress-test harnesses beyond pure text editing (for example, exposing the need for a media viewer when inspecting PNG binaries).[^schmid-350-suite]
- **Controlled variable swaps**: Using a configurable harness (`pi`) to swap models and tool configurations on identical prompts isolates whether gains come from the model or the harness—for instance, showing a 34% token reduction from upgrading Gemini 4 Argon to Carbon on an unchanged bash-only harness alongside a +39% swing from harness choice on the same model.[^schmid-live-setup][^schmid-future-metrics]

[^poehnelt-benchmark-summary]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([12:58](https://youtu.be/BLXKd0IUqM8?t=778)).
[^poehnelt-shortcuts]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([15:24](https://youtu.be/BLXKd0IUqM8?t=924)).
[^poehnelt-tokens]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([20:18](https://youtu.be/BLXKd0IUqM8?t=1218)).
[^poehnelt-gantt]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([18:18](https://youtu.be/BLXKd0IUqM8?t=1098)).
[^poehnelt-models]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([18:40](https://youtu.be/BLXKd0IUqM8?t=1120)).
[^poehnelt-bench-setup]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2024-11-10-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) ([12:17](https://youtu.be/BLXKd0IUqM8?t=737)).
[^schmid-350-suite]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([07:15](https://youtu.be/AnUH-wLTizU?t=435)).
[^schmid-future-metrics]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([13:09](https://youtu.be/AnUH-wLTizU?t=789)).
[^schmid-takeaways]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([14:56](https://youtu.be/AnUH-wLTizU?t=896)).
[^schmid-live-setup]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([09:12](https://youtu.be/AnUH-wLTizU?t=552)).
[^schmid-live-results]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([09:53](https://youtu.be/AnUH-wLTizU?t=593)).
[^schmid-six-tasks]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([11:12](https://youtu.be/AnUH-wLTizU?t=672)).
[^schmid-deepswe]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([06:19](https://youtu.be/AnUH-wLTizU?t=379)).
