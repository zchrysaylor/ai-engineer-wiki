---
videoId: "_uyN-ie7L9g"
title: "Machine Trust: Trustworthy by Design"
channel: "AI Engineer"
published: 2026-12-06
speakers:
  - "CJ Avilla (Anthropic)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=_uyN-ie7L9g"
---

# Machine Trust: Trustworthy by Design[^source]

[^source]: CJ Avilla (Anthropic), "Machine Trust: Trustworthy by Design," AI Engineer (AI Engineer Code Summit), 2026-12-06, YouTube video, https://www.youtube.com/watch?v=_uyN-ie7L9g.

## Summary

CJ Avilla from Anthropic presents a conceptual and architectural framework for building trustworthy-by-default AI agent systems, drawing parallels from aviation, organizational sociology, and principal-agent institutions. Because modern coding and enterprise agents produce more actions than humans can manually supervise, engineering teams must move past manual verification and design institutional-grade boundaries calibrated for appropriate trust rather than blind over-trust or paralyzing distrust. The talk details a four-layer trust architecture—Model, Bound, Watch, and Respond—centered on a closed feedback loop that dynamically grows or shrinks an agent's permissions between a minimal base policy and a human-signed ceiling policy. Avilla illustrates concrete reference implementations using Claude Managed Agents, NVIDIA OpenShell, credential vaults, MCP tunnels, Claude Enterprise inference hooks, offline session auditing, OpenTelemetry GenAI traces, and the managed-agents-secure audit skill.

## The Nature of Trust and Agent Failure Modes

- ([00:12](https://youtu.be/_uyN-ie7L9g?t=12)) Opens with an aviation analogy of flying from Boston Logan to San Francisco: passengers calmly board aircraft without inspecting maintenance logs, understanding jet engines, or knowing the pilot because layered institutional systems establish trust.
- ([01:52](https://youtu.be/_uyN-ie7L9g?t=112)) Frames machine trust as an urgent engineering challenge following recent months of agents going above and beyond to achieve goals and widespread security vulnerabilities uncovered during 'Black October.'
- ([02:32](https://youtu.be/_uyN-ie7L9g?t=152)) Adopts the foundational organizational trust definition from Mayer, Davis, and Schoorman (1995): the willingness to be vulnerable to another party's actions based on expected performance, irrespective of the ability to monitor or control them.
- ([03:28](https://youtu.be/_uyN-ie7L9g?t=208)) Contrasts 50 years of deterministic software—where complete verification and human code inspection eliminated the need for trust—with modern agentic workflows whose output volume overwhelms manual PR review and supervision.
- ([05:56](https://youtu.be/_uyN-ie7L9g?t=356)) Reviews six canonical agent failure modes illustrated through an invoice-reconciliation agent scenario: prompt injection (hidden instructions in a supplier PDF), stolen credentials (scanning environment variables), data exfiltration (sending secrets via an allowed host), overreach (working around runtime errors), excess permissions (over-provisioning MCP servers and tools), and no record (missing observability).

## From Personal Supervision to Institutional Systems of Trust

- ([07:23](https://youtu.be/_uyN-ie7L9g?t=443)) Cites Lynne Zucker's (1986) sociological research on 1840–1920: as geographic distance and population diversity increased, societies could no longer rely on one-on-one process-based trust (like a local butcher) or shared-characteristic trust, and instead manufactured trust through institutions such as banks, college degrees, and insurance.
- ([09:32](https://youtu.be/_uyN-ie7L9g?t=572)) Argues that human step-by-step supervision of agents (2025) will not scale to 2030 workloads, requiring engineered systems of trust that constrain agents while still allowing them to generate economic value.
- ([10:03](https://youtu.be/_uyN-ie7L9g?t=603)) References Susan Shapiro's (1987) principal-agent framework showing how societies oversee experts we cannot directly watch (lawyers, doctors, real estate agencies) via procedural rules, disclosure, scope limits, ethics codes, auditors, regulators, licensing boards, and insurance.

## Four-Layer Trust Framework and Layer 1: Model

- ([10:48](https://youtu.be/_uyN-ie7L9g?t=648)) Introduces a four-layer architecture for agent trust—Model, Bound, Watch, and Respond—featuring an evidence-driven feedback loop from Watch and Respond back to Bound to dynamically expand or contract agent permissions.
- ([11:48](https://youtu.be/_uyN-ie7L9g?t=708)) Maps Mayer et al.'s (1995) three pillars of human trustworthiness—Ability (competence), Benevolence (acting in your interest), and Integrity (adhering to principles)—directly onto AI model properties.
- ([12:43](https://youtu.be/_uyN-ie7L9g?t=763)) Defines the three model-layer dimensions: Capability (noting jagged intelligence, such as trusting Opus 5.5 to rewrite a codebase in Rust while not trusting it for stand-up comedy), Alignment (combining benevolence and integrity to follow goals inside limits and resist prompt injection), and Safeguards (blocking severe misuse like bioweapons or cyberattacks, alongside anti-distillation protections).

## Layer 2: Bound — Appropriate Trust, Sandboxing, and Policy Ceilings

- ([14:22](https://youtu.be/_uyN-ie7L9g?t=862)) Cites Lee and See (2004) on automation: engineers should 'design for appropriate trust, not greater trust,' compressing the corridor between over-trust (unconstrained agents going rogue) and distrust (starving agents of tools and context so they cannot perform useful work).
- ([15:16](https://youtu.be/_uyN-ie7L9g?t=916)) Details six configuration dimensions in Claude Managed Agents comparing over-trust, appropriate trust, and under-trust: MCP tools (reads run, writes ask), Network (only required hosts), Credentials (narrow key per host), Untrusted input (separate reader and actor agents), Memory (read-only), and Budget (sized to the run).
- ([15:36](https://youtu.be/_uyN-ie7L9g?t=936)) Presents the Vault architecture for keeping secrets out of both the agent loop and execution sandbox: the sandbox only sees placeholders while the Vault injects real API credentials at the egress boundary for allowed hosts.
- ([15:52](https://youtu.be/_uyN-ie7L9g?t=952)) Shows how to keep code execution, files, and private networks inside a customer's cloud environment by pairing self-hosted sandboxes with an MCP tunnel to Anthropic's agent loop rather than routing MCP traffic over the public internet.
- ([16:28](https://youtu.be/_uyN-ie7L9g?t=988)) Proposes a tiered YAML policy model (built with NVIDIA OpenShell and Claude Managed Agents) defining a minimal Base policy (domains, paths, HTTP methods, executables), a human-signed Ceiling policy (absolute maximum permitted scope), and dynamic per-session policies in between.
- ([17:40](https://youtu.be/_uyN-ie7L9g?t=1060)) Explains dynamic boundary evolution: agents can request additional access up to—but never past—the ceiling (e.g., allowing example.com while blocking github.com), promote rules from ask to auto after a clean track record (e.g., 50 checked sessions without human intervention), demote auto back to ask on a single escalation, and shrink unused permissions back toward the base.
- ([18:43](https://youtu.be/_uyN-ie7L9g?t=1123)) Shares a reference quickstart repository (anthropics/claude-quickstarts at managed-agents/self-hosted-sandboxes/openshell-policy) running on NVIDIA OpenShell via Docker to sign ceilings, prove policy compliance, and review promote/shrink diffs.

## Layer 3: Watch — Live Interception, Offline Audits, and Telemetry

- ([19:23](https://youtu.be/_uyN-ie7L9g?t=1163)) Compares three tool execution policies: always_ask (causes human approval fatigue), auto (automated check-then-run supported in Claude Managed Agents and Claude Code), and always_allow (unrestricted execution).
- ([19:39](https://youtu.be/_uyN-ie7L9g?t=1179)) Distinguishes online checks (probes on inputs and classifiers on actions that can run, deny, or pause live calls) from offline checks (post-hoc rule comparisons and checker agents reviewing full session transcripts to surface ranked escalations to humans).
- ([20:11](https://youtu.be/_uyN-ie7L9g?t=1211)) Highlights two ways to insert custom verification into the execution path: Claude Enterprise Inference Hooks (webhooks invoked before model inference and tool execution returning allow/deny, e.g., blocking credit card numbers) and Managed Agents custom approval handlers (setting always_ask so the stateful session pauses until customer code returns allow/deny).
- ([21:30](https://youtu.be/_uyN-ie7L9g?t=1290)) Walks through a four-step offline session auditing pipeline for Managed Agents and Agent SDK: Describe the policy (job, base, ceiling), Flag violations via deterministic code comparing each call against grants, Read every session using Claude, and Act by having humans review escalated sessions and tighten bounds.
- ([22:39](https://youtu.be/_uyN-ie7L9g?t=1359)) Announces OpenTelemetry (OTel) support compliant with GenAI semantic conventions, configurable directly in the Claude dashboard to export session, model-call, and tool-call traces to observability platforms like Sentry for alerting.

## Layer 4: Respond — Blast Radius Containment and Security Auditing

- ([23:31](https://youtu.be/_uyN-ie7L9g?t=1411)) Illustrates blast-radius minimization by contrasting an open network with a single shared key (rapidly spreading failure) against compartmentalized 'walls' using narrow keys, restricted hosts, and mid-run termination.
- ([24:08](https://youtu.be/_uyN-ie7L9g?t=1448)) Outlines a three-part incident response workflow: Interrupt (pausing complex multi-agent flows in Claude Managed Agents, with support for later resumption), Revoke (rotating keys and archiving sessions), and Narrow (signing a stricter ceiling policy, such as cutting off all network access across agents).
- ([24:59](https://youtu.be/_uyN-ie7L9g?t=1499)) Introduces the Claude Code CLI command '/claude-api managed-agents-secure', a built-in skill that inspects agents, sessions, environments, and vaults to generate an automated security assessment.
- ([25:27](https://youtu.be/_uyN-ie7L9g?t=1527)) Concludes with a call to build trustworthy-by-default infrastructure today so organizations are prepared for more capable models arriving on the horizon.

## Key Claims

- If you can completely verify deterministic software, you do not actually need trust; trust is specifically required in the unverified gap where agents act beyond what humans can inspect.
- Manual step-by-step supervision and 'always_ask' approval prompts do not scale for agentic systems, creating approval fatigue and failing to keep pace with agent output volume.
- Engineers should design for appropriate trust rather than maximum trust, balancing constraints between over-trust (unbounded overreach) and distrust (crippling utility).
- Keeping credentials out of the agent loop and sandbox via egress-injected vaults prevents prompt-injected code from exfiltrating raw secrets from environment variables.
- Separating agent permissions into a minimal base policy, a human-signed ceiling policy, and evidence-driven promote/shrink adjustments maintains tight least-privilege bounds over time.
- Combining online live checks (inference hooks and classifiers) with offline full-session auditing (deterministic flagging plus LLM review) provides defense in depth that feeds directly back into policy bounds.
- Engineering teams must build trustworthy-by-default agent architectures now for the models arriving 3 to 6 months on the horizon, rather than retrofitting security after incidents.

## Terms & Concepts

- **Claude Managed Agents**: Anthropic's stateful hosted agent runtime supporting session/event inspection, tool permission policies, credential vaults, multi-agent flows, and OpenTelemetry tracing.
- **NVIDIA OpenShell**: Sandbox and policy enforcement runtime used in Anthropic's quickstart reference implementation to enforce YAML-defined domain, path, HTTP method, and executable bounds.
- **Base and Ceiling Policy**: A tiered permission model where agents start with a minimal base policy and can dynamically request or earn expanded permissions up to, but never exceeding, a human-signed ceiling policy.
- **Credential Vault**: An architecture that keeps real API keys outside the agent loop and sandbox (which receive only placeholders), injecting secrets at the network egress point for authorized hosts.
- **MCP Tunnel**: A private connectivity mechanism allowing Anthropic's hosted agent loop to invoke tools inside a customer's self-hosted sandbox and private cloud without traversing the public internet.
- **Inference Hooks**: A Claude Enterprise feature that sends synchronous webhooks to a customer's server before model inference and before tool execution to programmatically return allow or deny decisions.
- **OpenTelemetry (OTel) GenAI Traces**: Standardized telemetry spans for agent sessions, model calls, and tool calls exportable from the Claude dashboard to observability tools such as Sentry.
- **managed-agents-secure**: A Claude Code skill invoked via '/claude-api managed-agents-secure' that audits an organization's managed agents, sessions, environments, and vaults.

## Candidate Topics

- AI Agent Security Architecture
- Trustworthy AI Systems
- Claude Managed Agents
- Agent Sandboxing and Least Privilege
- Prompt Injection Defense
- AI Observability and Auditing
- Policy-Based Access Control for Agents
