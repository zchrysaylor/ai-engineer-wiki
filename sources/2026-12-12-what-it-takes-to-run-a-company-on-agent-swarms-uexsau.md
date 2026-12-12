---
videoId: "UexsaUJzmjg"
title: "What It Takes to Run a Company on Agent Swarms"
channel: "AI Engineer"
published: 2026-12-12
speakers:
  - "Karan Vaidya (CTO & Co-Founder, Composio)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=UexsaUJzmjg"
---

# What It Takes to Run a Company on Agent Swarms[^source]

[^source]: Karan Vaidya (CTO & Co-Founder, Composio), "What It Takes to Run a Company on Agent Swarms," AI Engineer (AI Engineer Code Summit), 2026-12-12, YouTube video, https://www.youtube.com/watch?v=UexsaUJzmjg.

## Summary

Karan Vaidya, CTO and Co-Founder of Composio, demonstrates how modern tech companies can run core internal operations—including security monitoring, site reliability engineering (SRE), go-to-market (GTM), and administrative operations—using autonomous agent swarms. While coding agents succeed due to structured environments like git histories, automated test suites, and pull request reviews, general business operations are fragmented across dozens of SaaS applications with no built-in verifiability. Composio addresses this challenge by structuring agent swarms around a standardized operational loop: triggering on schedules or webhooks, fanning out one agent per surface area, reading logs and telemetry, judging anomalies, and escalating to human engineers when necessary.

Vaidya also emphasizes the critical defense mechanisms required when executing company-wide agent swarms. Because attackers increasingly leverage AI agents to launch zero-day exploits before patches are published, enterprise swarms must consume untrusted external feeds while guarding against prompt injection. Vaidya presents key architectural guidelines for production swarms: assigning strict single-surface scoping to individual agents, verifying live API connectivity before trusting quiet telemetry, and positioning external security firewalls outside the LLM context to inspect tool calls and enforce granular access control.

## Introduction & The Security Crisis

- ([00:00](https://youtu.be/UexsaUJzmjg)) Karan Vaidya opens his talk on operating a company using agent swarms, sharing operational lessons from running Composio.
- ([00:48](https://youtu.be/UexsaUJzmjg?t=48)) Outlines the modern security environment where hundreds of CVEs emerge daily, requiring automated 3 AM security swarms that audit Composio's infrastructure every 30 minutes.

## Why Business Workflows are Harder than Coding Workflows

- ([02:00](https://youtu.be/UexsaUJzmjg?t=120)) Explains that coding agents thrive because software development features robust verification primitives: unified repositories, git history, automated test suites, pull request reviews, and git revert commands.
- ([02:43](https://youtu.be/UexsaUJzmjg?t=163)) Contrasts coding with general business workflows, where company data is fragmented across 100+ SaaS apps, decisions live in unstructured chat threads, emails lack test harnesses, and permissions are loosely scoped.

## Anatomy of an Enterprise Agent Swarm

- ([03:09](https://youtu.be/UexsaUJzmjg?t=189)) Details Composio's internal swarm setup across four departments: SRE (post-deploy checks, daily engineering summaries), Security (vulnerability monitoring), GTM (marketing content, outreach, usage alerts), and Operations (recruiting, activity summaries, approvals).
- ([03:30](https://youtu.be/UexsaUJzmjg?t=210)) presents the universal swarm loop architecture: Trigger (cron schedule or webhook event) -> Fan Out (1 agent per surface area) -> Read (logs, CVEs, telemetry) -> Judge (exploit or anomaly detection) -> Report (Slack notifications or human paging).
- ([05:40](https://youtu.be/UexsaUJzmjg?t=340)) Highlights cybersecurity metrics showing the time window between patch release and active exploit decreased from 63 days (2018–2020) to negative 7 days in 2025, with 80–90% of state-backed campaigns orchestrated by AI agents requiring only 4–6 human decision points.

## Deep Dive: Security and SRE Swarms

- ([06:40](https://youtu.be/UexsaUJzmjg?t=400)) Breaks down the Security Swarm: every 3 hours a parent swarm analyzes CVE feeds, vendor advisories, GitHub advisories, and breach write-ups, while child swarms hunt 118 known incident types across 6 surface areas every 30 minutes.
- ([08:30](https://youtu.be/UexsaUJzmjg?t=510)) Explains the SRE Swarm: triggered by deployments, 5 specialized agents analyze version error rates, tool-call failures, Sentry exceptions, and support tickets to detect degradation and recommend automated rollbacks in Slack within 14 minutes.
- ([10:40](https://youtu.be/UexsaUJzmjg?t=640)) Stresses the necessity of scoped access controls across the average company's 106 SaaS applications, constraining agents to read-only or non-destructive actions.

## Guarding Swarms: Prompt Injection & Agent Firewalls

- ([12:05](https://youtu.be/UexsaUJzmjg?t=725)) Demonstrates security threats in autonomous swarms: reading untrusted external data (GitHub issues, CVE pages, customer emails) leaves agents vulnerable to context-hijacking prompt injections.
- ([13:10](https://youtu.be/UexsaUJzmjg?t=790)) Introduces the Composio Firewall architecture, which acts as a proxy between agent LLMs and external SaaS tools to inspect responses, enforce scoped credentials, and block unauthorized action calls.
- ([14:20](https://youtu.be/UexsaUJzmjg?t=860)) Summarizes three rules for deploying swarms: (1) Assign one surface area per agent to prevent context dilution; (2) Verify source connectivity before trusting quiet telemetry; (3) Enforce external firewall boundaries outside the agent's prompt window.

## Q&A and Swarm Optimization

- ([15:20](https://youtu.be/UexsaUJzmjg?t=920)) Discusses agent-to-agent communication via parent-child delegation patterns and emerging structured inter-agent protocols.
- ([16:30](https://youtu.be/UexsaUJzmjg?t=990)) Explains cross-surface anomaly detection by combining single-surface agents with multi-surface pattern-matching agents (e.g., matching OAuth failures to usage spikes).
- ([17:30](https://youtu.be/UexsaUJzmjg?t=1050)) Describes human-in-the-loop refinement for GTM swarms, where human review feedback is converted into persistent agent skills and memory guidelines.
- ([18:50](https://youtu.be/UexsaUJzmjg?t=1130)) Analyzes the economics of swarms: LLM token costs represent a minor fraction of human salary overhead, but swarms require periodic pruning to eliminate redundant or duplicate sub-agents.

## Key Claims

- The window between patch availability and active exploitation has shrunk from 63 days (2018–2020) to negative 7 days in 2025, meaning exploits frequently precede official patches.
- Between 80% and 90% of state-backed hacking campaigns against target enterprise networks are run autonomously by AI agents, requiring only 4 to 6 human interventions per campaign.
- Coding agents succeed because software engineering contains deterministic verification mechanisms (tests, git history, CI/CD, code review, revert), whereas general business operations lack verifiability across fragmented SaaS tools.
- Agent swarms must be structured under strict single-surface scoping to avoid context pollution and operational conflicts between sub-agents.
- Security firewalls and access controls must reside outside the LLM execution context to inspect non-deterministic tool calls and prevent prompt injection attacks.

## Terms & Concepts

- **Agent Swarm**: A coordinated collective of specialized AI agents executing automated detection, reasoning, and operational tasks across enterprise workflows.
- **Composio Firewall**: A security proxy layer positioned outside an LLM agent that inspects non-deterministic tool outputs, verifies credentials, and blocks unauthorized tool actions or prompt injection attacks.
- **Surface Area (Agent Scoping)**: A single bounded data source or API domain (such as Cloudflare logs or GitHub audit events) assigned exclusively to one agent to keep context focused and prevent operational conflicts.
- **Prompt Injection**: A vulnerability where malicious instructions hidden in untrusted external text (e.g., CVE advisories or emails) hijack an LLM agent's instruction context.

## Candidate Topics

- AI Agent Architecture
- Agentic Workflows
- LLM Security
- Prompt Injection Defense
- Autonomous SRE Swarms
- Enterprise Automation
- Composio
