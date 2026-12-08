---
videoId: "8ySD9XA19_Y"
title: "Build Your Own Agent Harness with eve and Vercel"
channel: "AI Engineer"
published: 2026-12-08
speakers:
  - "Owen Kephart (Vercel)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=8ySD9XA19_Y"
---

# Build Your Own Agent Harness with eve and Vercel[^source]

[^source]: Owen Kephart (Vercel), "Build Your Own Agent Harness with eve and Vercel," AI Engineer (AI Engineer Code Summit), 2026-12-08, YouTube video, https://www.youtube.com/watch?v=8ySD9XA19_Y.

## Summary

In this presentation and live workshop from the AI Engineer Code Summit, Owen Kephart from Vercel introduces eve, an open-source agent harness framework designed for building, testing, and deploying custom AI agents. Owen details how Vercel built eve to move beyond simple terminal-based scripts into robust enterprise agent systems integrated into communication channels like Slack and Microsoft Teams. He outlines key architectural challenges when scaling agents across organizations, focusing on channel presentation layers, fine-grained identity, durable state persistence, and security isolation.

Owen emphasizes the critical security distinction between an agent's harness (the host process holding secrets and logic) and compute execution (sandboxed environments running untrusted generated code). He demonstrates how eve leverages Vercel's infrastructure—including the AI SDK, Workflow SDK, and Vercel Sandbox—to achieve serverless state suspension during long-running tasks or human approval steps. The session concludes with a hands-on live coding demo where Owen initializes an eve agent using its self-modifying CLI, deploys it to Slack, builds custom tools, and enforces human-in-the-loop approval workflows.

## Introduction & Background on eve

- ([00:13](https://youtu.be/8ySD9XA19_Y?t=13)) Owen Kephart introduces himself as an engineer at Vercel working on eve, a framework for building and customizing AI agents.
- ([00:40](https://youtu.be/8ySD9XA19_Y?t=40)) The presentation agenda covers the background of eve, architectural challenges in agent harnesses, and a practical guide to building custom agents.
- ([01:10](https://youtu.be/8ySD9XA19_Y?t=70)) Project timeline for eve: launched public beta in June 2026, shipped 230+ releases, released 1.0 Release Candidate on October 30, and scheduled full 1.0 release for November 2026.

## Internal Adoption at Vercel & Agent Use Cases

- ([02:20](https://youtu.be/8ySD9XA19_Y?t=140)) Vercel uses eve as its central internal company agent (or 'company brain') via Slack for writing code, data analysis, company policy search, customer research, slide creation, and incident response.
- ([03:30](https://youtu.be/8ySD9XA19_Y?t=210)) Primary pattern categories built with eve: Company agents (Slack bots), Software factories (converting issues into pull requests), In-app agents (web/voice), Agents as a Service (SMS/iMessage), and Personal agents.
- ([04:46](https://youtu.be/8ySD9XA19_Y?t=286)) At a foundational level, an AI agent is simply a while-loop querying an LLM, streaming back responses, and calling tools until the task completes.

## Anatomy of an eve Agent Directory

- ([05:40](https://youtu.be/8ySD9XA19_Y?t=340)) In eve, an agent is represented cleanly as a directory containing `agent.ts` (configuration and model setup), `instructions.md`, tools subdirectories, and skill modules (`SKILL.md`).
- ([06:00](https://youtu.be/8ySD9XA19_Y?t=360)) Tools are modular TypeScript files exporting `defineTool` with a description, Zod input schema, and an `execute` function. The filename defines the tool's name.

## Architectural Challenges: Channels, Identity, and Compute

- ([07:10](https://youtu.be/8ySD9XA19_Y?t=430)) Exposing local agents to an enterprise requires managing webhooks, auth flows, and complex presentation frameworks like Slack Block Kit or Teams Adaptive Cards.
- ([08:03](https://youtu.be/8ySD9XA19_Y?t=483)) eve introduces 'Channels' (`agent/channels/slack.ts`) to handle transport scaffolding, ambient listening rules, and interactive UI components out of the box.
- ([10:10](https://youtu.be/8ySD9XA19_Y?t=610)) Shared service accounts pose security risks: broad permissions expose sensitive systems, while narrow permissions render the agent useless for complex tasks.
- ([12:10](https://youtu.be/8ySD9XA19_Y?t=730)) eve integrates first-class identity (`Vercel Connect`), binding agent permissions directly to the invoking user's credentials (e.g., user-specific Notion OAuth tokens) rather than a global account.
- ([13:20](https://youtu.be/8ySD9XA19_Y?t=800)) Running agents on always-on VMs leads to resource waste during idle periods; serverless workflows allow compute to pause and resume efficiently.

## Harness Isolation, Durable Workflows, and Evals

- ([15:30](https://youtu.be/8ySD9XA19_Y?t=930)) eve leverages Vercel Workflow SDK to suspend execution while awaiting human approvals (e.g., expense approval cards in Slack), freeing serverless compute resources until an event resumes the log.
- ([17:30](https://youtu.be/8ySD9XA19_Y?t=1050)) Insecure architecture risk: Placing the agent loop, tools, code execution, and API credentials in a single sandbox allows model-generated scripts to read environment secrets.
- ([19:00](https://youtu.be/8ySD9XA19_Y?t=1140)) eve architecture pattern: Decouple the host process (agent loop, harness logic, credentials) from the isolated Vercel Sandbox (running untrusted shell commands and scripts without access to secrets).
- ([20:10](https://youtu.be/8ySD9XA19_Y?t=1210)) eve provides an evaluation suite (`eve eval`) featuring assertions and LLM-as-a-judge patterns to detect prompt regressions or context bloat when adding new tools and skills.
- ([22:40](https://youtu.be/8ySD9XA19_Y?t=1360)) Summary of responsibilities: eve manages Channels, Identity, Multiplayer sessions, Durable sessions, Approvals, Sandboxing, and Evals, built on Vercel AI SDK, AI Gateway, Connect, and Workflow SDK.

## Live Demo: Project Initialization and Slack Deployment

- ([26:58](https://youtu.be/8ySD9XA19_Y?t=1618)) Owen initializes a new eve agent locally using `npx eve@latest init aie-owen`.
- ([27:30](https://youtu.be/8ySD9XA19_Y?t=1650)) Demonstrates `eve dev` TUI, using natural language to instruct the agent to self-modify its own codebase and generate a Celsius-to-Fahrenheit conversion tool.
- ([28:10](https://youtu.be/8ySD9XA19_Y?t=1690)) Configures the model provider dynamically using `/model` to select `claude-opus-5.5` via Vercel AI Gateway.
- ([28:50](https://youtu.be/8ySD9XA19_Y?t=1730)) Connects Slack via `/add channel/slack`, authorises Vercel Connect permissions, and deploys the agent to production with `/deploy`.
- ([31:15](https://youtu.be/8ySD9XA19_Y?t=1875)) Verifies the live Slack integration in the `#all-vercel-aie-demos` channel by triggering the agent with `@aie-owen`.

## Self-Modification & Human-in-the-Loop Approval Demo

- ([32:20](https://youtu.be/8ySD9XA19_Y?t=1940)) Prompts the local eve agent to add a Slack flag emoji quiz game with scoring tracking.
- ([38:15](https://youtu.be/8ySD9XA19_Y?t=2295)) Adds a human-in-the-loop approval rule to the temperature tool, forcing the agent framework to request explicit human sign-off before execution.
- ([40:30](https://youtu.be/8ySD9XA19_Y?t=2430)) Deploys the updated agent to Slack and demonstrates the interactive Slack approval card rendering 'Approve' and 'Deny' buttons before performing calculations.

## Q&A and Architecture Deep Dive

- ([44:15](https://youtu.be/8ySD9XA19_Y?t=2655)) Discusses proxy API patterns for sandboxes needing external access (e.g., GitHub), where credentials are injected at the host process proxy level rather than inside the sandbox environment.
- ([55:10](https://youtu.be/8ySD9XA19_Y?t=3310)) Explains session persistence: Event logs and session states are durably stored via Vercel Workflow SDK (or Postgres backends) rather than relying on raw Slack channel histories.
- ([57:00](https://youtu.be/8ySD9XA19_Y?t=3420)) Addresses data privacy: Tracing and session logs are encrypted at rest, and individual workflow execution records can be deleted via Vercel management APIs or dashboard controls.

## Key Claims

- Placing production credentials inside the same sandbox that executes model-generated bash or Python code creates a severe security flaw.
- Decoupling the host process (agent loop, credentials) from untrusted compute sandboxes (code execution) is essential for enterprise agent safety.
- Serverless workflow execution with suspended compute is significantly more cost-effective and scalable for enterprise chat agents than always-on VMs.
- Scoping agent tool permissions directly to the invoking user's credentials prevents privilege escalation in multi-user channels.

## Terms & Concepts

- **eve**: An open-source agent harness framework created by Vercel for building, testing, and deploying custom AI agents.
- **Vercel Sandbox**: An isolated runtime environment for executing untrusted shell commands and scripts without exposing sensitive host secrets.
- **Vercel Connect**: A credential and authentication layer that binds per-user OAuth credentials to agent interactions.
- **Workflow SDK**: Vercel's durable execution framework that records step-by-step event logs, enabling serverless agent state suspension and resumption.
- **Block Kit**: Slack's UI framework used by eve to render interactive cards, buttons, and forms within chat threads.

## Candidate Topics

- AI Agent Frameworks
- Agent Architecture
- Serverless AI Compute
- Sandboxing and Execution Safety
- Human-in-the-Loop ML Systems
- eve Framework
- Vercel AI SDK
