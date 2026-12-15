---
videoId: "bQp756z71R0"
title: "Our Agents Shipped 6,000 PRs. Now They Build Features — Alex Lebedev, PostHog"
channel: "AI Engineer"
published: 2026-12-15
speakers:
  - "Alex Lebedev (PostHog)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=bQp756z71R0"
---

# Our Agents Shipped 6,000 PRs. Now They Build Features — Alex Lebedev, PostHog[^source]

[^source]: Alex Lebedev (PostHog), "Our Agents Shipped 6,000 PRs. Now They Build Features — Alex Lebedev, PostHog," AI Engineer (AI Engineer Code Summit), 2026-12-15, YouTube video, https://www.youtube.com/watch?v=bQp756z71R0.

## Summary

Alex Lebedev, AI Research and Self-Driving Team lead at PostHog, demonstrates PostHog Self-Driving software—an autonomous system that actively monitors application telemetry, session replays, customer issues, and logs to autonomously research bugs, generate bug reports, write code, and submit merged pull requests. Between July and October, the platform surfaced over 315,000 reports, launched 2.8 million sandboxes, created 66,000 PRs, and merged over 23,000 PRs across 3,100+ organizations.

Lebedev highlights the system architecture, which combines automated signal ingestion, semantic deduplication, agentic research, LLM reasoning, sandboxed execution, and post-deployment validation. He showcases live demos resolving real-time UI bugs, introduces 'Scouts'—scheduled autonomous agents with long-term scratchpad memory—and explains how neural networks rank reports by predicted developer actionability to prevent cognitive fatigue.

## Introduction & PostHog Self-Driving Scale Metrics

- ([00:00](https://youtu.be/bQp756z71R0)) Alex Lebedev introduces his work on the AI Research and Self-Driving teams at PostHog, describing the evolution of autonomous code-generation systems from basic developer assistance to automated feature delivery.
- ([01:00](https://youtu.be/bQp756z71R0?t=60)) Explains PostHog as a single product platform combining analytics, session replay, feature flags, error tracking, and workflows, which provides the rich data baseline required for autonomous software agents.
- ([02:00](https://youtu.be/bQp756z71R0?t=120)) Compares traditional AI developer workflows (incident -> dashboard metric alert -> human notification -> human prompts agent -> PR -> human review) with PostHog's Self-Driving approach, where autonomous background agents handle everything from anomaly detection to PR creation while humans passively monitor.
- ([03:10](https://youtu.be/bQp756z71R0?t=190)) Displays production telemetry data from July to October: 315K+ reports surfaced, 66K+ PRs created, 2.8M+ sandboxes launched, 23K+ PRs merged, and 3.1K+ organizations merging AI-generated PRs.
- ([03:30](https://youtu.be/bQp756z71R0?t=210)) Highlights a customer testimonial showing developer confidence: 'With Self-driving, I can merge freely. If something f*cks up, Self-driving will notice and fix it.'

## Live Demo: BeatWombat Bug Fix & Feature Factory

- ([04:06](https://youtu.be/bQp756z71R0?t=246)) Launches a live demo using pet project 'BeatWombat' (a small neural network application matching music tracks to runner tempos).
- ([04:30](https://youtu.be/bQp756z71R0?t=270)) Triggers a broken UI button ('Stop') on BeatWombat, causing DOM exceptions which PostHog's Error Tracking captures.
- ([05:00](https://youtu.be/bQp756z71R0?t=300)) Navigates to the Self-Driving inbox where an agent automatically created a bug report by combining DOM error exceptions and visual analysis from Replay Vision recordings.
- ([05:35](https://youtu.be/bQp756z71R0?t=335)) Reviews the auto-generated GitHub PR, marks it 'ready for review', merges it live, and shows Cloudflare Pages triggering automatic production redeployment.
- ([06:10](https://youtu.be/bQp756z71R0?t=370)) Introduces 'Feature Factory'—expanding self-driving capabilities from bug fixing to multi-PR full feature implementation directly from high-level GitHub issue descriptions.
- ([06:50](https://youtu.be/bQp756z71R0?t=410)) Verifies on BeatWombat that the deployment completed and the UI bug is successfully resolved.
- ([07:00](https://youtu.be/bQp756z71R0?t=420)) Invites audience members to interact with BeatWombat live via QR code to submit real-time bug reports and feature requests.

## Architecture: Signal Sources, Pipeline, and Actionability

- ([08:30](https://youtu.be/bQp756z71R0?t=510)) Breaks down 'What Self-driving means': Triggers (sources/scouts catching signal), Agents (research, write report, open PR), and Humans (budgeting, guardrail checks, final merge).
- ([09:20](https://youtu.be/bQp756z71R0?t=560)) Maps input sources feeding the pipeline: Error Tracking, Replay Vision, GitHub/Linear issues, Support tickets (Zendesk), and Product Analytics.
- ([09:40](https://youtu.be/bQp756z71R0?t=580)) Details the step-by-step pipeline: Ingestion (safety & noise checks) -> Semantic Clustering (grouping related errors into single reports) -> Agentic Research -> LLM Reasoning/Assessment -> Sandboxed Execution (writing code, running unit tests, opening PR).
- ([10:30](https://youtu.be/bQp756z71R0?t=630)) Emphasizes the difference between reports and PRs: out of 315K surfaced reports, only 66K resulted in PRs because many issues require human decisions, lack code context, or represent non-code user complaints.

## Scouts: Scheduled Autonomous Agents & Memory Benchmarks

- ([12:00](https://youtu.be/bQp756z71R0?t=720)) Demonstrates PostHog's production Self-Driving Inbox containing live real-world reports sorted by urgency and financial impact.
- ([13:30](https://youtu.be/bQp756z71R0?t=810)) Shows a real production bug report where PostHog's sign-up form failed when the organization field was left blank, impacting 250 users per day with rage clicks.
- ([15:25](https://youtu.be/bQp756z71R0?t=925)) Defines 'Scouts': background agents running on scheduled intervals (hourly/daily) specialized for domain tasks without human intervention (e.g., feature flag cleanup, anomaly search, competitor analysis).
- ([18:00](https://youtu.be/bQp756z71R0?t=1080)) Presents the Scout Loop architecture (Skill -> Schedule -> Scratchpad/Memory -> Report -> Assess -> Execute PR) and explains why long-term persistent scratchpad memory is required to avoid repeating false positives.
- ([20:10](https://youtu.be/bQp756z71R0?t=1210)) Explains benchmarking scouts using custom rubrics (evaluating model variants such as Sol X-High, Sol Medium, and Luna Medium) to validate quality before deploying updates.
- ([21:05](https://youtu.be/bQp756z71R0?t=1265)) Displays a Scout self-improvement loop: Scouts review other scouts' outputs to correct instructions and improve report precision autonomously.
- ([23:20](https://youtu.be/bQp756z71R0?t=1400)) Shows a security Scout detecting secret key leakage inside CI log responses and autonomously raising a PR to redact sensitive environment variables.

## Auto-Research, Ranking, Replay Vision & Closing the Loop

- ([24:50](https://youtu.be/bQp756z71R0?t=1490)) Illustrates how Scouts identify flaky CI tests by monitoring test execution history and auto-generating fixes to freeze test time windows.
- ([27:49](https://youtu.be/bQp756z71R0?t=1669)) Key Takeaway: 'Trust is earned by what you DON'T send.' Software teams quickly disable agents that generate spam or trivial PRs.
- ([28:20](https://youtu.be/bQp756z71R0?t=1700)) Explains Auto-research and Neural Inbox Ranking: an ML model predicts whether engineers will Open, Action, or Fix a report within 7–30 days, prioritizing high-signal items.
- ([32:40](https://youtu.be/bQp756z71R0?t=1960)) Explores 'Replay Vision': using visual encoders on session recordings to capture user friction (e.g., unhandled UI state changes, broken CSS, hidden password rule validation errors).
- ([36:00](https://youtu.be/bQp756z71R0?t=2160)) Explains the closed-loop monitoring cycle: after a PR lands, background monitors track telemetry to confirm the issue was fixed; if telemetry degrades, the system re-opens a linked report.
- ([39:10](https://youtu.be/bQp756z71R0?t=2350)) Reviews live audience submissions on BeatWombat and merges newly generated PRs including CSS animations and strength training selectors.

## Key Learnings & Audience Q&A

- ([41:00](https://youtu.be/bQp756z71R0?t=2460)) Summarizes five core learnings: 1) Evals/benchmarks matter over vibes; 2) Trust comes from filtering noise; 3) Agents fix bad problems if not gated; 4) Agents need durable memory; 5) Engineers remain the ultimate drivers.
- ([47:30](https://youtu.be/bQp756z71R0?t=2850)) Q&A - Building Code Review Evals: Lebedev details creating a benchmark of 33 historical PostHog production incidents to evaluate code review model accuracy against human ground truth.
- ([50:50](https://youtu.be/bQp756z71R0?t=3050)) Q&A - Preventing Agent Loops & Hallucinations: Describes architectural isolation where review models, validation models, and implementation models run in separate isolated sandboxes to prevent self-reinforcing errors.
- ([52:35](https://youtu.be/bQp756z71R0?t=3155)) Q&A - Memory Management: Clarifies that long-term memory for Scouts relies on simple markdown files maintained within long-lived sandboxes or dedicated LLM wiki stores.
- ([53:30](https://youtu.be/bQp756z71R0?t=3210)) Q&A - Replay Vision Mechanics: Explains how visual models analyze session replays by extracting visual DOM state diffs and rendering keyframes to identify user confusion points.
- ([55:00](https://youtu.be/bQp756z71R0?t=3300)) Q&A - Telemetry Data Warehouse Integration: Discusses how PostHog syncs external infrastructure signals into its data warehouse to give agents full context across services.

## Key Claims

- Trust in autonomous AI agents is earned by what the agent chooses NOT to send, rather than the raw volume of PRs created.
- Without strict pre-filtering and ROI evaluation, LLM agents will blindly attempt to fix any problem given to them, leading to noisy and low-value PRs.
- Persistent long-term memory (e.g. scratchpad markdown files) is essential for scheduled autonomous agents to learn from past false positives and codebase quirks.
- Evaluating software agents based on 'vibes' fails at scale; structured rubrics and backtesting against real historical incidents are mandatory.
- Closing the loop via post-deployment telemetry checks (verifying that error rates dropped after PR merge) is required to ensure AI fixes actually worked.

## Terms & Concepts

- **PostHog Self-Driving**: An autonomous AI engineering system within PostHog that ingests analytics, error logs, and session replays to research, report, and fix software issues via GitHub PRs.
- **Scouts**: Scheduled, domain-specific autonomous AI agents operating in the background to monitor specific topics (e.g. feature flags, competitor changes, CI security, user churn).
- **Replay Vision**: A visual encoder model trained to inspect user session replay videos and identify UI bugs, rage clicks, or broken UX interactions.
- **Neural Inbox Ranking**: A machine learning ranking model trained on user behavior to predict whether engineers will open, action, or fix a generated report, filtering out low-priority noise.
- **Feature Factory**: An extension of PostHog Self-Driving that plans and generates multi-PR implementations for complex new features directly from high-level GitHub issues.

## Candidate Topics

- PostHog
- AI Code Generation
- Autonomous Agents
- LLM Benchmarking
- Session Replay Analysis
- Automated Code Review
- Software Telemetry
- LLM Memory Systems
