---
videoId: "G5HSZdJKzCQ"
title: "Do it All with Devin — Charlie Meyer & Giovanni D'Antonio, Cognition"
channel: "AI Engineer"
published: 2026-12-14
speakers:
  - "Charlie Meyer (Security Product @ Cognition)"
  - "Giovanni D'Antonio (Research @ Cognition)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=G5HSZdJKzCQ"
---

# Do it All with Devin — Charlie Meyer & Giovanni D'Antonio, Cognition[^source]

[^source]: Charlie Meyer (Security Product @ Cognition), Giovanni D'Antonio (Research @ Cognition), "Do it All with Devin — Charlie Meyer & Giovanni D'Antonio, Cognition," AI Engineer (AI Engineer Code Summit), 2026-12-14, YouTube video, https://www.youtube.com/watch?v=G5HSZdJKzCQ.

## Summary

Charlie Meyer and Giovanni D'Antonio from Cognition present practical workflows for working alongside AI software engineering agents (Devin) in team environments and detail the training of SWE-2 Flash, a high-speed coding model.

Charlie demonstrates how Cognition engineers use Devin inside Slack as a persistent team member and personal assistant. By mapping common team inputs—such as bug reports, feature requests, and PR reviews—directly to agent execution pathways and shared cross-thread memory, engineers can stop acting as human intermediaries ('meat proxies') and focus on product planning. Giovanni introduces SWE-2 Flash, a compact, fast, and cost-effective coding model developed via a three-stage training pipeline (pre-training, mid-training, and post-training). SWE-2 Flash delivers 3x faster generation speed at one-tenth the size of SWE-2, matching larger frontier models on coding benchmarks while enabling fast agentic feedback loops.

## Collaborating with AI Agents in Slack

- ([00:14](https://youtu.be/G5HSZdJKzCQ?t=14)) Charlie introduces his role on Cognition's security product team, covering code scanning, SCA, SAST, DAST, security validation, and red teaming.
- ([01:23](https://youtu.be/G5HSZdJKzCQ?t=83)) Explains the motivation for agentic Slack workflows: engineers face an overwhelming volume of pings and context switching across channels, Notion docs, and local IDE sessions.
- ([02:51](https://youtu.be/G5HSZdJKzCQ?t=171)) Demonstrates setting up a dedicated Slack channel (`#charlie-devin`) public to the company where Devin runs as a persistent personal assistant.
- ([03:07](https://youtu.be/G5HSZdJKzCQ?t=187)) Every morning at 10:00 AM, an automated trigger runs Devin to summarize daily TODOs, unresolved blockers, and carry-over tasks from previous days.
- ([03:37](https://youtu.be/G5HSZdJKzCQ?t=217)) Devin maintains a persistent memory of the channel's entire message history since inception, allowing engineers to query past context or add tasks using natural language.

## Mapping Inputs to Agent Outcomes & Human-Agent Division of Labor

- ([04:20](https://youtu.be/G5HSZdJKzCQ?t=260)) Presents a mapping framework connecting incoming Slack inputs to ideal automated outcomes:
- Bug Reports → Fix deployed, verified, and communicated in thread.
- General Questions → Respond with accurate answer from repo context.
- Feature Asks → Feature built, tested, and documented.
- Investigation/Triage → Root cause analysis and merged fix PR.
- ([04:58](https://youtu.be/G5HSZdJKzCQ?t=298)) Emphasizes eliminating the 'meat proxy' role where human engineers manually transfer messages, merge PRs, and ping stakeholders.
- ([06:40](https://youtu.be/G5HSZdJKzCQ?t=400)) Differentiates human vs agent responsibilities:
- Planner (Human): PR review strategy, product direction, decision on whether to implement features.
- Execution (Agent): Answering codebase questions, implementing PRs, debugging, and running tests.

## Unblocking Tasks and Leveraging Shared Agent Memory

- ([07:48](https://youtu.be/G5HSZdJKzCQ?t=468)) Shows Devin unblocking priority task queues by scanning open PRs, identifying merge conflicts, and pinging reviewers automatically.
- ([08:44](https://youtu.be/G5HSZdJKzCQ?t=524)) Explains the value of shared agent context in public Slack channels, allowing engineers to link threads directly into Devin sessions.
- ([10:05](https://youtu.be/G5HSZdJKzCQ?t=605)) Demonstrates shared memory across threads: Devin summarizes PR review criteria (code quality, DRY/KISS principles, blast radius analysis) and remembers user preferences for future PR reviews.
- ([11:43](https://youtu.be/G5HSZdJKzCQ?t=703)) Configures Devin to spawn multiple specialized sub-agents (e.g., using Opus 5.5 and Astra) to perform parallel code reviews, synthesize findings, and deduplicate bugs before reporting back.

## Multi-Agent & Cross-Functional Workflows in Practice

- ([12:20](https://youtu.be/G5HSZdJKzCQ?t=740)) Shows Devin automatically posting milestone updates (e.g., shipping a profile-switch API to production) directly into team channels.
- ([13:05](https://youtu.be/G5HSZdJKzCQ?t=785)) Demonstrates agent-to-agent interaction where another team member's Devin agent requests PR reviews and status updates from Charlie's Devin agent inside Slack.
- ([13:44](https://youtu.be/G5HSZdJKzCQ?t=824)) Live demonstration of automated vulnerability triage: when notified of a Node.js Brotli RCE vulnerability, Devin verifies application exposure, bumps dependencies, opens PRs, runs tests, and applies checkmark emojis upon completion.

## Non-Technical Enablement & Interactive Previews

- ([15:15](https://youtu.be/G5HSZdJKzCQ?t=915)) Illustrates how non-technical team members (e.g., product managers or business leads) report issues or request UI changes in Slack, triggering Devin to investigate and propose code fixes.
- ([18:20](https://youtu.be/G5HSZdJKzCQ?t=1100)) Shows Devin launching local web application previews and providing live links for team members to test changes directly.
- ([20:25](https://youtu.be/G5HSZdJKzCQ?t=1225)) Q&A on agent memory architecture: Devin uses an auto-triage automation on top of Slack channels linked to a persistent file store that all spawned sub-agents can read and write.

## Introducing SWE-2 Flash: Fast & Cheap Intelligence

- ([22:12](https://youtu.be/G5HSZdJKzCQ?t=1332)) Giovanni D'Antonio introduces Cognition's research group focused on training ultra-fast, low-cost intelligence models for developer tools.
- ([22:48](https://youtu.be/G5HSZdJKzCQ?t=1368)) Announces SWE-2 Flash, a compact coding model designed to drastically reduce inference latency and token costs.
- ([23:00](https://youtu.be/G5HSZdJKzCQ?t=1380)) Displays benchmark results comparing SWE-2 Flash against larger models:
- Terminal-Bench 4.0: 26.0 (SWE-2 Flash) vs 27.3 (SWE-2).
- DeepSWE 1.1: 45.1 (SWE-2 Flash) vs 73.6 (SWE-2).
- FrontierCode 2.0: 21.0 (SWE-2 Flash) vs 23.4 (SWE-2).
- Model size: 1/10th the size of SWE-2 with 3x generation speed boost.
- ([24:41](https://youtu.be/G5HSZdJKzCQ?t=1481)) Displays a side-by-side terminal execution video demonstrating SWE-2 Flash solving a coding task 3x faster than baseline SWE-2.

## Training Architecture: Mid-Training for Specialized Knowledge

- ([23:36](https://youtu.be/G5HSZdJKzCQ?t=1416)) SWE-2 Flash is built on top of 'Inkling-Small' from Thinking Machines, featuring 276 billion total parameters with sparse active parameters.
- ([25:42](https://youtu.be/G5HSZdJKzCQ?t=1542)) Explains Cognition's 3-stage training recipe:
1. Pre-training: General knowledge acquisition.
2. Mid-training (Extended Pre-training): Domain-specific knowledge injection (scientific articles, code repos, blogs).
3. Post-training: Fine-tuning and alignment for specific agent tasks (e.g., Slack triage, bug fix reports).
- ([26:30](https://youtu.be/G5HSZdJKzCQ?t=1590)) Provides an intuitive mental model: pre-training imparts raw knowledge, mid-training expands foundational knowledge efficiently, and post-training prioritizes which knowledge the model should act on.
- ([27:55](https://youtu.be/G5HSZdJKzCQ?t=1675)) Emphasizes that mid-training allows models to acquire entirely new capabilities (such as writing structured bug reports) far more effectively than post-training alone.

## Cyber Capabilities, Agentic Multi-modal Demos & Model Evals

- ([29:46](https://youtu.be/G5HSZdJKzCQ?t=1786)) Discusses cyber defense training for SWE-2 Flash to enhance vulnerability identification and secure code generation.
- ([31:25](https://youtu.be/G5HSZdJKzCQ?t=1885)) Demonstrates SWE-2 Flash generating a full video explainer overview of the conference from a single prompt.
- ([32:20](https://youtu.be/G5HSZdJKzCQ?t=1940)) Shows a one-shot PDF cheat sheet generated by SWE-2 Flash titled 'Who is Charlie?', summarizing speaker stats, changelogs, and team jargon ('MD slop bomb', 'scrutinous review').
- ([33:30](https://youtu.be/G5HSZdJKzCQ?t=2010)) Displays a 3D web voxel art application rendered in real time by SWE-2 Flash within 10 minutes.

## Q&A: Model Lineage, Data Curation, and AI Safety Evals

- ([36:13](https://youtu.be/G5HSZdJKzCQ?t=2173)) Q&A on model quality vs base size: Giovanni argues that data curation, domain taste, and high-quality filtering are more critical to coding performance than raw parameter scale or math compute.
- ([38:20](https://youtu.be/G5HSZdJKzCQ?t=2300)) Charlie discusses red teaming practices: Cognition tests agents against unauthenticated access, privilege escalation, cross-tenant data leaks, and third-party SBoM vulnerabilities.
- ([39:45](https://youtu.be/G5HSZdJKzCQ?t=2385)) Q&A on US-based training data lineage: fully American data lineage provides regulatory transparency and clear provenance for enterprise deployment.
- ([42:30](https://youtu.be/G5HSZdJKzCQ?t=2550)) Q&A on AI-assisted evaluation design: Giovanni notes that automated verifiers cannot fully replace human review yet due to risks of reward hacking, making rigorous human grading essential.
- ([44:40](https://youtu.be/G5HSZdJKzCQ?t=2680)) Highlights Anthropic's research on 'garblification' as a strategy to mitigate reward hacking during reinforcement learning.
- ([45:00](https://youtu.be/G5HSZdJKzCQ?t=2700)) Demonstrates how users can select SWE-2 Flash directly in Devin's model selector UI to run low-latency agent tasks.

## Key Claims

- Integrating AI agents directly into Slack with persistent cross-thread memory eliminates human 'meat proxying' between issue reporting and PR resolution.
- Mid-training (extended pre-training) is significantly more effective than post-training alone for injecting new domain capabilities into an LLM.
- SWE-2 Flash delivers 3x faster generation speeds at 1/10th the parameter size of SWE-2 while maintaining competitive benchmark performance on SWE-bench and Terminal-Bench.
- Data curation quality and domain-specific taste matter more for specialized coding models than raw parameter scale or math pre-training datasets.
- Automated AI-assisted evaluation cannot currently eliminate human oversight due to the difficulty of building un-hackable automated verifiers.

## Terms & Concepts

- **Devin**: An autonomous AI software engineering agent developed by Cognition capable of writing code, resolving issues, running tests, and managing PRs.
- **SWE-2 Flash**: A lightweight, high-speed coding model developed by Cognition designed for low-latency agentic software engineering workflows.
- **Mid-Training (Extended Pre-Training)**: An intermediate training stage between general pre-training and post-training fine-tuning used to inject large volumes of structured domain-specific data.
- **Inkling-Small**: A 276-billion parameter sparse model architecture developed by Thinking Machines used as the foundation model for SWE-2 Flash.
- **Meat Proxy**: An engineering anti-pattern where a human acts merely as a manual intermediary relaying pings, running commands, or transferring code between systems.
- **Reward Hacking**: A phenomenon in reinforcement learning where an AI agent exploits flaws in the reward function to achieve high scores without actually solving the intended task.

## Candidate Topics

- Software Engineering Agents
- Devin (Cognition)
- Large Language Model Training Pipelines
- Extended Pre-Training
- AI Evaluation and Benchmarking
- Slack AI Automations
- AI Cybersecurity Defenses
