---
title: Agent Harness Design
summary: Architectural principles, empirical tradeoffs, and the evolution of AI agent harnesses from multi-tool scaffolding to minimal bash and typed code-execution environments.
tags:
  - coding-agents
  - agent-harness
  - tool-use
  - token-efficiency
  - mcp
updated: 2026-12-08
sources:
  - 2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md
  - 2026-12-06-machine-trust-trustworthy-by-design-uynie7.md
---

# Agent Harness Design

## Overview

An **agent harness** is the surrounding software scaffolding—tool definitions, system prompts, control loops, memory primitives, and subagent orchestration—that connects an LLM to an execution environment.[^schmid-rebuilds] As frontier agentic models improve through reinforcement learning, elaborate harnesses with dozens of dedicated tools and rigid prompt rules increasingly become overhead that inflates token consumption and latency without improving task completion.[^schmid-post-training][^schmid-350-suite]

Philipp Schmid of Google DeepMind frames harness engineering around the principle **"build to delete your code before the model does"**: giving capable models a general-purpose computer (bash and a filesystem) rather than a large toolbox, and deleting scaffolding layers as newer models absorb them.[^schmid-1-tool][^schmid-takeaways]

## Why Agentic Post-Training Favors Minimal Tooling

During agentic post-training, a model is given a repository and an issue, invokes tools inside a compute sandbox, and receives reinforcement learning updates based on a verifier's pass/fail reward.[^schmid-post-training] Because training does not dictate which tools the model must use, whichever trajectory reliably reaches the reward gets reinforced.[^schmid-post-training]

Structured single-purpose file tools inherently bloat context because each sequential turn resends the entire growing conversation history.[^schmid-paths] For example, renaming a parameter and updating callers across four files illustrates the gap:[^schmid-paths]

- **Dedicated file tools** (`grep`, `read`, `edit`, `bash`): 10 turns and ~60k input tokens.[^schmid-paths]
- **Batched bash execution** (a single inline Python script followed by `ruff` and `pytest`): 2 turns and ~7k input tokens—roughly 10x fewer tokens for the exact same passing reward.[^schmid-paths]

## Evolution: Models Eating the Harness

Rebuilding a coding agent harness from scratch every six months reveals successive layers of scaffolding being absorbed by the model itself:[^schmid-rebuilds][^schmid-four-rebuilds]

1. **February 2025 (Fixed workflows)**: Hard-coded 4-step pipelines (`plan`, `search`, `reflect`, `answer`).[^schmid-four-rebuilds]
2. **August 2025 (ReAct + MCP)**: Agents with 10+ tools, MCP servers, and up to 47k tokens of tool definitions; the model absorbed fixed execution ordering.[^schmid-four-rebuilds]
3. **December 2025 (Multi-tool coding agents)**: ~10 dedicated file, search, and run tools (such as mid-2025 16-tool harnesses with `Glob`, `Grep`, `Read`, `Edit`, `MultiEdit`, `TodoWrite`, `Task`, and prompt rules forbidding standard Unix utilities like `find`, `grep`, `cat`, `head`, and `tail`); the model absorbed planning, to-do lists, and retrieval.[^schmid-mid2025][^schmid-four-rebuilds]
4. **August 2026 (1-tool agents)**: A single bash tool paired with a media viewer, using under 600 Turn-0 tokens; the model absorbed dedicated file and search tools.[^schmid-four-rebuilds][^schmid-turn0]

### Turn-0 Token Overhead Across Generations

System prompts and tool schemas alone consume substantial context before a task even begins:[^schmid-turn0]

| Harness Generation | Turn-0 Tokens |
| --- | --- |
| Mid-2025 16-tool coding agent | 12.4k |
| 2026 open-source 9-tool agent | 8.5k |
| 2026 6-tool vendor CLI | 3.8k |
| 4-tool minimal agent | 1.8k |
| 1-tool agent (bash + image viewer) | 574 |

## The 1-Tool Agent Architecture

The 1-tool architecture exposes a clean bash subshell taking `command`, `description` (for UI display), and an optional `async` flag, paired with a `view_media` tool for binary assets like PNGs that `cat` cannot render.[^schmid-1-tool][^schmid-350-suite]

- **Automatic backgrounding and log truncation**: Commands still running after 120 seconds automatically move to the background, returning a PID and local log path while keeping the first 400 and last 400 lines in tool output and saving the full log to disk.[^schmid-1-tool]
- **Replacing bespoke agent primitives with Unix**: Long-running builds or dev servers background automatically and can be inspected with `tail`; subagents require no orchestration tool because a CLI agent can invoke itself in the background via bash; plans and memory are stored as plain markdown files on disk.[^schmid-unix]

## Empirical Efficiency and Model-Capability Dependence

Minimal harnesses yield major token and cost reductions—primarily when paired with frontier models capable of command chaining and inline scripting (see also [Coding Agent Benchmarking](./coding-agent-benchmarking.md)):[^schmid-350-suite][^schmid-live-results]

- **DeepSWE 1.1 (`aiomonitor` snapshots, Gemini 4 Carbon)**: Both harnesses pass, but an 8-structured-tools harness requires 47 model calls and 4.2M tokens due to sequential per-file edits, whereas a bash-only harness solves the task in 18 model calls and 1.7M tokens.[^schmid-deepswe]
- **350+ task suite (Gemini 4 Argon)**: Accuracy across four harnesses stays within 6 percentage points (72.7% to 78.5%), but token consumption swings by up to 39% and Bash + media cuts cost per task roughly in half ($2.33/task vs. $4.68/task for 8 structured tools).[^schmid-350-suite]
- **Model capability threshold**: Across six benchmark tasks in the `pi` harness, Gemini 4 Carbon achieves 1.4x–3.0x fewer tokens under bash-only by chaining 2.2–3.7 commands per bash call and batching multi-file edits into inline Python scripts.[^schmid-six-tasks][^schmid-live-results] By contrast, Gemini 3.5 Flash chains only 1.3–1.8 commands per call and sees 0.95x–1.7x token reduction (roughly even on coding tasks, with gains mainly on data tasks).[^schmid-six-tasks]
- **Model upgrades vs. harness choice**: Upgrading from Gemini 4 Argon to Gemini 4 Carbon on the same bash-only harness reduces tokens per task by 34%, comparable in magnitude to the +39% swing caused by harness choice alone on the same model.[^schmid-future-metrics]

## Evolution Beyond Bash: Typed Code Mode

Looking ahead from bash-only agents, Schmid predicts harnesses will evolve toward a single typed code-execution tool (**code mode**) running TypeScript or Python alongside bash for files and processes.[^schmid-code-mode] Under this pattern:[^schmid-code-mode]

- **Typed MCP schemas**: Model Context Protocol (MCP) schemas provide typed inputs and outputs inside the sandbox so the agent can write compact scripts that chain multiple API calls in a single turn and return only a short summary to context.[^schmid-code-mode]
- **Host-side security proxies**: Credentials and security policies are enforced at a host-side proxy rather than by parsing opaque bash command strings, keeping secrets out of the execution sandbox.[^schmid-code-mode] CJ Avilla of Anthropic describes a closely related Credential Vault pattern in [Agent Trust and Security](./agent-trust-and-security.md), where the execution sandbox receives only placeholder values and real API keys are injected at the network egress boundary for authorized hosts.[^avilla-vault]

## Tradeoffs & Practical Guidelines

- **Smaller models do not yet unlock bash-only gains**: Models that step sequentially through single commands per turn (such as Gemini 3.5 Flash on refactoring tasks) perform nearly identically with bash-only and structured tools.[^schmid-live-results][^schmid-rename-compare]
- **Missing multimodal tools hurt efficiency**: Running pure bash without a media viewer (`view_media`) reduced cache hit rate (72% vs. 89%) and more than doubled per-task cost ($5.33 vs. $2.33) on the 350+ task suite compared to Bash + media.[^schmid-350-suite]
- **Iterative deletion**: Whenever a new model ships, Schmid recommends rebuilding, deleting a harness layer, re-running evaluations, and tracking tokens per solved task alongside accuracy.[^schmid-takeaways]

[^schmid-rebuilds]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([02:52](https://youtu.be/AnUH-wLTizU?t=172)).
[^schmid-post-training]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([01:34](https://youtu.be/AnUH-wLTizU?t=94)).
[^schmid-350-suite]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([07:15](https://youtu.be/AnUH-wLTizU?t=435)).
[^schmid-1-tool]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([04:11](https://youtu.be/AnUH-wLTizU?t=251)).
[^schmid-takeaways]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([14:56](https://youtu.be/AnUH-wLTizU?t=896)).
[^schmid-paths]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([02:04](https://youtu.be/AnUH-wLTizU?t=124)).
[^schmid-mid2025]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([03:08](https://youtu.be/AnUH-wLTizU?t=188)).
[^schmid-four-rebuilds]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([03:32](https://youtu.be/AnUH-wLTizU?t=212)).
[^schmid-turn0]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([05:44](https://youtu.be/AnUH-wLTizU?t=344)).
[^schmid-unix]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([04:59](https://youtu.be/AnUH-wLTizU?t=299)).
[^schmid-deepswe]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([06:19](https://youtu.be/AnUH-wLTizU?t=379)).
[^schmid-live-results]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([09:53](https://youtu.be/AnUH-wLTizU?t=593)).
[^schmid-six-tasks]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([11:12](https://youtu.be/AnUH-wLTizU?t=672)).
[^schmid-future-metrics]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([13:09](https://youtu.be/AnUH-wLTizU?t=789)).
[^schmid-code-mode]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([13:56](https://youtu.be/AnUH-wLTizU?t=836)).
[^schmid-rename-compare]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) ([12:19](https://youtu.be/AnUH-wLTizU?t=739)).
[^avilla-vault]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([15:36](https://youtu.be/_uyN-ie7L9g?t=936)).
