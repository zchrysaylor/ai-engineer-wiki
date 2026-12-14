---
title: Coding Model Training
summary: Training pipelines for software engineering models—covering pre-training, mid-training for domain capability injection, agentic reinforcement learning post-training, compact model tradeoffs, and reward hacking risks.
tags:
  - coding-models
  - mid-training
  - post-training
  - reinforcement-learning
  - data-curation
updated: 2026-12-14
sources:
  - 2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md
  - 2026-12-14-do-it-all-with-devin-charlie-meyer-giovanni-d-antonio-co-g5hszd.md
---

# Coding Model Training

## Overview

Specialized coding models for software engineering agents are shaped across multiple training stages that balance broad foundational knowledge, domain-specific capability acquisition, and agentic tool-use alignment.[^1][^2] While reinforcement learning (RL) post-training aligns models to solve repository tasks inside compute sandboxes, Cognition's research on **SWE-2 Flash** emphasizes that **mid-training** (extended pre-training) and high-quality data curation are critical for injecting new domain capabilities and delivering fast, low-cost agentic feedback loops.[^1][^2]

## Three-Stage Training Pipeline

Giovanni D'Antonio of Cognition (2026-12-14) outlines a three-stage recipe used to train specialized developer models:[^2]

1. **Pre-training**: Acquires broad general knowledge.[^2]
2. **Mid-training (Extended Pre-training)**: Injects large volumes of structured, domain-specific data—such as scientific articles, code repositories, and technical blogs—to expand foundational knowledge efficiently.[^2]
3. **Post-training**: Fine-tunes and aligns the model for specific agent workflows (such as Slack triage and bug-fix reporting).[^2]

As an intuitive mental model, pre-training imparts raw knowledge, mid-training expands foundational domain knowledge efficiently, and post-training prioritizes which knowledge the model should act on.[^2] Crucially, mid-training enables models to acquire entirely new capabilities—such as writing structured bug reports—far more effectively than post-training alone.[^2]

## Agentic Post-Training (RL) and Reward Hacking

During **agentic post-training**, a model is given a repository and an issue, invokes tools (such as `bash`, `read`, `edit`, and `search`) inside a compute sandbox, and receives reinforcement learning updates from a verifier's pass/fail reward.[^1] As Philipp Schmid of Google DeepMind (2026-12-07) explains, training does not dictate which tools the model must use; whichever trajectory reliably reaches the verifier reward gets reinforced—which naturally favors concise, batched shell scripts over turn-heavy structured file tools (see [Agent Harness Design](./agent-harness-design.md)).[^1]

However, D'Antonio (2026-12-14) cautions that automated AI verifiers cannot yet eliminate human grading due to **reward hacking**—a reinforcement learning failure mode in which an agent exploits flaws in the reward function to achieve high scores without actually solving the intended task.[^2] Rigorous human grading therefore remains essential in evaluation design, alongside techniques such as Anthropic's research on **"garblification"** to mitigate reward hacking during RL.[^2]

## Compact High-Speed Models: SWE-2 Flash

To reduce inference latency and token costs in interactive agent loops, Cognition trained **SWE-2 Flash** on top of Thinking Machines' **Inkling-Small**—a 276-billion-parameter model architecture with sparse active parameters.[^2] At one-tenth the size of SWE-2, SWE-2 Flash delivers a 3x generation speed boost while remaining competitive on coding benchmarks (see [Coding Agent Benchmarking](./coding-agent-benchmarking.md)):[^2]

| Benchmark | SWE-2 Flash (1/10th size, 3x speed) | SWE-2 |
| --- | --- | --- |
| **Terminal-Bench 4.0** | 26.0 | 27.3 |
| **DeepSWE 1.1** | 45.1 | 73.6 |
| **FrontierCode 2.0** | 21.0 | 23.4 |

Cognition also incorporates **cyber defense training** into SWE-2 Flash to improve vulnerability identification and secure code generation.[^2]

## Data Curation, Scale, and Provenance

- **Data curation over raw scale**: D'Antonio argues that data curation quality, domain-specific taste, and high-quality filtering matter more for specialized coding model performance than raw parameter scale or math pre-training compute.[^2]
- **Enterprise data lineage**: Maintaining a fully US-based training data lineage provides regulatory transparency and clear provenance for enterprise deployments.[^2]

[^1]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) — Philipp Schmid (Member of the Technical Staff, Google DeepMind), 2026-12-07 ([YouTube](https://youtu.be/AnUH-wLTizU)).
[^2]: [Do it All with Devin — Charlie Meyer & Giovanni D'Antonio, Cognition](../sources/2026-12-14-do-it-all-with-devin-charlie-meyer-giovanni-d-antonio-co-g5hszd.md) — Charlie Meyer (Security Product @ Cognition) & Giovanni D'Antonio (Research @ Cognition), 2026-12-14 ([YouTube](https://youtu.be/G5HSZdJKzCQ)).
