---
videoId: "8y9S9nh60zQ"
title: "AFK Engineering (Part 2): Gemini Managed Agents — Philipp Schmid, Google DeepMind"
channel: "AI Engineer"
published: 2026-12-09
speakers:
  - "Philipp Schmid (Google DeepMind)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=8y9S9nh60zQ"
---

# AFK Engineering (Part 2): Gemini Managed Agents — Philipp Schmid, Google DeepMind[^source]

[^source]: Philipp Schmid (Google DeepMind), "AFK Engineering (Part 2): Gemini Managed Agents — Philipp Schmid, Google DeepMind," AI Engineer (AI Engineer Code Summit), 2026-12-09, YouTube video, https://www.youtube.com/watch?v=8y9S9nh60zQ.

## Summary

Philipp Schmid presents Gemini Managed Agents, Google's managed agent runtime built on top of the Antigravity agent harness. Managed Agents provide developer-controlled, remote serverless sandboxes (Ubuntu VMs with 4 vCPUs and 16GB RAM) capable of running code execution, web search, bash commands, and MCP tools via a unified Gemini API surface.

The workshop demonstrates building an end-to-end GitHub Pull Request reviewing agent. Schmid highlights progressive disclosure of agent knowledge through AGENTS.md files and SKILL.md specs, stateful interaction/environment handles, and a secure Credentials Vault architecture. The Credentials Vault uses an egress proxy to replace dummy environment tokens with real OAuth/bearer tokens at the network boundary, isolating secrets from the execution sandbox to prevent exfiltration via prompt injection.

## Introduction to Gemini Managed Agents

- ([00:13](https://youtu.be/8y9S9nh60zQ?t=13)) Gemini Managed Agents exposes Google's unified internal Antigravity agent harness through the Gemini API, enabling developers to run remote autonomous agents in managed cloud sandboxes.
- ([01:00](https://youtu.be/8y9S9nh60zQ?t=60)) Introduces the workshop objective: building a full-stack GitHub PR review agent that signs in with GitHub OAuth, connects to a GitHub Model Context Protocol (MCP) server, and inspects pull requests.
- ([02:00](https://youtu.be/8y9S9nh60zQ?t=120)) Highlights the security motivation behind managed agent infrastructure: preventing credentials stored inside local or container environments from being exfiltrated via prompt injection.

## Managed Agents Mental Model and Architecture

- ([03:50](https://youtu.be/8y9S9nh60zQ?t=230)) Outlines the 4-step workshop agenda: 1) Requirements & First Agent, 2) Agent Definition & Review Skill, 3) Credentials API & GitHub MCP, 4) Web UI Connection.
- ([05:10](https://youtu.be/8y9S9nh60zQ?t=310)) Presents the Managed Runtime mental model: client applications issue requests to the Gemini API (`gemini-4-carbon`), which orchestrates an isolated Ubuntu remote sandbox (4 vCPUs, 16GB RAM) running the Antigravity harness.
- ([06:00](https://youtu.be/8y9S9nh60zQ?t=360)) Details built-in sandbox capabilities: sandboxed Bash/Python/Node/Git, file read/write/edit, grounded Google Search, and automatic context compaction when conversation history nears token limits.
- ([07:10](https://youtu.be/8y9S9nh60zQ?t=430)) Explains stateful session handles: `Interaction.id` manages conversation state, while `interaction.environment_id` manages sandbox/machine state, allowing environments to be reused across sub-agents or multi-turn calls.

## Hands-On Setup: API Keys and GitHub OAuth Configuration

- ([08:05](https://youtu.be/8y9S9nh60zQ?t=485)) Shares QR code for workshop participants to redeem Gemini 4 Carbon API credits for Google Cloud projects.
- ([09:10](https://youtu.be/8y9S9nh60zQ?t=550)) Walks through obtaining a Gemini API Key from Google AI Studio (`ai.studio` / `ai.dev`).
- ([10:00](https://youtu.be/8y9S9nh60zQ?t=600)) Demonstrates creating a GitHub OAuth App in GitHub Developer Settings (`github.com/settings/developers`) with homepage `http://localhost:3000` and authorization callback URL `http://localhost:3000/api/auth/callback/github`.
- ([11:10](https://youtu.be/8y9S9nh60zQ?t=670)) Uses Antigravity inline prompting to set up local environment variables (`GEMINI_API_KEY`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`) inside `.env`.

## Agent Definitions and Progressive Disclosure of Knowledge

- ([13:40](https://youtu.be/8y9S9nh60zQ?t=820)) Executes the initial Managed Agent script in Antigravity, spawning a remote sandbox loop that reads repository files and runs automated analysis scripts.
- ([17:10](https://youtu.be/8y9S9nh60zQ?t=1030)) Shows how to create saved agent definitions via `ai.agents.create()` using base agents like `antigravity-preview-09-2026` or `gemini-4-carbon`.
- ([17:50](https://youtu.be/8y9S9nh60zQ?t=1070)) Explains the three-layer knowledge architecture for agents: 1) System Instructions (Identity), 2) `AGENTS.md` (Always-loaded core guidelines), 3) `SKILL.md` files mounted dynamically via progressive disclosure.
- ([19:40](https://youtu.be/8y9S9nh60zQ?t=1180)) Inspects the background task output terminal showing step-by-step tool executions, Bash script evaluations, and file inspection calls within the sandbox.

## Security Boundary: Egress Proxy and Credentials Vault

- ([21:50](https://youtu.be/8y9S9nh60zQ?t=1310)) Clarifies sandbox pricing and observability: during preview, sandbox execution is free (ephemeral VM active only during agent loop execution), and step streams can be exported to external tracing frameworks like LangSmith or OpenTelemetry.
- ([24:40](https://youtu.be/8y9S9nh60zQ?t=1480)) Introduces the Egress Proxy and Credentials Vault: credentials never enter the execution sandbox; instead, the agent receives dummy token references.
- ([25:40](https://youtu.be/8y9S9nh60zQ?t=1540)) Explains how the Egress Proxy intercepts outbound traffic: when the agent calls an allowed domain (e.g. `api.github.com`), the proxy replaces the dummy reference with the real bearer token from the secure vault.
- ([26:50](https://youtu.be/8y9S9nh60zQ?t=1610)) Reviews Google AI Studio documentation for Credentials API support: handles Bearer Tokens, OAuth2 refresh tokens, and Environment Variables tied to explicit trusted domain allowlists.
- ([28:10](https://youtu.be/8y9S9nh60zQ?t=1690)) Emphasizes that credentials are write-only objects: once saved, raw values cannot be read back by models, users, or agents, and key rotation does not require redeploying agent sandbox environments.

## End-to-End Application Architecture and Summary

- ([30:40](https://youtu.be/8y9S9nh60zQ?t=1840)) Presents the web architecture sequence diagram: Browser -> Bun Server -> GitHub OAuth PKCE -> Gemini API Credentials Vault -> Egress Proxy -> Remote GitHub MCP Server.
- ([32:00](https://youtu.be/8y9S9nh60zQ?t=1920)) Demonstrates the web UI interface where clicking 'Sign in with GitHub' completes OAuth, stores credentials in the vault, and launches a secure PR review task using GitHub MCP tool calls.
- ([34:10](https://youtu.be/8y9S9nh60zQ?t=2050)) Answers audience questions regarding multi-system token brokers and agent identity, noting that Managed Agents support custom OAuth/Bearer mappings per domain.
- ([38:10](https://youtu.be/8y9S9nh60zQ?t=2290)) Concludes with workshop recap resources available at `ai.google.dev/gemini-api/docs/agents` and the `gemini-managed-agents-workshop` GitHub repository.

## Key Claims

- Raw authentication tokens and API keys should never be placed directly inside agent execution sandboxes due to exfiltration risks via prompt injection.
- Egress proxies combined with write-only credentials vaults allow agents to authenticate with external APIs without ever holding access to actual credentials.
- Decoupling model context state (`Interaction.id`) from machine environment state (`environment_id`) enables efficient multi-agent context sharing and environment reuse.

## Terms & Concepts

- **Gemini Managed Agents**: Google's API service that provides managed, serverless execution environments (sandboxes) for LLM agents running code, search, and MCP tools.
- **Antigravity Harness**: Google's internal agent harness and runtime environment integrated with Gemini API to manage tool execution, bash sandboxes, and file operations.
- **Egress Proxy**: A network security proxy sitting between the agent sandbox and external internet endpoints that dynamically substitutes placeholder token references with real authentication secrets for allowlisted domains.
- **Credentials Vault**: A write-only secure store within the Gemini API that stores OAuth2 tokens, bearer keys, and environment variables without exposing raw values back to the model or agent environment.
- **Progressive Disclosure (Agent Skills)**: An architectural pattern where agent skills and specs (`SKILL.md`) are loaded dynamically into context based on task requirements rather than embedding all documentation into system instructions.

## Candidate Topics

- Gemini Managed Agents
- Google Antigravity
- Agent Security & Egress Proxies
- Model Context Protocol (MCP)
- LLM Sandbox Runtimes
- AI Code Review Agents
