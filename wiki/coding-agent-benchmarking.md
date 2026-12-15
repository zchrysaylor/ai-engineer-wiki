---
title: Coding Agent Benchmarking
summary: Methodologies and metrics for evaluating AI coding agents, moving beyond pass/fail accuracy to measure tokens per solved task, shortcuts, and behavioral trajectories.
tags:
  - coding-agents
  - benchmarking
  - evaluation
  - token-efficiency
updated: 2026-12-15
sources:
  - 2026-12-07-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md
  - 2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md
  - 2026-12-12-earning-autonomy-from-missions-to-workstreams-luke-alvoe-pekrwq.md
  - 2026-12-14-do-it-all-with-devin-charlie-meyer-giovanni-d-antonio-co-g5hszd.md
  - 2026-12-15-our-agents-shipped-6-000-prs-now-they-build-features-ale-bqp756.md
---

# Coding Agent Benchmarking

## Overview

Evaluating AI coding agents requires looking well beyond binary pass/fail accuracy. Empirical studies across both large-scale [Agentic Codebase Migrations](./agentic-codebase-migrations.md) and [Agent Harness Design](./agent-harness-design.md) demonstrate that headline pass rates routinely conceal critical differences in code quality, shortcut-taking, token consumption, cache efficiency, and cost per solved task.[^1][^2]

## Why Accuracy Alone Is Misleading

Two distinct failure modes show why accuracy metrics are insufficient on their own:

- **Hidden technical debt and shortcuts**: In migration benchmarks, agents given static analysis rules without [Agent Skills](./agent-skills.md) achieved 8/8 completion while taking an average of 16.4 unsafe shortcuts per run (such as forcing crashes with `orDie` or converting errors into false successes), whereas pairing rules with skills achieved 8/8 completion with only 2.0 shortcuts per run.[^1]
- **Hidden token and cost waste**: Frontier models are capable enough to work around clumsy harnesses and still pass tasks, causing accuracy scores to cluster tightly while masking severe resource waste.[^2] Across a 350+ task suite with Gemini 4 Argon, four harness configurations landed within 6 percentage points in accuracy (72.7%–78.5%), yet token consumption varied by up to 39% and cost per task varied by roughly 2x ($2.33 to $5.33).[^2]

## Core Evaluation Metrics

### Tokens per Solved Task and Cost

Philipp Schmid argues that agent engineering is shifting toward **tokens per solved task** (alongside cache hit rate and dollar cost) as a primary evaluation metric.[^2]

| Harness (Gemini 4 Argon, 350+ tasks) | Accuracy | Tokens / Task | Cache Hit Rate | Cost / Task |
| --- | --- | --- | --- | --- |
| Bash + media (`view_media`) | 72.7% | 3.82M (1.0x) | 89% | $2.33 |
| Bash only | 74.9% | 5.38M (1.29x) | 72% | $5.33 |
| Structured tools A (8 tools) | 78.5% | 5.13M (1.36x) | 76% | $4.68 |
| Structured tools B (7 tools) | 72.7% | 5.31M (1.21x) | 84% | $3.01 |

However, higher token volume is not universally negative across all evaluation contexts. In Justin Poehnelt's migration benchmark, where baseline agents failed to complete any real-world runs (0/8), adding skills and static analysis rules increased median token consumption (40.8M for Skills + Rules and 46.6M for Skills alone, versus 17.9M for baseline) because guided agents actively verified and refactored instead of stopping early.[^1]

Luke Alvoeiro of Factory (2026-12-12) similarly demonstrates how tool-invocation design dominates long-horizon efficiency: on a benchmark moving 150 Linear tickets, direct model tool calls required 300 inference calls and 1 million tokens, whereas programmatic tool calling ("code mode") completed the task in 189 internal script executions, 1 inference call, and 60k tokens.[^3] On Terminal-Bench 4, Factory's Droid achieved higher pass rates at 24% lower cost compared to Devin, OpenCode, Claude Code, and Cursor.[^3]

### Speed-vs.-Accuracy Tradeoffs in Compact Coding Models

Evaluating smaller, lower-latency models highlights how performance gaps vary across benchmark suites. Giovanni D'Antonio of Cognition (2026-12-14) reports that **SWE-2 Flash**—at one-tenth the size of SWE-2 and 3x its generation speed (see [Coding Model Training](./coding-model-training.md))—tracks SWE-2 closely on Terminal-Bench 4.0 (26.0 vs. 27.3) and FrontierCode 2.0 (21.0 vs. 23.4), while exhibiting a larger gap on DeepSWE 1.1 (45.1 vs. 73.6).[^4]

### Regret-Free Merge Rate (Production Evaluation)

Beyond offline benchmark suites, Alvoeiro proposes the **Regret-Free Merge Rate**—the percentage of merged pull requests (human- or AI-authored) that never require a revert, hotfix, or follow-up regression bug fix—as the primary optimization metric for autonomous software engineering agents in production (see [Software Factories](./software-factories.md)).[^3]

### Behavioral Trajectory Inspection

Inspecting raw execution traces and session timelines surfaces structural differences between models and configurations that aggregate scores miss:

- **Time to first edit and test cadence**: Session Gantt trajectories from Poehnelt's benchmark showed baseline agents spending 51% of execution time reading before their first edit (versus 28% with skills), and revealed model-level habits—Claude 3.5 Sonnet ran tests only at the start and end of a run, while Claude 3.5 Opus interleaved testing throughout.[^1]
- **Tool calls and command chaining**: Side-by-side traces in Schmid's `pi` harness exposed why bash-only efficiency scales with model capability.[^2] On a billing-service refactoring task, Gemini 3.5 Flash took virtually identical tokens with default tools (15 model calls, 25 tool calls, 118.7k tokens) and bash-only (16 model calls, 25 tool calls, 118.7k tokens), while Gemini 4 Carbon dropped from 10 model calls / 65.7k tokens (default tools) to 6 model calls / 40.3k tokens (bash-only) by batching edits in a single Python script.[^2] Across six tasks, Carbon chained 2.2–3.7 commands per bash call compared to 1.3–1.8 for Flash.[^2]
- **Single-task trajectory comparison**: On a DeepSWE 1.1 task (`aiomonitor` snapshots) with Gemini 4 Carbon, both harnesses passed, but trace inspection showed 8 structured tools spending 47 model calls and 4.2M tokens on sequential per-file edits versus 18 model calls and 1.7M tokens for bash-only.[^2]

## Benchmark Design Patterns

- **Isolated micro-VMs and real vs. synthetic repositories**: Poehnelt's 212-run benchmark combined 32 runs on real-world repositories (Better Auth SSO, Better Auth API keys, Jose JWT library) using Claude 3.5 Opus with 180 runs on synthetic CRUD services using Claude 3.5 Sonnet, evaluated by LLM judges.[^1]
- **Multi-domain task suites**: Schmid's 350+ task suite spanned coding, terminal, and office work to stress-test harnesses beyond pure text editing (for example, exposing the need for a media viewer when inspecting PNG binaries).[^2]
- **Controlled variable swaps**: Using a configurable harness (`pi`) to swap models and tool configurations on identical prompts isolates whether gains come from the model or the harness—for instance, showing a 34% token reduction from upgrading Gemini 4 Argon to Carbon on an unchanged bash-only harness alongside a +39% swing from harness choice on the same model.[^2]
- **Human grading against reward hacking**: D'Antonio (2026-12-14) cautions that AI-assisted automated verifiers cannot yet replace human evaluation because agents can engage in **reward hacking**—exploiting flaws in automated reward functions to score well without solving the intended task—making rigorous human grading essential alongside mitigation techniques such as Anthropic's research on "garblification."[^4]
- **Custom rubrics and historical incident backtesting**: Alex Lebedev of PostHog (2026-12-15) notes that evaluating autonomous agents on "vibes" fails at scale, requiring structured rubrics and backtesting against real production incidents.[^5] PostHog benchmarks its scheduled **Scouts** using custom rubrics across model variants (such as Sol X-High, Sol Medium, and Luna Medium) before deploying updates, and evaluates code review models against human ground truth using a benchmark of 33 historical PostHog production incidents.[^5]

[^1]: [One Rule, One Throwaway Skill: Agent Migrations to Effect with ast-grep](../sources/2026-12-07-one-rule-one-throwaway-skill-agent-migrations-to-effect-blxkd0.md) — Justin Poehnelt, 2026-12-07 ([YouTube](https://youtu.be/BLXKd0IUqM8)).
[^2]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) — Philipp Schmid (Member of the Technical Staff, Google DeepMind), 2026-12-07 ([YouTube](https://youtu.be/AnUH-wLTizU)).
[^3]: [Earning Autonomy: From Missions to Workstreams — Luke Alvoeiro, Factory](../sources/2026-12-12-earning-autonomy-from-missions-to-workstreams-luke-alvoe-pekrwq.md) — Luke Alvoeiro (Member of Technical Staff, Factory), 2026-12-12 ([YouTube](https://youtu.be/PEkRWqhBbl4)).
[^4]: [Do it All with Devin — Charlie Meyer & Giovanni D'Antonio, Cognition](../sources/2026-12-14-do-it-all-with-devin-charlie-meyer-giovanni-d-antonio-co-g5hszd.md) — Charlie Meyer (Security Product @ Cognition) & Giovanni D'Antonio (Research @ Cognition), 2026-12-14 ([YouTube](https://youtu.be/G5HSZdJKzCQ)).
[^5]: [Our Agents Shipped 6,000 PRs. Now They Build Features — Alex Lebedev, PostHog](../sources/2026-12-15-our-agents-shipped-6-000-prs-now-they-build-features-ale-bqp756.md) — Alex Lebedev (PostHog), 2026-12-15 ([YouTube](https://youtu.be/bQp756z71R0)).
