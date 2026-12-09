---
videoId: "GURwzKssTnk"
title: "AFK Engineering (Part 1): From Terminal to Remote Agents"
channel: "AI Engineer"
published: 2026-12-09
speakers:
  - "Ivan Leo (Google DeepMind)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=GURwzKssTnk"
---

# AFK Engineering (Part 1): From Terminal to Remote Agents[^source]

[^source]: Ivan Leo (Google DeepMind), "AFK Engineering (Part 1): From Terminal to Remote Agents," AI Engineer (AI Engineer Code Summit), 2026-12-09, YouTube video, https://www.youtube.com/watch?v=GURwzKssTnk.

## Summary

Ivan Leo, an engineer at Google DeepMind and formerly an early engineer at Manus, shares insights from over 1,800 agent sessions using Google Antigravity—an agentic development environment designed for Gemini models. He argues that modern AI engineering is not about building rigid 'software factories' or micro-managing models with step-by-step prompts. Instead, it requires codifying human software engineering taste, establishing verification harnesses, and empowering autonomous agents to run end-to-end across cloud infrastructure.

Through live demonstrations and architectural walkthroughs, Ivan highlights how developers can transition to an 'AFK' (Away From Keyboard) management mindset. By leveraging shared disk state (.gemini/brain/), sub-agent swarms, custom lightweight CLIs, and deterministic git hooks, engineers can transform recurring manual friction into self-improving workflows. Key examples include automated daily briefing automations, reverse-engineering internal enterprise APIs from raw browser cookies, and generating pixel-perfect presentation slides directly from markdown.

## Introduction and the Shift in AI Agent Engineering

- ([00:12](https://youtu.be/GURwzKssTnk?t=12)) Antigravity is Google DeepMind's application and execution harness optimized specifically for Gemini models, utilizing the same core environment used during model co-training for higher performance.
- ([01:30](https://youtu.be/GURwzKssTnk?t=90)) Ivan Leo introduces his background as an early engineer at Manus building coding agent harnesses, and his current work at Google DeepMind focused on Kaggle Benchmarks and post-training harnesses.
- ([01:59](https://youtu.be/GURwzKssTnk?t=119)) Argues that AI engineering in 2026 has shifted away from building 'software factories' or micro-managing step-by-step code outputs towards codifying personal taste and engineering standards so models can self-verify.
- ([02:47](https://youtu.be/GURwzKssTnk?t=167)) Highlights how modern models now operate across the full stack—analyzing production logs, traces, writing test suites, running linters, recording UI interactions in Chrome, and self-optimizing based on irrefutably verified proof.

## Core Architecture of Google Antigravity

- ([04:20](https://youtu.be/GURwzKssTnk?t=260)) Outlines three core operational principles for working with autonomous coding agents: invest in process, look for recurring blockers, and build lightweight custom tooling organically.
- ([05:50](https://youtu.be/GURwzKssTnk?t=350)) Breaks down the four primary components of Antigravity: the Desktop App (thread/plan inbox), CLI (`agi` headless runner across git worktrees and SSH), IDE Extensions (VS Code integration for surgical edits), and Shared Disk State (`.gemini/brain/`).
- ([06:20](https://youtu.be/GURwzKssTnk?t=380)) Explains the 'Plan First, Then Build' workflow where Antigravity generates interactive HTML/Markdown artifacts and design variations for human review before initiating code implementation.
- ([07:12](https://youtu.be/GURwzKssTnk?t=432)) Describes sub-agent swarming capabilities where a primary agent thread fans out tasks to parallel sub-agents operating within shared workspace contexts.

## Live App Walkthrough: Remote Environments and Automations

- ([08:08](https://youtu.be/GURwzKssTnk?t=488)) Demonstrates the Antigravity UI interface, highlighting support for both local file projects and isolated remote cloud execution environments.
- ([09:00](https://youtu.be/GURwzKssTnk?t=540)) Shows headless background execution in remote cloud VMs, demonstrating an automated agent crawling Hacker News and parsing stories without local CPU overhead.
- ([09:37](https://youtu.be/GURwzKssTnk?t=577)) Reviews Antigravity Customizations including third-party plugins (Google Docs, Slides, Gmail, Figma), Model Context Protocol (MCP) servers, and custom agent skills.
- ([10:10](https://youtu.be/GURwzKssTnk?t=610)) Presents Antigravity Automations, showing daily scheduled prompts that fetch calendar events, review recent communications, and deliver synthesized daily task priorities.
- ([11:00](https://youtu.be/GURwzKssTnk?t=660)) Details the VM specs provisioned per remote project thread: Debian OS with 8 GB RAM and 20 GB disk storage.

## Context Management and Codifying Taste

- ([11:42](https://youtu.be/GURwzKssTnk?t=702)) Addresses context fragmentation across Slack, Notion, Google Docs, and PRs, recommending structured markdown state persistence on disk (`.gemini/brain/`).
- ([12:31](https://youtu.be/GURwzKssTnk?t=751)) Recommends end-of-day audio voice-dumps transcribed directly into agent threads, allowing the agent to synthesize 6 months of daily context into instant performance review reports.
- ([13:20](https://youtu.be/GURwzKssTnk?t=800)) Introduces the 'Grill Me' skill prompt, where the agent actively interviews the developer to extract unwritten edge cases, priorities, and implicit engineering rules.
- ([14:05](https://youtu.be/GURwzKssTnk?t=845)) Demonstrates how agents can reverse-engineer internal enterprise web APIs (e.g. SAP, Concur) by ingesting raw cURL commands and browser cookies to build clean custom CLIs.
- ([15:10](https://youtu.be/GURwzKssTnk?t=910)) Advocates for setting ambitious macro goals with automated verification passes (Playwright UI tests, visual diff recordings) rather than constraining the model to rigid step-by-step prompts.
- ([16:29](https://youtu.be/GURwzKssTnk?t=989)) Shows how analyzing 8,736 historical chat messages allowed an agent to codify custom writing taste rules (e.g. short sentences, lowercase preferences, zero em-dashes).

## System Optimization: Blockers, Hooks, and Organic Tooling

- ([18:08](https://youtu.be/GURwzKssTnk?t=1088)) Presents the feedback loop for agent system learning: Hit Friction -> Notice Twice -> Encode into Rule/Tool -> Delete Stale Rules.
- ([19:20](https://youtu.be/GURwzKssTnk?t=1160)) Emphasizes the rule 'Twice Is a Pattern', converting repeated manual feedback comments into explicit lint rules or automated verification scripts.
- ([20:00](https://youtu.be/GURwzKssTnk?t=1200)) Explains deterministic agent hooks (such as `pre-push` git hooks) that execute fast local checks (<50ms) to reject sub-standard code before the agent marks a task complete.
- ([20:40](https://youtu.be/GURwzKssTnk?t=1240)) Outlines an organic tooling expansion strategy: spot friction, write a 20-line bash/Python helper script, and scale it into a shared CLI when patterns repeat.
- ([21:20](https://youtu.be/GURwzKssTnk?t=1280)) Illustrates git worktree isolation management, enabling parallel agents to edit separate branches within isolated directories sharing a common monorepo base.

## Advanced Demonstrations: Markdown Slide Pipelines & Browser CDP Control

- ([22:35](https://youtu.be/GURwzKssTnk?t=1355)) Explains how the presentation slides shown were generated by an agent pipeline converting Markdown to HTML, measuring layout boxes via headless Chrome, and exporting 1-to-1 to Google Slides API.
- ([24:00](https://youtu.be/GURwzKssTnk?t=1440)) Demonstrates a custom browser automation tool ('Hekki Yaku') controlling a local Google Chrome instance via Chrome DevTools Protocol (CDP) for live end-to-end web actions.
- ([25:10](https://youtu.be/GURwzKssTnk?t=1510)) Executes a live browser navigation task in Antigravity to search Airbnb for Tokyo accommodations across specific dates.
- ([26:30](https://youtu.be/GURwzKssTnk?t=1590)) Summarizes actionable takeaways: dump raw state on disk, audit agent retrospectives weekly to prune stale rules, and build lightweight single-purpose tooling.

## Key Claims

- AI coding agent success depends more on codifying engineering taste and automated verification harnesses than on picking raw foundation model capabilities.
- Micro-managing coding agents with rigid step-by-step instructions restricts them to sub-optimal local minima; giving high-level goals alongside strict automated linters/tests yields superior code.
- If a human developer has to repeat an instruction or code review comment twice to an agent, it must immediately be encoded into a persistent rule, linter, or hook.
- Agents should be granted remote isolated cloud execution environments (Debian VMs) to execute long-running tasks, crawl web APIs, and run swarms out-of-band.

## Terms & Concepts

- **Antigravity**: Google DeepMind's agentic application and execution harness designed specifically for running Gemini models across local and cloud environments.
- **Model Context Protocol (MCP)**: An open standard enabling AI agents to seamlessly interface with local and remote data sources, tools, and API servers.
- **Git Worktree**: A git feature allowing multiple working directories to be attached to a single repository, enabling parallel AI agents to work on separate branches without file conflicts.
- **Chrome DevTools Protocol (CDP)**: A low-level protocol allowing software agents and automation tools to inspect, control, and manipulate Google Chrome browser instances.
- **Grill Me Skill**: A custom agent skill prompt where the AI interviews the human developer to surface implicit context, edge cases, and design constraints.

## Candidate Topics

- Google Antigravity
- AI Agent Harnesses
- Gemini 1.5 Pro & Flash
- Model Context Protocol (MCP)
- Software Verification for AI Agents
- Git Worktree Automation
- Autonomous Engineering Workflows
