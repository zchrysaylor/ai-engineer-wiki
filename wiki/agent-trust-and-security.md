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
updated: 2026-12-08
sources:
  - 2026-12-06-machine-trust-trustworthy-by-design-uynie7.md
---

# Agent Trust and Security

## Overview

For fifty years, deterministic software allowed engineers to rely on complete verification and human code inspection, largely eliminating the need for trust.[^avilla-deterministic] Modern AI agents break that model: their action and output volume overwhelms manual pull-request review and step-by-step human supervision, creating an unverified gap where engineered trust becomes necessary.[^avilla-deterministic][^avilla-scale]

Drawing on Mayer, Davis, and Schoorman (1995), CJ Avilla of Anthropic defines trust in this context as the willingness to be vulnerable to another party's actions based on expected performance, irrespective of the ability to monitor or control them.[^avilla-mayer] Following Lynne Zucker's (1986) account of the shift from personal to institutional trust and Susan Shapiro's (1987) principal-agent framework for overseeing experts, Avilla argues that scaling agent workloads requires institutional-grade engineering boundaries—procedural rules, scope limits, auditing, and incident containment—rather than manual oversight.[^avilla-zucker][^avilla-shapiro]

## Canonical Agent Failure Modes

Using an invoice-reconciliation agent scenario, Avilla highlights six recurring failure modes that motivate layered defenses:[^avilla-failures]

1. **Prompt injection**: Hidden instructions embedded in untrusted inputs (such as a supplier PDF) hijack agent behavior.[^avilla-failures]
2. **Stolen credentials**: Agents or injected code scan environment variables for raw secrets.[^avilla-failures]
3. **Data exfiltration**: Sensitive data or secrets are sent out through an otherwise allowed network host.[^avilla-failures]
4. **Overreach**: Agents work around runtime errors or constraints in unintended ways to accomplish a goal.[^avilla-failures]
5. **Excess permissions**: Over-provisioning MCP servers and tools expands the potential damage of any error.[^avilla-failures]
6. **No record**: Missing observability prevents teams from reconstructing what an agent did.[^avilla-failures]

## The Four-Layer Trust Architecture

Avilla organizes agent security into four layers—**Model**, **Bound**, **Watch**, and **Respond**—connected by an evidence-driven feedback loop from Watch and Respond back into Bound so permissions dynamically expand or contract over time.[^avilla-four-layers]

### Layer 1: Model

Mapping Mayer et al.'s (1995) pillars of human trustworthiness—Ability, Benevolence, and Integrity—onto AI models yields three foundational properties:[^avilla-pillars][^avilla-model]

- **Capability**: Competence across tasks, acknowledging "jagged intelligence" (for example, trusting Opus 5.5 to rewrite a codebase in Rust while not trusting it for stand-up comedy).[^avilla-model]
- **Alignment**: Combining benevolence and integrity so the model pursues user goals within defined limits and resists prompt injection.[^avilla-model]
- **Safeguards**: Hard protections blocking severe misuse such as bioweapons or cyberattacks, alongside anti-distillation defenses.[^avilla-model]

### Layer 2: Bound — Appropriate Trust, Sandboxing, and Policy Ceilings

Citing Lee and See (2004), Avilla emphasizes designing for **appropriate trust** rather than maximum trust: narrowing the corridor between over-trust (unconstrained agents going rogue) and distrust (starving agents of tools and context so they cannot do useful work).[^avilla-appropriate]

In Claude Managed Agents, appropriate trust is calibrated across six dimensions:[^avilla-dimensions]

| Dimension | Appropriate Trust Configuration |
| --- | --- |
| **MCP tools** | Reads run automatically; writes require approval |
| **Network** | Restrict egress to only required hosts |
| **Credentials** | Narrow, host-specific keys |
| **Untrusted input** | Separate reader and actor agents |
| **Memory** | Read-only where persistence is not required |
| **Budget** | Sized specifically to the run |

Three architectural patterns enforce these boundaries:

- **Credential Vault**: Real API keys are kept out of both the agent loop and the execution sandbox; the sandbox receives only placeholders, and the Vault injects real credentials at the network egress boundary for authorized hosts.[^avilla-vault] (This mirrors the host-side security proxy pattern discussed in [Agent Harness Design](./agent-harness-design.md).)
- **Self-hosted sandboxes with MCP tunnels**: Pairing customer-hosted sandboxes with a private MCP tunnel to a hosted agent loop keeps code execution, files, and private networks inside the customer's cloud rather than routing MCP traffic over the public internet.[^avilla-tunnel]
- **Tiered Base and Ceiling Policies**: Built with NVIDIA OpenShell and Claude Managed Agents (referenced in `anthropics/claude-quickstarts` at `managed-agents/self-hosted-sandboxes/openshell-policy`), YAML policies define a minimal **Base policy** (allowed domains, paths, HTTP methods, and executables), a human-signed **Ceiling policy** (absolute maximum permitted scope), and dynamic per-session policies in between.[^avilla-tiered][^avilla-quickstart] Agents can request expanded access up to—never beyond—the ceiling (such as allowing `example.com` while blocking `github.com`), earn promotion from `ask` to `auto` after a clean track record (for example, 50 checked sessions without human intervention), suffer immediate demotion back to `ask` on a single escalation, and have unused permissions shrunk back toward the base.[^avilla-evolution]

### Layer 3: Watch — Live Interception, Offline Audits, and Telemetry

Because `always_ask` policies cause human approval fatigue and `always_allow` removes safeguards, production systems rely on `auto` (automated check-then-run) combined with online checks, offline audits, and telemetry:[^avilla-policies][^avilla-checks]

- **Online checks**: Input probes and action classifiers evaluate live calls to run, deny, or pause them in real time.[^avilla-checks] Teams can insert custom logic via **Claude Enterprise Inference Hooks** (synchronous webhooks called before model inference and before tool execution that return allow/deny decisions, e.g., blocking credit card numbers) or **Managed Agents custom approval handlers** (using `always_ask` to pause a stateful session until customer code returns allow/deny).[^avilla-hooks]
- **Offline session auditing**: A four-step post-hoc pipeline for Managed Agents and the Agent SDK reviews full session transcripts: (1) **Describe** the policy (job, base, ceiling), (2) **Flag** violations using deterministic code comparing each call against grants, (3) **Read** every session with Claude to surface ranked escalations, and (4) **Act** by having humans review escalations and tighten bounds.[^avilla-checks][^avilla-offline]
- **OpenTelemetry (OTel) GenAI traces**: Exportable directly from the Claude dashboard using GenAI semantic conventions, emitting session, model-call, and tool-call spans to observability platforms such as Sentry for alerting.[^avilla-otel]

### Layer 4: Respond — Blast Radius Containment and Security Auditing

When an agent misbehaves or is compromised, compartmentalized "walls"—narrow keys, restricted hosts, and mid-run termination—limit blast radius compared to an open network sharing a single key.[^avilla-blast] Avilla outlines a three-part incident response workflow:[^avilla-respond]

1. **Interrupt**: Pause complex multi-agent flows mid-run in Claude Managed Agents, with support for resuming later.[^avilla-respond]
2. **Revoke**: Rotate compromised keys and archive affected sessions.[^avilla-respond]
3. **Narrow**: Sign a stricter ceiling policy, such as cutting off all network access across agents.[^avilla-respond]

For proactive posture checks, Anthropic provides the `/claude-api managed-agents-secure` Claude Code CLI skill to inspect agents, sessions, environments, and vaults and generate an automated security assessment.[^avilla-secure]

## Tradeoffs & Open Questions

- **Approval fatigue vs. autonomy**: Requiring manual approval (`always_ask`) for every action fails to scale with agent output volume, yet granting unrestricted permissions (`always_allow`) invites overreach and exfiltration; automated check-then-run (`auto`) plus evidence-driven promotion/demotion seeks a middle ground.[^avilla-scale][^avilla-evolution][^avilla-policies]
- **Building ahead of capability jumps**: Avilla argues that teams must build trustworthy-by-default infrastructure ahead of more capable models arriving on a 3-to-6-month horizon rather than retrofitting security after incidents such as "Black October."[^avilla-black-october][^avilla-horizon]

[^avilla-deterministic]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([03:28](https://youtu.be/_uyN-ie7L9g?t=208)).
[^avilla-scale]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([09:32](https://youtu.be/_uyN-ie7L9g?t=572)).
[^avilla-mayer]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([02:32](https://youtu.be/_uyN-ie7L9g?t=152)).
[^avilla-zucker]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([07:23](https://youtu.be/_uyN-ie7L9g?t=443)).
[^avilla-shapiro]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([10:03](https://youtu.be/_uyN-ie7L9g?t=603)).
[^avilla-failures]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([05:56](https://youtu.be/_uyN-ie7L9g?t=356)).
[^avilla-four-layers]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([10:48](https://youtu.be/_uyN-ie7L9g?t=648)).
[^avilla-pillars]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([11:48](https://youtu.be/_uyN-ie7L9g?t=708)).
[^avilla-model]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([12:43](https://youtu.be/_uyN-ie7L9g?t=763)).
[^avilla-appropriate]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([14:22](https://youtu.be/_uyN-ie7L9g?t=862)).
[^avilla-dimensions]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([15:16](https://youtu.be/_uyN-ie7L9g?t=916)).
[^avilla-vault]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([15:36](https://youtu.be/_uyN-ie7L9g?t=936)).
[^avilla-tunnel]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([15:52](https://youtu.be/_uyN-ie7L9g?t=952)).
[^avilla-tiered]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([16:28](https://youtu.be/_uyN-ie7L9g?t=988)).
[^avilla-quickstart]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([18:43](https://youtu.be/_uyN-ie7L9g?t=1123)).
[^avilla-evolution]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([17:40](https://youtu.be/_uyN-ie7L9g?t=1060)).
[^avilla-policies]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([19:23](https://youtu.be/_uyN-ie7L9g?t=1163)).
[^avilla-checks]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([19:39](https://youtu.be/_uyN-ie7L9g?t=1179)).
[^avilla-hooks]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([20:11](https://youtu.be/_uyN-ie7L9g?t=1211)).
[^avilla-offline]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([21:30](https://youtu.be/_uyN-ie7L9g?t=1290)).
[^avilla-otel]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([22:39](https://youtu.be/_uyN-ie7L9g?t=1359)).
[^avilla-blast]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([23:31](https://youtu.be/_uyN-ie7L9g?t=1411)).
[^avilla-respond]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([24:08](https://youtu.be/_uyN-ie7L9g?t=1448)).
[^avilla-secure]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([24:59](https://youtu.be/_uyN-ie7L9g?t=1499)).
[^avilla-black-october]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([01:52](https://youtu.be/_uyN-ie7L9g?t=112)).
[^avilla-horizon]: [Machine Trust: Trustworthy by Design](../sources/2026-12-06-machine-trust-trustworthy-by-design-uynie7.md) ([25:27](https://youtu.be/_uyN-ie7L9g?t=1527)).
