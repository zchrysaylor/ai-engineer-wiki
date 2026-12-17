---
title: Agent Trust and Security
summary: Conceptual foundations and a four-layer engineering architecture (Model, Bound, Watch, Respond) for building trustworthy-by-default AI agent systems.
tags:
  - agent-security
  - machine-trust
  - sandboxing
  - least-privilege
  - observability
  - mcp
updated: 2026-12-16
sources:
  - 2026-12-06-machine-trust-trustworthy-by-design-uynie7.md
  - 2026-12-08-the-rise-of-the-agent-workforce-rethinking-agent-infrast-1kedac.md
  - 2026-12-08-build-your-own-agent-harness-with-eve-and-vercel-8ysd9x.md
  - 2026-12-09-afk-engineering-part-2-gemini-managed-agents-philipp-sch-8y9s9n.md
  - 2026-12-10-building-a-safe-software-factory-c3zw3i.md
  - 2026-12-12-what-it-takes-to-run-a-company-on-agent-swarms-uexsau.md
  - 2026-12-13-agentic-code-review-with-omnigent-tqwejh.md
  - 2026-12-14-do-it-all-with-devin-charlie-meyer-giovanni-d-antonio-co-g5hszd.md
  - 2026-12-15-our-agents-shipped-6-000-prs-now-they-build-features-ale-bqp756.md
  - 2026-12-16-hands-on-gitar-an-ai-code-verification-agent-for-your-ci-d9exwn.md
---

# Agent Trust and Security

## Overview

For fifty years, deterministic software allowed engineers to rely on complete verification and human code inspection, largely eliminating the need for trust.[^1] Modern AI agents break that model: their action and output volume overwhelms manual pull-request review and step-by-step human supervision, creating an unverified gap where engineered trust becomes necessary.[^1]

Drawing on Mayer, Davis, and Schoorman (1995), CJ Avilla of Anthropic defines trust in this context as the willingness to be vulnerable to another party's actions based on expected performance, irrespective of the ability to monitor or control them.[^1] Following Lynne Zucker's (1986) account of the shift from personal to institutional trust and Susan Shapiro's (1987) principal-agent framework for overseeing experts, Avilla argues that scaling agent workloads requires institutional-grade engineering boundaries—procedural rules, scope limits, auditing, and incident containment—rather than manual oversight.[^1]

## Canonical Agent Failure Modes

Using an invoice-reconciliation agent scenario, Avilla highlights six recurring failure modes that motivate layered defenses:[^1]

1. **Prompt injection**: Hidden instructions embedded in untrusted inputs (such as a supplier PDF) hijack agent behavior.[^1]
2. **Stolen credentials**: Agents or injected code scan environment variables for raw secrets.[^1]
3. **Data exfiltration**: Sensitive data or secrets are sent out through an otherwise allowed network host.[^1]
4. **Overreach**: Agents work around runtime errors or constraints in unintended ways to accomplish a goal.[^1]
5. **Excess permissions**: Over-provisioning MCP servers and tools expands the potential damage of any error.[^1]
6. **No record**: Missing observability prevents teams from reconstructing what an agent did.[^1]

## The Four-Layer Trust Architecture

Avilla organizes agent security into four layers—**Model**, **Bound**, **Watch**, and **Respond**—connected by an evidence-driven feedback loop from Watch and Respond back into Bound so permissions dynamically expand or contract over time.[^1]

### Layer 1: Model

Mapping Mayer et al.'s (1995) pillars of human trustworthiness—Ability, Benevolence, and Integrity—onto AI models yields three foundational properties:[^1]

- **Capability**: Competence across tasks, acknowledging "jagged intelligence" (for example, trusting Opus 5.5 to rewrite a codebase in Rust while not trusting it for stand-up comedy).[^1]
- **Alignment**: Combining benevolence and integrity so the model pursues user goals within defined limits and resists prompt injection.[^1]
- **Safeguards**: Hard protections blocking severe misuse such as bioweapons or cyberattacks, alongside anti-distillation defenses.[^1]
- **Cyber defense training and data provenance**: In coding model development, Cognition (2026-12-14) incorporates cyber defense training into SWE-2 Flash to strengthen vulnerability identification and secure code generation, and emphasizes fully US-based training data lineage to provide regulatory transparency and provenance for enterprise deployments (see [Coding Model Training](./coding-model-training.md)).[^8]

### Layer 2: Bound — Appropriate Trust, Sandboxing, and Policy Ceilings

Citing Lee and See (2004), Avilla emphasizes designing for **appropriate trust** rather than maximum trust: narrowing the corridor between over-trust (unconstrained agents going rogue) and distrust (starving agents of tools and context so they cannot do useful work).[^1]

In Claude Managed Agents, appropriate trust is calibrated across six dimensions:[^1]

| Dimension | Appropriate Trust Configuration |
| --- | --- |
| **MCP tools** | Reads run automatically; writes require approval |
| **Network** | Restrict egress to only required hosts |
| **Credentials** | Narrow, host-specific keys |
| **Untrusted input** | Separate reader and actor agents |
| **Memory** | Read-only where persistence is not required |
| **Budget** | Sized specifically to the run |

Four architectural patterns enforce these boundaries:

- **Credential Vault and host/sandbox decoupling**: Real API keys are kept out of both the agent loop and the execution sandbox; in Claude Managed Agents, the sandbox receives only placeholders and the Vault injects real credentials at the network egress boundary for authorized hosts.[^1] Owen Kephart of Vercel (2026-12-08) emphasizes the same isolation boundary in `eve`: placing the agent loop, tools, code execution, and API credentials inside a single sandbox creates a severe flaw because model-generated bash or Python scripts can read environment secrets.[^3] Instead, `eve` decouples the host process (agent loop, harness logic, and credentials) from an isolated `Vercel Sandbox` for untrusted code execution and injects external API credentials (such as GitHub tokens) at a host-process proxy.[^3] Philipp Schmid of Google DeepMind (2026-12-09) implements this boundary in **Gemini Managed Agents** via a write-only **Credentials Vault** paired with an **Egress Proxy**: to prevent prompt injection from exfiltrating local or container secrets, raw credentials never enter the execution sandbox and the agent receives only dummy token references.[^4] When the agent calls an explicitly allowlisted domain (such as `api.github.com`), the egress proxy substitutes the real Bearer token, OAuth2 refresh token, or environment variable (supporting custom per-domain OAuth/Bearer mappings); because saved credentials are write-only and cannot be read back by models, users, or agents, key rotation requires no sandbox redeployment.[^4] Schmid demonstrates this in an end-to-end GitHub pull request review flow (`Browser → Bun Server → GitHub OAuth PKCE → Gemini API Credentials Vault → Egress Proxy → Remote GitHub MCP Server`).[^4] (See also host-side security proxies in [Agent Harness Design](./agent-harness-design.md).)
- **External agent firewalls and SaaS access scoping**: Extending out-of-context enforcement to enterprise SaaS operations, Karan Vaidya of Composio (2026-12-12) notes that autonomous swarms ingesting untrusted external data—such as GitHub issues, CVE advisories, and customer emails—are exposed to context-hijacking prompt injections.[^6] Across the average company's 106 SaaS applications, Composio constrains operational agents to read-only or non-destructive permissions and places the **Composio Firewall** outside the LLM execution context as a proxy between agents and external tools to inspect non-deterministic tool responses, enforce scoped credentials, and block unauthorized action calls (see [Enterprise Agent Swarms](./enterprise-agent-swarms.md)).[^6]
- **Per-user identity binding**: In multi-user enterprise channels, shared service accounts force a tradeoff where broad permissions expose sensitive systems while narrow permissions render the agent ineffective.[^3] Scoping agent tool permissions directly to the invoking user's OAuth credentials (such as user-specific Notion tokens via `Vercel Connect`) prevents privilege escalation across users.[^3]
- **Self-hosted sandboxes with MCP tunnels**: Pairing customer-hosted sandboxes with a private MCP tunnel to a hosted agent loop keeps code execution, files, and private networks inside the customer's cloud rather than routing MCP traffic over the public internet.[^1]
- **Tiered Base and Ceiling Policies**: Built with NVIDIA OpenShell and Claude Managed Agents (referenced in `anthropics/claude-quickstarts` at `managed-agents/self-hosted-sandboxes/openshell-policy`), YAML policies define a minimal **Base policy** (allowed domains, paths, HTTP methods, and executables), a human-signed **Ceiling policy** (absolute maximum permitted scope), and dynamic per-session policies in between.[^1] Agents can request expanded access up to—never beyond—the ceiling (such as allowing `example.com` while blocking `github.com`), earn promotion from `ask` to `auto` after a clean track record (for example, 50 checked sessions without human intervention), suffer immediate demotion back to `ask` on a single escalation, and have unused permissions shrunk back toward the base.[^1]
- **Declarative CEL policy enforcement and OS-level sandboxing**: In Databricks' Omnigent meta-harness (2026-12-13), Elise Gonzales and Bradford Chang pair OS-level sandboxing with **Common Expression Language (CEL)**—a fast, non-Turing-complete expression language—to dynamically evaluate and block unsafe tool calls across wrapped coding harnesses.[^7] For example, applying a `no_search` CEL policy restricts an automated PR repair agent from executing unauthorized repository-wide searches, arbitrary tool calls, or unauthorized network access to prevent overreach and credential leakage.[^7]
- **Role-isolated execution sandboxes**: In PostHog Self-Driving (2026-12-15), Alex Lebedev isolates implementation, review, and validation models in separate sandboxes to prevent self-reinforcing agent loops and hallucinations across autonomous code-generation pipelines.[^9]

### Layer 3: Watch — Live Interception, Offline Audits, and Telemetry

Because `always_ask` policies cause human approval fatigue and `always_allow` removes safeguards, production systems rely on `auto` (automated check-then-run) combined with online checks, offline audits, and telemetry:[^1]

- **Online checks**: Input probes and action classifiers evaluate live calls to run, deny, or pause them in real time.[^1] Teams can insert custom logic via **Claude Enterprise Inference Hooks** (synchronous webhooks called before model inference and before tool execution that return allow/deny decisions, e.g., blocking credit card numbers) or **Managed Agents custom approval handlers** (using `always_ask` to pause a stateful session until customer code returns allow/deny).[^1] In enterprise chat harnesses like Vercel's `eve`, tool-level human-in-the-loop approval rules render interactive Slack Block Kit Approve/Deny cards and suspend serverless execution via Vercel Workflow SDK until a human sign-off event resumes the workflow.[^3]
- **Offline session auditing**: A four-step post-hoc pipeline for Managed Agents and the Agent SDK reviews full session transcripts: (1) **Describe** the policy (job, base, ceiling), (2) **Flag** violations using deterministic code comparing each call against grants, (3) **Read** every session with Claude to surface ranked escalations, and (4) **Act** by having humans review escalations and tighten bounds.[^1]
- **Telemetry and data privacy**: Claude dashboards export **OpenTelemetry (OTel) GenAI traces** using GenAI semantic conventions, emitting session, model-call, and tool-call spans to observability platforms such as Sentry for alerting.[^1] Similarly, Gemini Managed Agents exports step streams to external tracing frameworks such as OpenTelemetry and LangSmith.[^4] For privacy governance in `eve`, tracing and durable session logs are encrypted at rest, and individual workflow execution records can be deleted via Vercel management APIs or dashboard controls.[^3]

### Layer 4: Respond — Blast Radius Containment and Security Auditing

When an agent misbehaves or is compromised, compartmentalized "walls"—narrow keys, restricted hosts, and mid-run termination—limit blast radius compared to an open network sharing a single key.[^1] Avilla outlines a three-part incident response workflow:[^1]

1. **Interrupt**: Pause complex multi-agent flows mid-run in Claude Managed Agents, with support for resuming later.[^1]
2. **Revoke**: Rotate compromised keys and archive affected sessions.[^1]
3. **Narrow**: Sign a stricter ceiling policy, such as cutting off all network access across agents.[^1]

For proactive posture checks, Anthropic provides the `/claude-api managed-agents-secure` Claude Code CLI skill to inspect agents, sessions, environments, and vaults and generate an automated security assessment.[^1] Similarly, Charlie Meyer of Cognition (2026-12-14) describes red-teaming coding agents against unauthenticated access, privilege escalation, cross-tenant data leaks, and third-party SBoM vulnerabilities, alongside using Devin for automated vulnerability triage—such as verifying exposure to a Node.js Brotli RCE advisory, bumping dependencies, opening fix PRs, and running tests directly from Slack.[^8]

Beyond containing misbehaving agents, Ankit Mathur of Databricks describes applying isolated, branchable execution environments to **agentic security incident response** (see [Branchable Agent Infrastructure](./branchable-agent-infrastructure.md)).[^2] When anomalous network egress is detected, an agent forks its conversation, memory, and sandbox state into parallel branches—each with a dedicated workspace copy and controlled network egress—to investigate competing hypotheses such as recent deployment changes versus compromised IAM credentials without risking production.[^2] Karan Vaidya of Composio (2026-12-12) highlights the urgency of automated defense: the window between patch availability and active exploitation shrank from 63 days (2018–2020) to negative 7 days in 2025, with 80–90% of state-backed hacking campaigns orchestrated autonomously by AI agents requiring only 4 to 6 human interventions, motivating Composio's continuous Security Swarm (a parent swarm analyzing CVE and vendor advisories every 3 hours and child swarms hunting 118 known incident types across 6 surface areas every 30 minutes).[^6] Similarly, Alex Lebedev of PostHog (2026-12-15) demonstrates a scheduled security **Scout** that detects secret key leakage inside CI log responses and autonomously raises a pull request to redact sensitive environment variables.[^9] At the pull-request verification stage, Taylor Luttrell-Williams of Sonar (2026-12-16) introduces **Agentic Security** within Gitar—built in partnership with OpenAI Daybreak—to detect vulnerabilities specific to AI-generated pull requests, including prompt injections, Log4Shell, and subtle authentication bypasses (see [Software Factories](./software-factories.md)).[^10]

## Tradeoffs & Open Questions

- **Approval fatigue vs. autonomy**: Requiring manual approval (`always_ask`) for every action fails to scale with agent output volume, yet granting unrestricted permissions (`always_allow`) invites overreach and exfiltration.[^1] Avilla (2026-12-06) addresses this tension through automated check-then-run (`auto`), tiered policy ceilings, and evidence-driven promotion/demotion[^1]; Mathur (2026-12-08) emphasizes removing human approval bottlenecks and stale PR checks altogether by running agents inside copy-on-write branchable sandboxes and validating changes via post-merge reality simulation[^2]; Kephart (2026-12-08) applies targeted tool-level human-in-the-loop approvals via interactive chat cards backed by durable serverless suspension so waiting for human sign-off frees compute rather than idling always-on VMs[^3]; Andrew Finch of Sonar (2026-12-10) gates pull-request merges on structured evidence (findings, quality gates, vulnerabilities, and blast-radius risk bands) so verified low-risk changes can auto-approve and auto-merge while humans audit high-risk code in a "dim, not dark" factory (see [Software Factories](./software-factories.md))[^5]; and Lebedev (2026-12-15) frames operational trust around upstream noise suppression—*"trust is earned by what you don't send"*—using strict ROI pre-filtering and Neural Inbox Ranking so teams do not disable autonomous agents over spam or trivial pull requests.[^9]
- **Building ahead of capability jumps**: Avilla argues that teams must build trustworthy-by-default infrastructure ahead of more capable models arriving on a 3-to-6-month horizon rather than retrofitting security after incidents such as "Black October."[^1]

[^1]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) — CJ Avilla (Anthropic), 2026-12-06 ([YouTube](https://youtu.be/_uyN-ie7L9g)).
[^2]: [The Rise of the Agent Workforce: Rethinking Agent Infrastructure](../sources/2026-12-08-the-rise-of-the-agent-workforce-rethinking-agent-infrast-1kedac.md) — Ankit Mathur (Member of Technical Staff, Databricks), 2026-12-08 ([YouTube](https://youtu.be/1KedACPCONk)).
[^3]: [Build Your Own Agent Harness with eve and Vercel](../sources/2026-12-08-build-your-own-agent-harness-with-eve-and-vercel-8ysd9x.md) — Owen Kephart (Vercel), 2026-12-08 ([YouTube](https://youtu.be/8ySD9XA19_Y)).
[^4]: [AFK Engineering (Part 2): Gemini Managed Agents — Philipp Schmid, Google DeepMind](../sources/2026-12-09-afk-engineering-part-2-gemini-managed-agents-philipp-sch-8y9s9n.md) — Philipp Schmid (Google DeepMind), 2026-12-09 ([YouTube](https://youtu.be/8y9S9nh60zQ)).
[^5]: [Building a Safe Software Factory](../sources/2026-12-10-building-a-safe-software-factory-c3zw3i.md) — Andrew Finch (Staff Software Engineer - Sonar), 2026-12-10 ([YouTube](https://youtu.be/c3Zw3I_aowU)).
[^6]: [What It Takes to Run a Company on Agent Swarms](../sources/2026-12-12-what-it-takes-to-run-a-company-on-agent-swarms-uexsau.md) — Karan Vaidya (CTO & Co-Founder, Composio), 2026-12-12 ([YouTube](https://youtu.be/UexsaUJzmjg)).
[^7]: [Agentic Code Review with Omnigent](../sources/2026-12-13-agentic-code-review-with-omnigent-tqwejh.md) — Elise Gonzales (Product Manager, Databricks) & Bradford Chang (Solutions Architect, Databricks), 2026-12-13 ([YouTube](https://youtu.be/TqWEJhxcWzk)).
[^8]: [Do it All with Devin — Charlie Meyer & Giovanni D'Antonio, Cognition](../sources/2026-12-14-do-it-all-with-devin-charlie-meyer-giovanni-d-antonio-co-g5hszd.md) — Charlie Meyer (Security Product @ Cognition) & Giovanni D'Antonio (Research @ Cognition), 2026-12-14 ([YouTube](https://youtu.be/G5HSZdJKzCQ)).
[^9]: [Our Agents Shipped 6,000 PRs. Now They Build Features — Alex Lebedev, PostHog](../sources/2026-12-15-our-agents-shipped-6-000-prs-now-they-build-features-ale-bqp756.md) — Alex Lebedev (PostHog), 2026-12-15 ([YouTube](https://youtu.be/bQp756z71R0)).
[^10]: [Hands-on Gitar: An AI Code Verification Agent for Your CI](../sources/2026-12-16-hands-on-gitar-an-ai-code-verification-agent-for-your-ci-d9exwn.md) — Taylor Luttrell-Williams (Sonar), 2026-12-16 ([YouTube](https://youtu.be/d9EXwn1Eshs)).
