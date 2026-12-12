---
videoId: "PEkRWqhBbl4"
title: "Earning Autonomy: From Missions to Workstreams — Luke Alvoeiro, Factory"
channel: "AI Engineer"
published: 2026-12-12
speakers:
  - "Luke Alvoeiro (Member of Technical Staff, Factory)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=PEkRWqhBbl4"
---

# Earning Autonomy: From Missions to Workstreams — Luke Alvoeiro, Factory[^source]

[^source]: Luke Alvoeiro (Member of Technical Staff, Factory), "Earning Autonomy: From Missions to Workstreams — Luke Alvoeiro, Factory," AI Engineer (AI Engineer Code Summit), 2026-12-12, YouTube video, https://www.youtube.com/watch?v=PEkRWqhBbl4.

## Summary

In this talk from the AI Engineer Code Summit, Luke Alvoeiro of Factory discusses how software engineering teams can effectively transition from basic AI code assistants to fully autonomous software factories. He argues that trying to grant day-one, full autonomy to AI agents often fails due to rigid planning, ballooning token costs, and scope creep. Instead, autonomy must be earned incrementally by establishing workstreams with clear human governance checkpoints.

Alvoeiro outlines Factory's architectural evolution from static 'Missions' to dynamic 'Workstreams', drawing analogies to operating system primitives like schedulers, threads, and shared memory. Key architectural enhancements include programmatic tool calling ('code mode') to cut token usage and inference cycles, isolated per-agent compute sandboxes, shared context memory, and a platform-level Risk Judge. Ultimately, engineering teams shift from manual coders to system regulators who incrementally remove human review checkpoints as the agent's 'regret-free merge rate' increases.

## Introduction & Factory's Vision of the Software Factory

- ([00:13](https://youtu.be/PEkRWqhBbl4?t=13)) Luke Alvoeiro introduces Factory's core product vision: building AI 'Droids' and a software engineering platform where droids run continuous loops while humans govern outcomes.
- ([00:48](https://youtu.be/PEkRWqhBbl4?t=48)) Factory's platform is used by major enterprise engineering organizations, including Nvidia, T-Mobile, and Adobe.
- ([01:26](https://youtu.be/PEkRWqhBbl4?t=86)) Outlines the five core foundations of Factory's platform: Transparent, Modular, Governable, Efficient, and Frontier. Factory provides building blocks and composition tools rather than an immutable black-box software factory.

## Lessons Learned from 'Missions' and Early Multi-Agent System Failures

- ([02:12](https://youtu.be/PEkRWqhBbl4?t=132)) Recaps Factory's earlier product, 'Missions', which enabled multi-agent execution across goal specification, scoping, plan approval, and multi-day building.
- ([02:44](https://youtu.be/PEkRWqhBbl4?t=164)) Identifies key failure modes of upfront planning: rigid UX discouraged human intervention, and adversarial review loops bloated task scope (e.g., expanding a plan from 60 features to 200+ features, causing massive token bills).
- ([03:45](https://youtu.be/PEkRWqhBbl4?t=225)) Highlighting context isolation: early agent runs kept context isolated to single users, preventing the wider engineering team from benefiting from agent learnings.

## Mapping Operating System Primitives to Agent Architecture

- ([03:50](https://youtu.be/PEkRWqhBbl4?t=230)) Presents a conceptual mapping between OS primitives and AI Software Factory architecture: Thread maps to Agent, Cores to Compute, Process to Workstream, Scheduler to Orchestrator, Shared Memory to Shared Context, and Barriers to Validation.
- ([04:19](https://youtu.be/PEkRWqhBbl4?t=259)) Explains how long-horizon agent runs compound inefficiencies like redundant inference requests, bloated tool outputs, and prompt cache misses across thousands of turns.
- ([04:48](https://youtu.be/PEkRWqhBbl4?t=288)) Introduces programmatic tool calling ('code mode'), where instead of calling individual API tools one-by-one via the model, the model writes a small executable script to invoke tools and filter output.
- ([05:02](https://youtu.be/PEkRWqhBbl4?t=302)) Demonstrates a benchmark moving 150 linear tickets: standard tool calls required 300 direct model calls and 1 million tokens, whereas programmatic tool calling reduced it to 189 internal script executions, 1 inference call, and 60k tokens.
- ([05:20](https://youtu.be/PEkRWqhBbl4?t=320)) References Terminal-Bench 4 results showing Droid achieving higher pass rates at 24% lower cost compared to Devin, OpenCode, Claude Code, and Cursor.

## Isolated Compute and Workstream Orchestration

- ([05:40](https://youtu.be/PEkRWqhBbl4?t=340)) Details Factory's compute architecture ('Every agent gets its own computer'), delivering isolated, fresh sandbox environments containing required repos, tools, and dependencies.
- ([06:30](https://youtu.be/PEkRWqhBbl4?t=390)) Compute can be hosted on Factory's cloud, customer VPCs, or existing Kubernetes/EC2 infrastructure.
- ([06:50](https://youtu.be/PEkRWqhBbl4?t=410)) Explains why hard-coded agent DAGs failed (too rigid and expensive) and introduces 'Workstreams': standing goals paired with dedicated teams of agents.
- ([07:52](https://youtu.be/PEkRWqhBbl4?t=472)) The Orchestrator acts as an OS scheduler, dynamically delegating incoming tasks (e.g., flaky checkout test, billing bug, SDK bump) to relevant specialized agents based on ownership areas.

## Continuous Intake, Autonomous Triage, and Earning Autonomy

- ([08:33](https://youtu.be/PEkRWqhBbl4?t=513)) Describes automated intake loops: workstreams continuously monitor Slack channels, Sentry errors, and Linear tickets every 30 minutes, deduplicating issues and ranking them against project goals.
- ([09:08](https://youtu.be/PEkRWqhBbl4?t=548)) Triage output produces a spec for human review before any code is written, ensuring alignment prior to PR creation.
- ([09:30](https://youtu.be/PEkRWqhBbl4?t=570)) Defines Autonomy Levels (L1 to L4): L1 requires human approval for spec creation, PR creation, and merging; L4 operates on auto-merge by default.
- ([10:18](https://youtu.be/PEkRWqhBbl4?t=618)) Explains shared context memory where agents read and update project-specific memory files, versioned skills, and PR feedback across runs so no agent starts from scratch.
- ([11:30](https://youtu.be/PEkRWqhBbl4?t=690)) Details platform-level validation gates (Code Review, Security Review, QA) evaluated by a 'Risk Judge' against policy stored in the main branch.

## Key Metrics, Internal Production Results, and Call to Action

- ([12:34](https://youtu.be/PEkRWqhBbl4?t=754)) Defines Factory's core optimization metric: 'Regret-Free Merge Rate' — the percentage of merged PRs that never require a revert or follow-up bug fix.
- ([13:30](https://youtu.be/PEkRWqhBbl4?t=810)) Shares Factory's internal production metrics over one week: ~800 PRs merged, 99% written by Droid, 100% reviewed by Droid, and 52% initiated and executed fully autonomously by Workstreams.
- ([14:21](https://youtu.be/PEkRWqhBbl4?t=861)) Outlines how human engineers transition into regulators of the software factory, setting goals, guidelines, and autonomy levels.
- ([15:10](https://youtu.be/PEkRWqhBbl4?t=910)) Presents a 4-step framework for adoption: 1) Document team signals, 2) Identify the most time-consuming signal, 3) Assign it to an L1 Workstream, and 4) Implement validation gates.

## Key Claims

- Coding agents should not be granted full autonomy on day one; autonomy must be earned gradually by unlocking checkpoints as trust and safety metrics improve.
- Programmatic tool calling ('code mode') dramatically cuts token overhead and model cycles compared to traditional back-and-forth LLM tool calls.
- Hard-coded DAG workflows for multi-agent systems are too rigid and fail to generalize; dynamic orchestrators paired with standing workstreams perform significantly better.
- Engineers using AI software factories shift roles from writing manual code to serving as regulators who set policies, review guidelines, and adjust autonomy levels.
- The primary optimization metric for autonomous software engineering agents is the 'regret-free merge rate'—the proportion of merged PRs that never require reverts or patches.

## Terms & Concepts

- **Workstream**: A standing operational goal supported by a dedicated team of AI agents, featuring an identity, compute environment, memory, and intake triggers.
- **Programmatic Tool Calling (Code Mode)**: A pattern where an LLM writes an executable code block to run multiple tool invocations and filter results locally before returning data to the context window, reducing token usage.
- **Risk Judge**: An automated evaluation component that evaluates PR code diffs and test results against main-branch policy to decide whether a PR is safe to merge.
- **Regret-Free Merge Rate**: The percentage of merged pull requests (written by either human or AI) that do not result in subsequent reverts, hotfixes, or regression bugs.
- **Droid**: Factory's terminology for an autonomous software engineering agent built to execute coding, review, and triage tasks.

## Candidate Topics

- AI-Assisted Software Engineering
- Autonomous Agents
- Multi-Agent Systems
- Software Operations
- Programmatic Tool Calling
- LLM Benchmarks & Evaluation
- CI/CD Automation
