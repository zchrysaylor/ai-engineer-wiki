---
title: Autonomous Engineering Workflows
summary: Operational practices for "AFK" (Away From Keyboard) software engineering with autonomous coding agents, including codifying taste, verification harnesses, rule-pruning loops, organic CLI tooling, and remote execution.
tags:
  - coding-agents
  - autonomous-workflows
  - verification
  - context-management
  - developer-tooling
updated: 2026-12-11
sources:
  - 2026-12-09-afk-engineering-part-1-from-terminal-to-remote-agents-gurwzk.md
  - 2026-12-08-the-rise-of-the-agent-workforce-rethinking-agent-infrast-1kedac.md
  - 2026-12-08-build-your-own-agent-harness-with-eve-and-vercel-8ysd9x.md
  - 2026-12-09-afk-engineering-part-2-gemini-managed-agents-philipp-sch-8y9s9n.md
  - 2026-12-09-afk-engineering-part-3-gemini-audio-live-api-thor-schaef-g1vnak.md
  - 2026-12-10-building-a-safe-software-factory-c3zw3i.md
  - 2026-12-11-ship-more-as-a-team-of-one-with-kiro-crew-dhlpfr.md
---

# Autonomous Engineering Workflows

## Overview

**AFK (Away From Keyboard) Engineering** is an operational mindset for working with autonomous coding agents in which developers shift from micro-managing step-by-step code generation to codifying engineering taste, establishing automated verification harnesses, and delegating end-to-end execution across local and remote cloud environments.[^1]

Drawing on over 1,800 agent sessions with Google Antigravity, Ivan Leo of Google DeepMind frames autonomous engineering around three core principles: **invest in process**, **look for recurring blockers**, and **build lightweight custom tooling organically**.[^1] Modern models can operate across the full stack—inspecting production logs and traces, writing test suites, running linters, recording UI interactions in Chrome, and self-optimizing against verified proof.[^1]

## Macro Goals and Verification Harnesses

A central claim of AFK engineering is that coding agent success depends more on codifying engineering taste and automated verification harnesses than on raw foundation model selection alone.[^1]

- **Avoid step-by-step micro-management**: Constraining coding agents with rigid step-by-step instructions traps them in sub-optimal local minima.[^1] Setting ambitious macro goals paired with strict automated verification yields better code.[^1]
- **Plan First, Then Build**: Before code implementation begins, agents generate interactive HTML or Markdown design artifacts and variations for human review, aligning on direction before autonomous execution.[^1]
- **Multi-layer automated verification**: Verification passes combine test suites, linters, Playwright UI tests, Chrome UI interaction recordings, and visual diff recordings so agents can self-verify rather than relying on manual inspection.[^1]
- **Fast deterministic hooks**: Deterministic local git hooks—such as `pre-push` hooks running in under 50ms—reject sub-standard code before an agent marks a task complete.[^1]

## Context Management and Codifying Taste

Context fragmentation across Slack, Notion, Google Docs, and pull requests degrades autonomous agent performance.[^1] AFK workflows address this by persisting raw and structured state directly on disk and systematically extracting implicit human preferences:[^1]

- **Shared disk state**: Persisting structured markdown context on disk (such as `.gemini/brain/` in Antigravity) gives agents and sub-agent swarms a durable, shared source of truth.[^1]
- **Voice-dump context capture**: End-of-day audio voice-dumps transcribed directly into agent threads accumulate longitudinal context, enabling agents to synthesize months of daily work (for example, turning six months of daily logs into performance review reports).[^1]
- **Voice-driven remote agent control**: Extending AFK workflows beyond text interfaces, Part 3 of the series demonstrates granting managed agents Gemini API credentials and [agent skills](./agent-skills.md) to ingest WhatsApp or Telegram voice notes, resolve spoken mid-sentence corrections via Smart Transcription, trigger downstream workflows, and synthesize spoken voice-note responses inside Antigravity IDE using custom Voice IDs (see [Voice and Audio Agents](./voice-and-audio-agents.md)).[^5]
- **Interactive taste elicitation ("Grill Me")**: Rather than expecting developers to write exhaustive specifications up front, a custom "Grill Me" [agent skill](./agent-skills.md) instructs the agent to actively interview the developer to surface unwritten edge cases, priorities, and implicit engineering rules.[^1]
- **Mining historical artifacts for style**: Agents can extract explicit taste rules from prior human output—for example, analyzing 8,736 historical chat messages to codify personal writing preferences (short sentences, lowercase preferences, and zero em-dashes).[^1]

## The System-Learning Feedback Loop

To prevent repeating manual guidance across sessions, Leo recommends a four-stage learning loop: **Hit Friction → Notice Twice → Encode into Rule/Tool → Delete Stale Rules**.[^1]

- **Twice Is a Pattern**: Whenever a developer has to repeat an instruction or code review comment twice to an agent, it should immediately be encoded into a persistent rule, linter, verification script, or hook.[^1]
- **Weekly retrospective pruning**: Rules accumulate and go stale as models and codebases evolve; auditing agent retrospectives weekly to delete obsolete rules prevents instruction bloat.[^1] Similarly, at the codebase level, Doug Clauson of Kiro (2026-12-11) emphasizes teaching agents to subtract: retrospective agents regularly analyze convergence and prune over-engineered or unnecessary code, paired with strict roadmap feature tiering to counter LLMs' bias toward codebase bloat.[^7]

## Organic Tooling and End-to-End Automation

Rather than building heavy upfront platforms, AFK workflows favor growing lightweight, single-purpose tooling organically from recurring friction:[^1]

- **20-line scripts to shared CLIs**: When a recurring blocker appears, start with a 20-line bash or Python helper script and graduate it into a shared CLI only when the pattern repeats.[^1]
- **Reverse-engineering internal enterprise APIs**: Agents can ingest raw cURL commands and browser cookies from legacy enterprise web tools (such as SAP or Concur) to reverse-engineer their APIs and generate clean custom CLIs.[^1]
- **Scheduled automations**: Background scheduled prompts can run out-of-band to fetch calendar events, review recent communications, and deliver synthesized daily task priorities.[^1]
- **Document and browser pipelines**: Agents can drive end-to-end visual workflows—such as converting Markdown to HTML, measuring layout boxes in headless Chrome, and exporting 1-to-1 to the Google Slides API, or driving a live local Chrome instance via Chrome DevTools Protocol (CDP) (demonstrated with a custom tool, `Hekki Yaku`, searching Airbnb for Tokyo accommodations).[^1]

## Remote Execution and Parallel Isolation

Autonomous workflows offload long-running or parallel work from the developer's local terminal:[^1]

- **Isolated remote VMs**: Provisioning remote cloud execution environments (in Antigravity, Debian VMs with 8 GB RAM and 20 GB disk per remote project thread) lets agents crawl web APIs, run background tasks, and execute sub-agent swarms without local CPU overhead.[^1]
- **Serverless managed agent sandboxes**: In Part 2 of the AFK Engineering series, Philipp Schmid (2026-12-09) demonstrates exposing the Antigravity harness through **Gemini Managed Agents** as an API-driven runtime running ephemeral Ubuntu VMs (4 vCPUs, 16 GB RAM, active only during agent loop execution).[^4] Decoupling conversation state (`Interaction.id`) from sandbox state (`interaction.environment_id`) lets multi-turn workflows and sub-agents reuse execution environments, demonstrated through an end-to-end GitHub pull request review agent connecting to a remote GitHub MCP server via an egress-proxied Credentials Vault (see [Agent Trust and Security](./agent-trust-and-security.md)).[^4]
- **Git worktree isolation**: Using git worktrees lets parallel agents edit separate branches in isolated directories sharing a common monorepo base without file conflicts.[^1]

## Five Stages of Workflow Evolution (One Session to Ultra Mode)

Doug Clauson of Kiro (2026-12-11) argues that the core bottleneck in agentic engineering is not LLM generation speed, but human workflow constraints—attention spans, laptop closures, rigid pipelines, and manual code review loops.[^7] Bolting AI onto legacy workflows yields only 1.1x–1.2x productivity gains, whereas an internal Amazon study found that frontier teams restructuring their workflows around AI achieved a median 4.5x gain in normalized deployment velocity (and 10x+ for top teams).[^7]

Drawing on **Kiro Crew**, Clauson maps five stages of autonomous workflow maturity:[^7]

1. **Stage 1 — One Session**: Interactive turn-taking between a single developer and one agent, bottlenecked by human reading speed.[^7]
2. **Stage 2 — Parallel Sessions**: Running 2–3 local agent sessions concurrently, where the human remains the primary bottleneck and feedback loop.[^7]
3. **Stage 3 — Memory and Schedules**: Moving agents off local laptops onto remote, always-on cloud instances with persistent memory and cron schedules, scaling to 10–20 sessions per developer.[^7]
4. **Stage 4 — Fixed Pipeline**: Implementing assembly-line workflows (`Triage → Implement → Review → Merge`), which break down when non-standard tasks stall the pipeline and cap out around 20–40 sessions.[^7]
5. **Stage 5 — Ultra Mode**: An orchestrator agent dynamically manages up to 50+ concurrent worker agents—defining goals, spawning tasks, monitoring execution, resolving blocks, and evaluating output quality—supported by continuous automated testing, six specialized AI reviewers, and a post-merge Release Gate (see [Software Factories](./software-factories.md)).[^7]

## Evolving Practices & Tensions

- **"Software factories" vs. codified taste**: Earlier talks framed autonomous engineering around "software factories"—such as Databricks' vision of high-throughput pipelines merging dozens of PRs per minute validated by post-merge reality simulation (2026-12-08)[^2] and Vercel's taxonomy listing issue-to-PR software factories as a core enterprise agent archetype (2026-12-08)[^3]. Ivan Leo (2026-12-09) pushed back, arguing that AI engineering in 2026 has shifted away from building rigid "software factories" toward codifying personal software engineering taste, verification harnesses, and lightweight organic tooling.[^1] Andrew Finch of Sonar (2026-12-10) reframed the [Software Factories](./software-factories.md) model around four defense-in-depth verification loops and a "dim, not dark" human oversight posture—including a Knowledge Loop that similarly feeds curated standards and past review learnings back into coding agents to cut PR review iterations from three laps to one.[^6] Most recently, Doug Clauson of Kiro (2026-12-11) noted that rigid fixed pipelines (Stage 4) indeed stall on non-standard work, but retained the software factory paradigm by transitioning to dynamic orchestrator-managed multi-agent fleets ("Ultra Mode") managing 50+ concurrent workers.[^7]
- **Per-project cloud VMs vs. serverless managed sandboxes vs. always-on remote instances**: Vercel's `eve` harness (2026-12-08) emphasizes durable serverless workflows to suspend compute during idle periods and avoid always-on VM costs (see [Agent Harness Design](./agent-harness-design.md))[^3]; Ivan Leo (2026-12-09) advocates granting agents isolated remote Debian VMs per project thread for long-running background tasks, web crawling, and parallel swarms out-of-band[^1]; Philipp Schmid (2026-12-09) presents ephemeral serverless Ubuntu VMs in Gemini Managed Agents that stay active only during agent loop execution while preserving reusable sandbox state via `interaction.environment_id`[^4]; and Clauson (2026-12-11) highlights moving agents off local laptops onto always-on remote cloud instances with persistent memory and cron schedules as the transition step (Stage 3) enabling 10–20+ concurrent sessions per developer.[^7]

[^1]: [AFK Engineering (Part 1): From Terminal to Remote Agents](../sources/2026-12-09-afk-engineering-part-1-from-terminal-to-remote-agents-gurwzk.md) — Ivan Leo (Google DeepMind), 2026-12-09 ([YouTube](https://youtu.be/GURwzKssTnk)).
[^2]: [The Rise of the Agent Workforce: Rethinking Agent Infrastructure](../sources/2026-12-08-the-rise-of-the-agent-workforce-rethinking-agent-infrast-1kedac.md) — Ankit Mathur (Member of Technical Staff, Databricks), 2026-12-08 ([YouTube](https://youtu.be/1KedACPCONk)).
[^3]: [Build Your Own Agent Harness with eve and Vercel](../sources/2026-12-08-build-your-own-agent-harness-with-eve-and-vercel-8ysd9x.md) — Owen Kephart (Vercel), 2026-12-08 ([YouTube](https://youtu.be/8ySD9XA19_Y)).
[^4]: [AFK Engineering (Part 2): Gemini Managed Agents — Philipp Schmid, Google DeepMind](../sources/2026-12-09-afk-engineering-part-2-gemini-managed-agents-philipp-sch-8y9s9n.md) — Philipp Schmid (Google DeepMind), 2026-12-09 ([YouTube](https://youtu.be/8y9S9nh60zQ)).
[^5]: [AFK Engineering (Part 3): Gemini Audio & Live API — Thor Schaeff, Google DeepMind](../sources/2026-12-09-afk-engineering-part-3-gemini-audio-live-api-thor-schaef-g1vnak.md) — Thor Schaeff (Developer Experience, Google DeepMind), 2026-12-09 ([YouTube](https://youtu.be/G1vNAkHrKIQ)).
[^6]: [Building a Safe Software Factory](../sources/2026-12-10-building-a-safe-software-factory-c3zw3i.md) — Andrew Finch (Staff Software Engineer - Sonar), 2026-12-10 ([YouTube](https://youtu.be/c3Zw3I_aowU)).
[^7]: [Ship More as a Team of One with Kiro Crew](../sources/2026-12-11-ship-more-as-a-team-of-one-with-kiro-crew-dhlpfr.md) — Doug Clauson (Principal PMT, Kiro), 2026-12-11 ([YouTube](https://youtu.be/dhlpFrzDyoU)).
