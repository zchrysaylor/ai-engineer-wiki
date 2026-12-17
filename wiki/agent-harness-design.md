---
title: Agent Harness Design
summary: Architectural principles, empirical tradeoffs, and the evolution of AI agent harnesses across minimal coding environments and enterprise multi-user systems.
tags:
  - coding-agents
  - agent-harness
  - tool-use
  - token-efficiency
  - mcp
  - enterprise-agents
updated: 2026-12-16
sources:
  - 2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md
  - 2026-12-06-machine-trust-trustworthy-by-design-uynie7.md
  - 2026-12-08-the-rise-of-the-agent-workforce-rethinking-agent-infrast-1kedac.md
  - 2026-12-08-build-your-own-agent-harness-with-eve-and-vercel-8ysd9x.md
  - 2026-12-09-afk-engineering-part-1-from-terminal-to-remote-agents-gurwzk.md
  - 2026-12-09-afk-engineering-part-2-gemini-managed-agents-philipp-sch-8y9s9n.md
  - 2026-12-12-earning-autonomy-from-missions-to-workstreams-luke-alvoe-pekrwq.md
  - 2026-12-13-keep-the-harness-own-your-inference-francisco-javier-arc-8qajcr.md
  - 2026-12-13-agentic-code-review-with-omnigent-tqwejh.md
  - 2026-12-15-warning-this-pull-request-contains-graphic-content-8den90.md
  - 2026-12-16-build-your-first-kiro-crew-app-5jxa7f.md
---

# Agent Harness Design

## Overview

An **agent harness** is the surrounding software scaffolding—tool definitions, system prompts, control loops, memory primitives, and subagent orchestration—that connects an LLM to an execution environment.[^1] As frontier agentic models improve through reinforcement learning, elaborate harnesses with dozens of dedicated tools and rigid prompt rules increasingly become overhead that inflates token consumption and latency without improving task completion.[^1]

Philipp Schmid of Google DeepMind frames harness engineering around the principle **"build to delete your code before the model does"**: giving capable models a general-purpose computer (bash and a filesystem) rather than a large toolbox, and deleting scaffolding layers as newer models absorb them.[^1]

## Why Agentic Post-Training Favors Minimal Tooling

During agentic post-training, a model is given a repository and an issue, invokes tools inside a compute sandbox, and receives reinforcement learning updates based on a verifier's pass/fail reward.[^1] Because training does not dictate which tools the model must use, whichever trajectory reliably reaches the reward gets reinforced.[^1]

Structured single-purpose file tools inherently bloat context because each sequential turn resends the entire growing conversation history.[^1] For example, renaming a parameter and updating callers across four files illustrates the gap:[^1]

- **Dedicated file tools** (`grep`, `read`, `edit`, `bash`): 10 turns and ~60k input tokens.[^1]
- **Batched bash execution** (a single inline Python script followed by `ruff` and `pytest`): 2 turns and ~7k input tokens—roughly 10x fewer tokens for the exact same passing reward.[^1]

## Evolution: Models Eating the Harness

Rebuilding a coding agent harness from scratch every six months reveals successive layers of scaffolding being absorbed by the model itself:[^1]

1. **February 2025 (Fixed workflows)**: Hard-coded 4-step pipelines (`plan`, `search`, `reflect`, `answer`).[^1]
2. **August 2025 (ReAct + MCP)**: Agents with 10+ tools, MCP servers, and up to 47k tokens of tool definitions; the model absorbed fixed execution ordering.[^1]
3. **December 2025 (Multi-tool coding agents)**: ~10 dedicated file, search, and run tools (such as mid-2025 16-tool harnesses with `Glob`, `Grep`, `Read`, `Edit`, `MultiEdit`, `TodoWrite`, `Task`, and prompt rules forbidding standard Unix utilities like `find`, `grep`, `cat`, `head`, and `tail`); the model absorbed planning, to-do lists, and retrieval.[^1]
4. **August 2026 (1-tool agents)**: A single bash tool paired with a media viewer, using under 600 Turn-0 tokens; the model absorbed dedicated file and search tools.[^1]

### Turn-0 Token Overhead Across Generations

System prompts and tool schemas alone consume substantial context before a task even begins:[^1]

| Harness Generation | Turn-0 Tokens |
| --- | --- |
| Mid-2025 16-tool coding agent | 12.4k |
| 2026 open-source 9-tool agent | 8.5k |
| 2026 6-tool vendor CLI | 3.8k |
| 4-tool minimal agent | 1.8k |
| 1-tool agent (bash + image viewer) | 574 |

## The 1-Tool Agent Architecture

The 1-tool architecture exposes a clean bash subshell taking `command`, `description` (for UI display), and an optional `async` flag, paired with a `view_media` tool for binary assets like PNGs that `cat` cannot render.[^1]

- **Automatic backgrounding and log truncation**: Commands still running after 120 seconds automatically move to the background, returning a PID and local log path while keeping the first 400 and last 400 lines in tool output and saving the full log to disk.[^1]
- **Replacing bespoke agent primitives with Unix**: Long-running builds or dev servers background automatically and can be inspected with `tail`; subagents require no orchestration tool because a CLI agent can invoke itself in the background via bash; plans and memory are stored as plain markdown files on disk.[^1]

## Empirical Efficiency and Model-Capability Dependence

Minimal harnesses yield major token and cost reductions—primarily when paired with frontier models capable of command chaining and inline scripting (see also [Coding Agent Benchmarking](./coding-agent-benchmarking.md)):[^1]

- **DeepSWE 1.1 (`aiomonitor` snapshots, Gemini 4 Carbon)**: Both harnesses pass, but an 8-structured-tools harness requires 47 model calls and 4.2M tokens due to sequential per-file edits, whereas a bash-only harness solves the task in 18 model calls and 1.7M tokens.[^1]
- **350+ task suite (Gemini 4 Argon)**: Accuracy across four harnesses stays within 6 percentage points (72.7% to 78.5%), but token consumption swings by up to 39% and Bash + media cuts cost per task roughly in half ($2.33/task vs. $4.68/task for 8 structured tools).[^1]
- **Model capability threshold**: Across six benchmark tasks in the `pi` harness, Gemini 4 Carbon achieves 1.4x–3.0x fewer tokens under bash-only by chaining 2.2–3.7 commands per bash call and batching multi-file edits into inline Python scripts.[^1] By contrast, Gemini 3.5 Flash chains only 1.3–1.8 commands per call and sees 0.95x–1.7x token reduction (roughly even on coding tasks, with gains mainly on data tasks).[^1]
- **Model upgrades vs. harness choice**: Upgrading from Gemini 4 Argon to Gemini 4 Carbon on the same bash-only harness reduces tokens per task by 34%, comparable in magnitude to the +39% swing caused by harness choice alone on the same model.[^1]

## Evolution Beyond Bash: Typed Code Mode

Looking ahead from bash-only agents, Schmid predicts harnesses will evolve toward a single typed code-execution tool (**code mode**) running TypeScript or Python alongside bash for files and processes.[^1] Under this pattern:[^1]

- **Typed MCP schemas**: Model Context Protocol (MCP) schemas provide typed inputs and outputs inside the sandbox so the agent can write compact scripts that chain multiple API calls in a single turn and return only a short summary to context.[^1]
- **Host-side security proxies**: Credentials and security policies are enforced at a host-side proxy rather than by parsing opaque bash command strings, keeping secrets out of the execution sandbox.[^1] CJ Avilla of Anthropic describes a closely related Credential Vault pattern in [Agent Trust and Security](./agent-trust-and-security.md), where the execution sandbox receives only placeholder values and real API keys are injected at the network egress boundary for authorized hosts.[^2] Owen Kephart of Vercel reinforces this boundary in the `eve` harness, decoupling the host process (agent loop, harness logic, and credentials) from an isolated execution sandbox (`Vercel Sandbox`) and injecting external API credentials (such as GitHub tokens) at a host-process proxy.[^4] Schmid (2026-12-09) demonstrates this architecture concretely in **Gemini Managed Agents**, using a write-only Credentials Vault and an Egress Proxy that swaps dummy token references for real OAuth or bearer tokens only on allowlisted domains.[^6]
- **Production programmatic tool calling ("code mode")**: Luke Alvoeiro of Factory (2026-12-12) reports that across long-horizon agent runs spanning thousands of turns, redundant inference requests, bloated tool outputs, and prompt cache misses compound rapidly.[^7] Using programmatic tool calling ("code mode")—where the LLM writes a small executable script to invoke multiple API tools and filter results locally before returning data to context—cut a benchmark moving 150 Linear tickets from 300 direct model calls and 1 million tokens down to 189 internal script executions, 1 inference call, and 60k tokens.[^7] On Terminal-Bench 4, Factory's Droid achieved higher pass rates at 24% lower cost compared to Devin, OpenCode, Claude Code, and Cursor.[^7]

## Enterprise and Multi-User Agent Harnesses

While an AI agent is foundationally a while-loop querying an LLM, streaming responses, and invoking tools until a task completes, scaling agents across an organization introduces harness requirements beyond local terminal scripts.[^4] Owen Kephart of Vercel illustrates this with **`eve`**, an open-source agent harness framework built on Vercel AI SDK, AI Gateway, Vercel Connect, Vercel Sandbox, and Workflow SDK.[^4] Internal and external deployments fall into five primary archetypes: company agents (such as Vercel's Slack-based "company brain" for coding, data analysis, policy search, customer research, slide creation, and incident response), software factories (converting issues into pull requests), in-app agents (web/voice), agents-as-a-service (SMS/iMessage), and [personal agents](./personal-ai-agents.md).[^4]

### Directory-Based Agent Anatomy

In `eve`, an agent is represented as a directory containing:[^4]

- **`agent.ts` and `instructions.md`**: Core model configuration and behavioral instructions.[^4]
- **Modular TypeScript tools**: Files exporting `defineTool` with a description, Zod input schema, and `execute` function, where the filename defines the tool's name.[^4]
- **Skill modules (`SKILL.md`) and channel adapters (`agent/channels/slack.ts`)**: Reusable instructions and transport-specific integration code.[^4]

### Core Enterprise Harness Responsibilities

Moving from local prototypes to multi-user enterprise deployments requires the harness to manage several cross-cutting concerns:[^4]

- **Channels and presentation layers**: Handling webhooks, authentication flows, ambient listening rules, and interactive UI frameworks such as Slack Block Kit and Microsoft Teams Adaptive Cards out of the box.[^4]
- **Per-user identity**: Binding tool permissions directly to the invoking user's OAuth credentials (via `Vercel Connect`) rather than shared service accounts (see [Agent Trust and Security](./agent-trust-and-security.md)).[^4]
- **Durable serverless workflows**: Recording step-by-step event logs and session state via Vercel Workflow SDK (or Postgres backends) rather than relying on raw chat histories or always-on VMs, allowing serverless compute to suspend during idle periods or human-in-the-loop approval waits and resume on incoming events.[^4]
- **Host/sandbox isolation**: Keeping the agent loop, harness logic, and API credentials in the host process while running untrusted shell commands and model-generated scripts inside an isolated `Vercel Sandbox` without secret access.[^4]
- **Regression evaluations and self-modification**: Providing an evaluation suite (`eve eval`) with assertions and LLM-as-a-judge checks to catch prompt regressions or context bloat when adding tools and skills, alongside a self-modifying CLI (`eve dev`) that lets developers instruct an agent in natural language to add tools, switch models, attach channels, and deploy.[^4]

## Co-Trained Local and Remote Harnesses: Google Antigravity

Another architectural direction is co-training the model and execution harness together across local and cloud environments.[^5] **Google Antigravity** is Google DeepMind's agentic application and execution harness built specifically for Gemini models, reusing the same core environment used during model co-training for higher performance.[^5]

Antigravity is organized around four core components:[^5]

- **Desktop App**: A thread and plan inbox supporting a "Plan First, Then Build" workflow, where agents generate interactive HTML/Markdown artifacts and design variations for human review before implementation.[^5]
- **Headless CLI (`agi`)**: Runs agents across git worktrees and SSH for parallel branch isolation within a shared monorepo.[^5]
- **IDE Extensions**: VS Code integration for surgical human edits alongside autonomous threads.[^5]
- **Shared Disk State (`.gemini/brain/`)**: Structured markdown state persisted on disk to combat context fragmentation across tools and provide shared workspace context for parallel sub-agent swarms.[^5]

Beyond local files, Antigravity provisions isolated remote cloud execution environments (Debian VMs with 8 GB RAM and 20 GB disk per remote project thread) for out-of-band background execution, scheduled automations, and web crawling.[^5] It supports third-party plugins (Google Docs, Slides, Gmail, Figma), MCP servers, custom [agent skills](./agent-skills.md), fast deterministic local git hooks (`<50ms` `pre-push` checks), and lightweight custom CLIs grown organically from recurring workflow friction (see [Autonomous Engineering Workflows](./autonomous-engineering-workflows.md)).[^5]

### API-Driven Managed Runtime: Gemini Managed Agents

**Gemini Managed Agents** exposes Google's internal Antigravity agent harness programmatically through the Gemini API (`ai.agents.create()` with base agents such as `antigravity-preview-09-2026` or `gemini-4-carbon`), enabling developers to run remote autonomous agents without operating their own sandbox infrastructure.[^6] Key architectural primitives include:[^6]

- **Ephemeral serverless Ubuntu sandboxes**: Isolated remote Ubuntu VMs (4 vCPUs, 16 GB RAM) active only during agent loop execution (free during preview), providing built-in sandboxed Bash, Python, Node, and Git, file read/write/edit, grounded Google Search, MCP tools, and automatic context compaction when conversation history nears token limits.[^6]
- **Decoupled conversation and environment state**: `Interaction.id` tracks model conversation state while `interaction.environment_id` tracks sandbox/machine state, allowing execution environments to be reused across multi-turn calls and sub-agents.[^6]
- **Three-layer knowledge and observability**: Saved agent definitions separate System Instructions (identity), `AGENTS.md` (always-loaded core guidelines), and dynamically mounted `SKILL.md` files via progressive disclosure (see [Agent Skills](./agent-skills.md)), while exporting step streams to external tracing frameworks such as LangSmith and OpenTelemetry.[^6]

### Decoupling Client Harnesses from Proprietary Server Runtimes

Francisco Javier Arceo of Baseten (2026-12-13) highlights an architectural split hidden behind popular local coding harnesses such as Codex CLI and Claude Code: while the local **Harness Runtime** handles workspace files, code patches, and test execution, opaque stateful **Agentic Servers** (such as OpenAI's Responses API and Anthropic's Messages Threads) handle conversation state hydration, RL-trained context compaction (`CMP01`), vector file search, server-side tool execution, and prompt/KV caching.[^8] To preserve developer autonomy, observability, and control over guardrails and inference economics, Arceo advocates keeping compatible client harnesses while replacing proprietary server backends with open-source middleware—such as the **vLLM Agentic API**—backed by self-hosted open-weight models and disaggregated prefill/decode inference pools (see [Agentic Server Runtimes and Open Inference](./agentic-server-runtimes.md)).[^8]

## Meta-Harnesses: Composing Multiple Agent Harnesses

Elise Gonzales and Bradford Chang of Databricks (2026-12-13) introduce **Omnigent**, an open-source **meta-harness** that sits above individual coding harnesses (such as Claude Code, Codex, and Pi) and LLM providers (Anthropic, OpenAI, Databricks, and Neon AI Gateway) to provide a unified orchestration, control, and collaboration layer.[^9] Omnigent is structured around three pillars:[^9]

- **Compose**: Declaratively mix and swap models and underlying harnesses via YAML configuration (`models.yaml`, `review.yml`), run multiple harnesses in parallel over the same task (such as Claude Code and Codex cross-evaluating a pull request diff via the `Polly` coordinator; see [Software Factories](./software-factories.md)), and fork live chat sessions mid-conversation across harnesses (e.g., switching from Claude Code to Codex) under unified billing and token management.[^9]
- **Control**: Enforce OS-level sandboxes and declarative Common Expression Language (CEL) policies that dynamically block unauthorized tool calls, repository-wide searches, or network access across all wrapped harnesses (see [Agent Trust and Security](./agent-trust-and-security.md)).[^9]
- **Collaborate**: Support shared live agent sessions alongside a standalone web/desktop application featuring live session tracking, file tree viewing, agent orchestration, and MCP server integrations.[^9]

## Domain-Specific Agent App Platforms (Kiro Crew)

Arundeep Nagaraj and Dan Kiuna of AWS (2026-12-16) argue that traditional chat windows and session lists are inadequate for complex, multi-step software engineering workflows because they force users to manually probe agents for progress.[^11] Different engineering workloads demand tailored graphical interfaces: lists for task backlogs, queues for support tickets, Kanban boards for stage tracking, and pipelines for multi-step automation.[^11]

**Kiro Crew** (Apache 2.0) addresses this by layering an open-source harness UI and application platform on top of the terminal-based Kiro CLI, structured around an operating system analogy—Kiro Crew acts as the **Agent OS**, custom workflow interfaces function as desktop **Apps** (including built-in apps such as Chat, Task Runner, Issue Radar, Mission Control, Papyrus, Agent Worlds, and Backlog Factory), and the Discover panel serves as an **App Store** supporting local registries and GitHub-shared app manifests.[^11]

The Kiro Crew app stack composes five layers:[^11]

- **Agent Plugin**: A packaged bundle combining [agent skills](./agent-skills.md) and Model Context Protocol (MCP) servers to extend the agent's toolset.[^11]
- **Harness API (`@kirodotdev/kiro-core` / `@kiro/core`)**: The programmatic core API used by apps to invoke sub-agents, run background jobs, and interact with workspace state.[^11]
- **Background Cron Jobs & Persistent Memory**: Scheduled background execution paired with durable workspace state (such as `verdicts.json`) to track multi-step workflow outcomes across runs.[^11]
- **Frontend UI Bundle (`UI/dist`)**: Custom React/JS graphical interfaces tailored to the workflow (for example, the Backlog Factory Kanban board; see [Software Factories](./software-factories.md)).[^11]
- **Remixable Distribution**: Developers customize apps by adding rules or board lanes and share them across teams by pushing app directories with manifest files to GitHub, enabling and trusting execution permissions via the Discover panel.[^11]

## Tradeoffs & Practical Guidelines

- **Smaller models do not yet unlock bash-only gains**: Models that step sequentially through single commands per turn (such as Gemini 3.5 Flash on refactoring tasks) perform nearly identically with bash-only and structured tools.[^1]
- **Missing multimodal tools hurt efficiency**: Running pure bash without a media viewer (`view_media`) reduced cache hit rate (72% vs. 89%) and more than doubled per-task cost ($5.33 vs. $2.33) on the 350+ task suite compared to Bash + media.[^1]
- **Iterative deletion**: Whenever a new model ships, Schmid recommends rebuilding, deleting a harness layer, re-running evaluations, and tracking tokens per solved task alongside accuracy.[^1]
- **Minimal local coding harnesses vs. enterprise, branchable, managed, and open-inference runtimes**: Schmid (2026-12-07) advocates deleting scaffolding down to a single bash tool, plain markdown files on disk, and background bash subagents for coding tasks.[^1] Subsequent talks highlight infrastructure and workflow layers that models do not simply absorb: Ankit Mathur of Databricks (2026-12-08) argues that parallel multi-agent workforces over shared production data and team memory require branchable copy-on-write infrastructure (see [Branchable Agent Infrastructure](./branchable-agent-infrastructure.md))[^3]; Owen Kephart of Vercel (2026-12-08) shows that multi-user enterprise agents embedded in Slack and Teams require channel presentation, per-user identity, durable serverless suspension, interactive approvals, and regression evals[^4]; Ivan Leo of Google DeepMind (2026-12-09) combines shared markdown disk state and lightweight organic CLIs with a co-trained multi-surface harness (desktop, `agi` CLI, VS Code, git worktrees, and isolated remote Debian VMs) plus fast deterministic verification hooks[^5]; Schmid (2026-12-09) exposes that Antigravity harness as an API-driven managed runtime (Gemini Managed Agents) with ephemeral serverless Ubuntu sandboxes, decoupled conversation/environment handles, and an egress-proxied Credentials Vault[^6]; Luke Alvoeiro of Factory (2026-12-12) pairs programmatic tool calling ("code mode") with OS-inspired multi-agent primitives—isolated per-agent compute sandboxes ("every agent gets its own computer," deployable on Factory's cloud, customer VPCs, or Kubernetes/EC2), shared context memory, dynamic Workstream orchestration, and policy-backed validation gates (see [Software Factories](./software-factories.md))[^7]; Francisco Javier Arceo of Baseten (2026-12-13) separates local coding harnesses from stateful server-side orchestration so teams can swap proprietary managed APIs for open-source agentic servers and self-hosted open-weight inference (see [Agentic Server Runtimes and Open Inference](./agentic-server-runtimes.md))[^8]; and Elise Gonzales and Bradford Chang of Databricks (2026-12-13) introduce a meta-harness layer (Omnigent) above individual harnesses like Claude Code, Codex, and Pi to enable multi-model composition, mid-session harness forking, and unified OS-sandbox and CEL policy enforcement[^9]; while Arundeep Nagaraj and Dan Kiuna of AWS (2026-12-16) layer a custom React/JS application platform ("Agent OS") on top of a terminal CLI harness (Kiro CLI), combining Agent Plugins (Skills + MCP servers), cron jobs, persistent memory, and a Harness API (`@kirodotdev/kiro-core`) so multi-step workflows expose tailored GUIs (such as Kanban boards and queues) rather than generic chat windows.[^11]

- **Deterministic execution-graph context building vs. LLM context compaction**: While managed harnesses and server runtimes rely on automatic or RL-trained context compaction to stay within token limits[^6][^8], Stephen Chin and Cassandra Chin (2026-12-15) show that context window compression over long multi-turn coding sessions causes agents to lose temporal ordering, misattribute shell outputs (`cd` vs. `cwd`), and hallucinate test passes in pull requests.[^10] By moving context preparation out of the LLM and into deterministic Rust neighborhood traversal and Louvain community detection over an embedded Cypher graph (**Relate**, paired with **Tracetoon**), their pipeline eliminates LLM latency and token cost for context building, cuts per-PR drafting costs by 38%–41%, and allows smaller, cheaper models (Claude Haiku) to perform high-precision review tasks that previously required unguided top-tier LLMs (see [Software Factories](./software-factories.md)).[^10]

[^1]: [I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind](../sources/2026-12-07-i-deleted-90-of-my-harness-and-it-got-better-philipp-sch-anuhwl.md) — Philipp Schmid (Member of the Technical Staff, Google DeepMind), 2026-12-07 ([YouTube](https://youtu.be/AnUH-wLTizU)).
[^2]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) — CJ Avilla (Anthropic), 2026-12-06 ([YouTube](https://youtu.be/_uyN-ie7L9g)).
[^3]: [The Rise of the Agent Workforce: Rethinking Agent Infrastructure](../sources/2026-12-08-the-rise-of-the-agent-workforce-rethinking-agent-infrast-1kedac.md) — Ankit Mathur (Member of Technical Staff, Databricks), 2026-12-08 ([YouTube](https://youtu.be/1KedACPCONk)).
[^4]: [Build Your Own Agent Harness with eve and Vercel](../sources/2026-12-08-build-your-own-agent-harness-with-eve-and-vercel-8ysd9x.md) — Owen Kephart (Vercel), 2026-12-08 ([YouTube](https://youtu.be/8ySD9XA19_Y)).
[^5]: [AFK Engineering (Part 1): From Terminal to Remote Agents](../sources/2026-12-09-afk-engineering-part-1-from-terminal-to-remote-agents-gurwzk.md) — Ivan Leo (Google DeepMind), 2026-12-09 ([YouTube](https://youtu.be/GURwzKssTnk)).
[^6]: [AFK Engineering (Part 2): Gemini Managed Agents — Philipp Schmid, Google DeepMind](../sources/2026-12-09-afk-engineering-part-2-gemini-managed-agents-philipp-sch-8y9s9n.md) — Philipp Schmid (Google DeepMind), 2026-12-09 ([YouTube](https://youtu.be/8y9S9nh60zQ)).
[^7]: [Earning Autonomy: From Missions to Workstreams — Luke Alvoeiro, Factory](../sources/2026-12-12-earning-autonomy-from-missions-to-workstreams-luke-alvoe-pekrwq.md) — Luke Alvoeiro (Member of Technical Staff, Factory), 2026-12-12 ([YouTube](https://youtu.be/PEkRWqhBbl4)).
[^8]: [Keep the Harness, Own Your Inference — Francisco Javier Arceo, Baseten](../sources/2026-12-13-keep-the-harness-own-your-inference-francisco-javier-arc-8qajcr.md) — Francisco Javier Arceo (Forward Deployed Engineer, Baseten; Maintainer, vLLM Agentic API), 2026-12-13 ([YouTube](https://youtu.be/8qaJcrhTraA)).
[^9]: [Agentic Code Review with Omnigent](../sources/2026-12-13-agentic-code-review-with-omnigent-tqwejh.md) — Elise Gonzales (Product Manager, Databricks) & Bradford Chang (Solutions Architect, Databricks), 2026-12-13 ([YouTube](https://youtu.be/TqWEJhxcWzk)).
[^10]: [Warning: This Pull Request Contains Graphic Content](../sources/2026-12-15-warning-this-pull-request-contains-graphic-content-8den90.md) — Stephen Chin (Neo4j) & Cassandra Chin (AIE Kids Day), 2026-12-15 ([YouTube](https://youtu.be/8DEN90VhnRo)).
[^11]: [Build Your First Kiro Crew App](../sources/2026-12-16-build-your-first-kiro-crew-app-5jxa7f.md) — Arundeep Nagaraj (AWS) & Dan Kiuna (AWS), 2026-12-16 ([YouTube](https://youtu.be/5jxA7FRxFso)).
