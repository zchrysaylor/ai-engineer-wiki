---
videoId: "c3Zw3I_aowU"
title: "Building a Safe Software Factory"
channel: "AI Engineer"
published: 2026-12-10
speakers:
  - "Andrew Finch (Staff Software Engineer - Sonar)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=c3Zw3I_aowU"
---

# Building a Safe Software Factory[^source]

[^source]: Andrew Finch (Staff Software Engineer - Sonar), "Building a Safe Software Factory," AI Engineer (AI Engineer Code Summit), 2026-12-10, YouTube video, https://www.youtube.com/watch?v=c3Zw3I_aowU.

## Summary

Andrew Finch, Staff Software Engineer at Sonar, presents a defense-in-depth architectural framework for building a 'Safe Software Factory' in the era of AI-assisted development. As AI coding agents automate code generation and shift bottlenecks across the Software Development Lifecycle (SDLC), ensuring code quality, security, and developer confidence becomes the primary challenge. Finch notes that 'code is abundant, confidence is not,' advocating for multi-layered verification loops to ensure code reliability from planning through deployment.

Finch details four critical feedback loops: PR Checks (Loop 1), Post-Deploy Verification (Loop 2), Scheduled Maintenance (Loop 3), and Knowledge Accumulation (Loop 4). Together, these loops expand pull request review beyond simple diffs, monitor production behavior in real time, remediate legacy code drift, and feed architectural context back into AI agents. He concludes that software factories should operate 'dim, not dark,' keeping human engineers in the loop for high-risk code auditing, architectural oversight, and supplying product intent.

## Introduction and Background

- ([00:13](https://youtu.be/c3Zw3I_aowU?t=13)) Andrew Finch introduces himself as a Staff Software Engineer at Sonar, working on Gitar (Sonar's AI code review tool), with prior engineering experience at Uber and health-tech startup Forward.

## The Software Factory and Shifting Bottlenecks

- ([00:52](https://youtu.be/c3Zw3I_aowU?t=52)) Explains the industry shift toward the 'Software Factory' model, detailing the traditional SDLC loop: Inputs (specs, tickets) -> Plan -> Build (code writing) -> Review & Merge -> Deploy -> User Feedback & Monitoring.
- ([02:22](https://youtu.be/c3Zw3I_aowU?t=142)) Observes that automation follows bottlenecks: AI coding agents have automated the 'Build' phase, shifting the primary development bottleneck to the 'Review & Merge' step and downstream verification.
- ([03:22](https://youtu.be/c3Zw3I_aowU?t=202)) Frames the core talk question: How to make the software factory safe by introducing enough verification layers to build trust in AI-generated code. Quotes Sonar CEO Tariq Shaukat: 'Code is abundant, confidence is not.'

## Four Verification Loops for Defense in Depth

- ([04:10](https://youtu.be/c3Zw3I_aowU?t=250)) Introduces a defense-in-depth approach composed of four interconnected feedback loops across the development lifecycle.
- ([04:50](https://youtu.be/c3Zw3I_aowU?t=290)) Loop 1 (PR Checks): Expands pull request review past the diff to include AI code review, static analysis, functional validation against tickets, team rule adherence, repository knowledge, cross-repo/cross-PR conflict checks, security scans, end-to-end testing, and blast-radius risk assessment.
- ([07:58](https://youtu.be/c3Zw3I_aowU?t=478)) Stresses gating merges on structured evidence (findings, quality gates, vulnerabilities, risk bands) rather than binary test pass/fail flags, enabling auto-approval and auto-merge for verified low-risk changes as trust builds.
- ([09:16](https://youtu.be/c3Zw3I_aowU?t=556)) Loop 2 (Post-Deploy Verification): Extends verification into production by analyzing logs, traces, and metrics post-deploy, utilizing agentic rollout controls (canary expansion, feature flag toggles) and automated outage root-cause analysis.
- ([10:18](https://youtu.be/c3Zw3I_aowU?t=618)) Loop 3 (Maintenance Loop): Runs scheduled background scans across the full codebase to catch newly added static analysis rules, newly published CVE vulnerabilities, and gradual architecture/complexity drift that single PR reviews miss.
- ([11:20](https://youtu.be/c3Zw3I_aowU?t=680)) Loop 4 (Knowledge Loop): Collects, curates, and feeds architectural decisions, product specs, coding standards, and past review learnings into AI coding agents. Demonstrates how contextual knowledge reduces agent PR review iterations from 3 review laps down to 1.

## The Human Role in a Dim Software Factory

- ([12:40](https://youtu.be/c3Zw3I_aowU?t=760)) Defines the human engineer's role in the automated factory, arguing that factories should run 'dim, not dark.' Humans remain essential for auditing high-risk code, verifying merge evidence, handling production exceptions, reviewing software architecture, and supplying product intent/trade-offs.

## Key Claims

- Code generation is becoming abundant, making confidence and multi-layered verification the primary bottleneck in modern software engineering.
- Automated merge decisions must be gated on comprehensive structured evidence (risk bands, quality gates, security scans) rather than binary test passes.
- Feeding accumulated architectural and historical repository context into coding agents reduces PR review fix iterations from multiple laps down to a single pass.
- Scheduled full-codebase maintenance scans are required to catch new vulnerabilities and architectural drift that cannot be detected during isolated PR diff reviews.
- AI software factories should operate 'dim, not dark,' maintaining human oversight for risk auditing, exception handling, and architectural intent.

## Terms & Concepts

- **Gitar**: Sonar's AI-powered code review product designed to automate pull request reviews and code fix suggestions.
- **Software Factory**: An automated end-to-end software development lifecycle framework utilizing AI agents for planning, coding, reviewing, deploying, and maintaining codebases.
- **PR Checks Loop (Loop 1)**: A pull-request verification cycle that evaluates code changes against static analysis, security rules, functional requirements, cross-repo impacts, and blast-radius risk assessments.
- **Post-Deploy Verification (Loop 2)**: A feedback loop running in production that monitors logs, traces, and telemetry post-deployment to trigger agentic rollout adjustments or automated rollback actions.
- **Maintenance Loop (Loop 3)**: A scheduled background process that scans an entire codebase to identify newly published CVEs, updated static analysis rules, and gradual code drift.
- **Knowledge Loop (Loop 4)**: A continuous system for collecting, curating, and supplying architectural patterns, team conventions, and historical learnings to AI agents across the factory.
- **Dim Factory**: A software engineering model where AI agents handle routine coding and testing workflows while human engineers retain oversight for critical architecture, risk audits, and strategic intent.

## Candidate Topics

- Software Development Lifecycle
- AI Code Review
- Automated Software Engineering
- Software Quality Assurance
- Static Code Analysis
- AI Agents in Software Engineering
