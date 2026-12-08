---
videoId: "AnUH-wLTizU"
title: "I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind"
channel: "AI Engineer"
published: 2026-12-07
speakers:
  - "Philipp Schmid (Member of the Technical Staff, Google DeepMind)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=AnUH-wLTizU"
---

# I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind[^source]

[^source]: Philipp Schmid (Member of the Technical Staff, Google DeepMind), "I deleted 90% of my harness (And It Got Better) — Philipp Schmid, Google DeepMind," AI Engineer (AI Engineer Code Summit), 2026-12-07, YouTube video, https://www.youtube.com/watch?v=AnUH-wLTizU.

## Summary

Philipp Schmid of Google DeepMind presents empirical evidence that as frontier agentic models improve through reinforcement learning, elaborate agent harnesses with dozens of structured tools and rigid system prompts actively get in the way. After briefly introducing Google DeepMind's recent releases—Gemini 4 Carbon for long-horizon agentic tasks and the multimodal Gemini Decisions API—Schmid traces his recurring six-month experiment of rebuilding coding agent harnesses from scratch. Stripping a 16-tool harness down to a single bash tool (paired with a media viewer for images) slashes Turn-0 overhead from 12.4k tokens to 574 tokens, replacing custom subagent, planning, memory, and background-task primitives with standard Unix processes and files. Across a 350+ task benchmark and live side-by-side coding traces, Schmid shows that accuracy scores remain tightly clustered across harness designs because capable models work around tool limitations, masking a massive 39% swing in token consumption and roughly 2x cost difference. Stronger models like Gemini 4 Carbon exploit bash to chain 2.2 to 3.7 commands per call and execute inline Python scripts that batch multi-file edits, cutting token usage by 1.4x to 3.0x compared to structured tools—an efficiency gain that smaller models like Gemini 3.5 Flash do not yet achieve. Looking ahead, Schmid argues that 2027 engineering will center on tokens per solved task rather than accuracy alone, predicting an evolution from bash toward a single typed code-execution tool backed by MCP schemas and host-side security proxies.

## Google DeepMind Releases: Gemini 4 Carbon and Decisions API

- ([00:14](https://youtu.be/AnUH-wLTizU?t=14)) Schmid opens with Google DeepMind's six-month shipping cadence from Google I/O in May through November 11, 2026, spanning models (including Gemini 3.5 Flash, Gemini 4 Argon, and Gemini 4 Carbon), developer platform features (Managed Agents, Credentials API, Computer Use), and audio models (Lyria 3.5, Gemini 3.6 TTS).
- ([00:39](https://youtu.be/AnUH-wLTizU?t=39)) Gemini 4 Carbon, released November 10, 2026 as DeepMind's strongest model for long-horizon agentic work, ranks #1 on CursorBench 4.0, Perplexity WANDR, and Zapier AutomationBench at over 2x lower cost per task, and #2 on Multimodal Knowledge Agents (MKA) at over 4x lower cost. Internal Google deployments showed 25% more vulnerabilities found in Project ZeroBot compared to Gemini 4 Argon, Signal's protocol code formally proven in weeks via AlphaProof Code, and 40x more protein homologs discovered. Launch pricing is $2/$10 per 1M tokens through November 30, then $4/$20.
- ([01:00](https://youtu.be/AnUH-wLTizU?t=60)) DeepMind launched the Gemini Decisions API powered by Gemini Decision 1 roughly an hour before the talk. Built for fast, calibrated bounded choices—such as tool selection, model routing, policy checks, and context grading—it evaluates up to 1,000 yes/no, multiple-choice, or rubric questions in a single forward pass with confidence scores. It natively accepts multimodal inputs (text, images, audio, video, PDFs), achieves 150–250 ms end-to-end latency, and costs $0.10 per 1M input tokens with no output tokens billed.

## How Agentic Post-Training Favors Minimal Tooling

- ([01:34](https://youtu.be/AnUH-wLTizU?t=94)) In agentic post-training, a model receives a task (a repository and issue), invokes tools (bash, read, edit, search) inside a compute sandbox, and gets updated via reinforcement learning based on a verifier's pass/fail reward. Crucially, no one dictates which tools the model should choose; whatever path reliably reaches the reward gets reinforced.
- ([02:04](https://youtu.be/AnUH-wLTizU?t=124)) Comparing two paths to rename a parameter and update callers across four files illustrates why structured tools bloat context: Path A (dedicated file tools like grep, read, edit, and bash) requires 10 turns and ~60k input tokens because each turn resends the growing conversation context. Path B (a single inline Python script via bash followed by ruff and pytest) finishes in 2 turns and ~7k input tokens—roughly 10x fewer tokens while hitting the exact same passing reward.

## Four Rebuilds: Shrinking to a 1-Tool Agent

- ([02:52](https://youtu.be/AnUH-wLTizU?t=172)) Every six months, Schmid rebuilds his coding agent harness from scratch to test how much scaffolding models still require versus what has become unnecessary overhead.
- ([03:08](https://youtu.be/AnUH-wLTizU?t=188)) A typical mid-2025 coding agent relied on ~16 dedicated tools (Task, Bash, BashOutput, KillShell, Glob, Grep, LS, Read, Edit, MultiEdit, Write, NotebookEdit, WebFetch, WebSearch, TodoWrite, ExitPlanMode) alongside heavy system prompt mandates forbidding standard Unix utilities like find, grep, cat, head, and tail.
- ([03:32](https://youtu.be/AnUH-wLTizU?t=212)) Across four rebuilds, models progressively absorbed layers of the harness: (1) Feb 2025 fixed 4-step Workflows (plan, search, reflect, answer); (2) Aug 2025 ReAct agents with 10+ tools, MCP servers, and 47k tokens of tool definitions (model ate fixed ordering); (3) Dec 2025 coding agents with ~10 file/search/run tools (model ate planning, to-do lists, and retrieval); and (4) Aug 2026 1-tool agents using just bash plus an image viewer with under 600 Turn-0 tokens (model ate file and search tools).
- ([04:11](https://youtu.be/AnUH-wLTizU?t=251)) The 1-tool architecture gives the model a computer rather than a toolbox. The bash tool runs commands in a clean subshell and takes command, description (for UI display), and an optional async flag. Commands still running after 120 seconds automatically move to the background, returning a PID and a local log file path while keeping the first 400 and last 400 lines in output and saving the full log to disk.
- ([04:59](https://youtu.be/AnUH-wLTizU?t=299)) Bash plus a filesystem natively replaces dedicated agent primitives: long-running builds or dev servers background automatically so the agent can inspect logs with tail; subagents require no special orchestration tool because a CLI agent can invoke itself in the background via bash; and plans or memory are managed by reading and writing plain markdown files.
- ([05:44](https://youtu.be/AnUH-wLTizU?t=344)) Visualizing Turn-0 token overhead (system prompt plus tool definitions) shows a sharp contraction across generations: 12.4k tokens for a mid-2025 16-tool coding agent, 8.5k for a 2026 open-source 9-tool agent, 3.8k for a 2026 6-tool vendor CLI, 1.8k for a 4-tool minimal agent, and just 574 tokens for the 1-tool agent (bash plus image viewer).

## Evaluating Harness Overhead: Accuracy vs. Token Efficiency

- ([06:19](https://youtu.be/AnUH-wLTizU?t=379)) On a DeepSWE 1.1 task (adding snapshots to aiomonitor) using Gemini 4 Carbon at medium thinking, both harnesses pass, but the 8-structured-tools harness requires 47 model calls and 4.2M tokens because it edits files sequentially turn by turn after initial parallel reads. The bash-only harness solves the identical task in 18 model calls and 1.7M tokens.
- ([07:15](https://youtu.be/AnUH-wLTizU?t=435)) On a broader 350+ task suite (coding, terminal, and office work) using Gemini 4 Argon, four harnesses were benchmarked: Bash + media (adding view_media because cat cannot display PNG binaries) scored 72.7% at 3.82M tokens/task (1.0x base), 89% cache hit rate, and $2.33/task; Bash only scored 74.9% at 5.38M tokens/task (1.29x), 72% cache hit, $5.33/task; Structured tools A (8 tools) scored 78.5% at 5.13M tokens/task (1.36x), 76% cache hit, $4.68/task; and Structured tools B (7 tools) scored 72.7% at 5.31M tokens/task (1.21x), 84% cache hit, $3.01/task. While accuracy lands within 6 points, token usage varies by up to 39% and Bash + media cuts cost per task roughly in half compared to Structured tools A.

## Live Trace Demo: Gemini 3.5 Flash vs. Gemini 4 Carbon

- ([09:12](https://youtu.be/AnUH-wLTizU?t=552)) Schmid runs a recorded side-by-side demo using the pi harness on a billing-service refactoring prompt across four configurations: Gemini 3.5 Flash and Gemini 4 Carbon, each paired with default structured tools versus bash-only.
- ([09:53](https://youtu.be/AnUH-wLTizU?t=593)) The traces highlight how model capability unlocks bash efficiency: Gemini 3.5 Flash performs virtually identically with default tools (15 model calls, 25 tool calls, 118.7k tokens) and bash-only (16 model calls, 25 tool calls, 118.7k tokens) because it still runs single commands per turn. Gemini 4 Carbon drops to 10 model calls, 19 tool calls, and 65.7k tokens with default tools, and further down to 6 model calls, 9 tool calls, and 40.3k tokens with bash-only by writing a single Python script to edit all files in one shot.
- ([11:12](https://youtu.be/AnUH-wLTizU?t=672)) Across six benchmark tasks (parameter rename, 42-doc rebrand, flaky test bisect, log top-five, 96-CSV rollup, and incident report), bash-only reduces token usage by 1.4x to 3.0x for Gemini 4 Carbon, whereas Gemini 3.5 Flash sees 0.95x to 1.7x (roughly even on coding tasks, higher gains on data tasks). Carbon chains 2.2 to 3.7 commands per bash call compared to 1.3 to 1.8 for Flash.
- ([11:50](https://youtu.be/AnUH-wLTizU?t=710)) Inspecting raw rename-task traces for Gemini 4 Carbon shows default tools requiring 15 tool calls across 5 model calls (37.8k tokens) with one edit call per file, while bash-only edits all four files, inspects git diff, and runs ruff, pyright, and pytest in a single inline Python and shell invocation (28.1k tokens total).
- ([12:19](https://youtu.be/AnUH-wLTizU?t=739)) Comparing bash-only traces between models on the same task shows Gemini 3.5 Flash making 21 bash calls (21 commands, 1.5 commands/call, 122.7k tokens) by stepping sequentially through reads and writes, whereas Gemini 4 Carbon makes 6 bash calls (13 commands, 2.2 commands/call, 28.1k tokens) using targeted ripgrep searches and batched Python edits.

## The Future Beyond Bash: Typed Code Mode and Key Takeaways

- ([13:09](https://youtu.be/AnUH-wLTizU?t=789)) Schmid contends that models will keep eating the harness and that 2027 will revolve around tokens per solved task. Upgrading from Gemini 4 Argon to Carbon on the same bash-only harness cuts tokens per task by 34%, while harness choice alone swings token usage by +39% on the same model. Because frontier models work around clumsy harnesses to still succeed, accuracy metrics alone conceal severe token and latency waste.
- ([13:56](https://youtu.be/AnUH-wLTizU?t=836)) Looking six months ahead, Schmid predicts 1-tool harnesses will evolve past raw bash toward a single code-execution tool (code mode) running TypeScript or Python alongside bash for files and processes. Under this pattern, MCP makes a comeback with typed input/output schemas so models can write compact scripts that chain API calls inside a sandbox and return only a short summary to context, while credentials and security policies remain safely enforced at a host-side proxy rather than parsing opaque bash strings.
- ([14:56](https://youtu.be/AnUH-wLTizU?t=896)) Schmid closes with three guidelines under the motto "Build to delete your code before the model does": (1) give the model a computer (bash and a filesystem) rather than a toolbox; (2) whenever a new model ships, rebuild, delete a harness layer, and re-run evals; and (3) measure tokens per solved task, not only accuracy. Reference implementations are linked at philschmid.de/pi-just-bash and philschmid.de/code-mode.

## Key Claims

- Agentic post-training reinforces whatever tool path reliably reaches the verifier reward, which favors concise bash scripts over turn-heavy structured file tools.
- Giving a frontier model a single bash tool (plus a media viewer for images) cuts Turn-0 system and tool overhead from 12.4k tokens down to 574 tokens without needing dedicated subagent, planning, memory, or background-task tools.
- Evaluating agent harnesses by accuracy alone is misleading because frontier models work around complex harnesses, hiding up to +39% extra token consumption and nearly 2x higher cost per solved task.
- Bash-only efficiency gains scale with model capability: Gemini 4 Carbon achieves 1.4x–3.0x fewer tokens by chaining 2.2–3.7 commands per bash call, whereas Gemini 3.5 Flash steps sequentially (1.3–1.8 commands/call) and sees minimal benefit on coding tasks.
- Upgrading from Gemini 4 Argon to Gemini 4 Carbon on an identical bash-only harness reduces tokens per task by 34%.
- The next evolution after bash-only harnesses is a typed code-execution tool (code mode) combining MCP schemas with host-side security proxies so secrets never enter the sandbox.

## Terms & Concepts

- **Gemini 4 Carbon**: Google DeepMind's frontier model for long-horizon agentic work launched November 10, 2026, featuring strong command-chaining and cost efficiency on coding and automation benchmarks.
- **Gemini Decisions API**: A low-latency (150–250 ms), multimodal Google DeepMind API backed by Gemini Decision 1 that evaluates up to 1,000 bounded choice, routing, or rubric questions in a single forward pass for $0.10 per 1M input tokens.
- **Agent Harness**: The surrounding software scaffolding—tool definitions, system prompts, control loops, memory, and subagent orchestration—that connects an LLM to an execution environment.
- **1-Tool Agent**: A minimal agent architecture that replaces specialized file, search, planning, and subagent tools with a single bash subshell tool (plus a media viewer for non-text binaries like images).
- **Pi Harness**: A lightweight, configurable agent harness used in Schmid's live demo to easily swap models and toggle between default structured tools and bash-only execution.
- **DeepSWE 1.1**: A software engineering evaluation benchmark suite used in the talk to compare multi-tool and bash-only agent trajectories on real repository tasks like aiomonitor.
- **MCP (Model Context Protocol) with Code Mode**: An emerging harness pattern where typed MCP input/output schemas are exposed inside a TypeScript or Python code-execution sandbox so an agent can chain multiple tool calls in one turn while security and credentials remain enforced at a host-side proxy.

## Candidate Topics

- Agent Harness Design
- Token Efficiency in AI Agents
- Bash-Only Coding Agents
- Agentic Post-Training and RL
- Code Mode Execution
- Model Context Protocol (MCP)
