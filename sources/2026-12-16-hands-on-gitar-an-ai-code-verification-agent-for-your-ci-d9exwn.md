---
videoId: "d9EXwn1Eshs"
title: "Hands-on Gitar: An AI Code Verification Agent for Your CI"
channel: "AI Engineer"
published: 2026-12-16
speakers:
  - "Taylor Luttrell-Williams (Sonar)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=d9EXwn1Eshs"
---

# Hands-on Gitar: An AI Code Verification Agent for Your CI[^source]

[^source]: Taylor Luttrell-Williams (Sonar), "Hands-on Gitar: An AI Code Verification Agent for Your CI," AI Engineer (AI Engineer Code Summit), 2026-12-16, YouTube video, https://www.youtube.com/watch?v=d9EXwn1Eshs.

## Summary

Taylor Luttrell-Williams from Sonar presents a hands-on workshop detailing Gitar, an AI-powered code verification agent designed for continuous integration workflows. As developer teams adopt AI coding agents, code generation speed increases dramatically, creating severe bottlenecks in human code review and an influx of CI failures and production incidents. Gitar solves this by acting as an independent verification agent that reviews pull requests, ingests repository-specific context and business rules, diagnoses CI test failures, autonomously generates fixes, and automatically merges pull requests when checks pass.

Through a step-by-step interactive demonstration using a sample Python ticketing repository ('Boxoffice'), the workshop guides viewers through setting up Gitar as a GitHub App, triggering automated pull request reviews, supplying custom project context via `.gitar` markdown rules, and enabling autonomous CI remediation and auto-merging. The presentation concludes with an overview of Gitar's advanced enterprise features, including cross-repository dependency tracking, compounding project knowledge, and agentic security powered by OpenAI Daybreak.

## Introduction & Setup for Hands-on Workshop

- ([00:13](https://youtu.be/d9EXwn1Eshs?t=13)) Taylor Luttrell-Williams introduces Gitar, an AI code change verification agent developed by Sonar (makers of SonarQube).
- ([01:30](https://youtu.be/d9EXwn1Eshs?t=90)) Displays setup link and QR code for a free 14-day trial of Gitar Pro at `sonar.source.com/products/gitar/` or `gitar.ai` to install the GitHub App.
- ([01:50](https://youtu.be/d9EXwn1Eshs?t=110)) Provides the workshop repository link (`github.com/sonar-samples/workshop-gitar-nov`) for attendees to fork and follow along.

## The Problem & The Solution: AI Code Verification

- ([04:29](https://youtu.be/d9EXwn1Eshs?t=269)) Outlines the core problem: AI coding agents generate code faster than human teams can inspect, leading to PR review bottlenecks, increased CI failures, and higher incident rates.
- ([06:30](https://youtu.be/d9EXwn1Eshs?t=390)) Introduces Gitar as an independent agentic verification flow that automates bug detection, CI log classification, auto-fixing, and rule enforcement at agent speed.
- ([08:09](https://youtu.be/d9EXwn1Eshs?t=489)) Explains the Gitar autonomous loop: Review PR -> Fix Issues -> Diagnose CI Failure -> Auto-merge upon passing CI, minimizing token consumption while keeping human control over merge permissions.
- ([09:30](https://youtu.be/d9EXwn1Eshs?t=570)) Presents Gitar's system architecture diagram: Web Application UI -> Control Plane (Orchestration, Event Handling, State Management) -> Agent Harness (Multi-Agent Execution, Context/Memory, Tool Calls, MCP) -> LLM Proxy (Model Routing, Telemetry, Guardrails, supporting models like Claude and OpenAI).

## Stage 1: Out-of-the-Box PR Review and Automated Fixes

- ([11:00](https://youtu.be/d9EXwn1Eshs?t=660)) Demonstrates forking `sonar-samples/workshop-gitar-nov` into an account with the Gitar GitHub App installed, ensuring all branches are preserved by unchecking 'Copy main branch only'.
- ([11:55](https://youtu.be/d9EXwn1Eshs?t=715)) Enables GitHub Actions on the forked repository to allow automated test workflows to run.
- ([12:30](https://youtu.be/d9EXwn1Eshs?t=750)) Overview of the sample 'Boxoffice' Python application—a ticket API for concert venues featuring `orders.py`, `payments.py`, `pricing.py`, and `pytest` test suites.
- ([13:40](https://youtu.be/d9EXwn1Eshs?t=820)) Opens three pull requests corresponding to the workshop stages (`stage-1`, `stage-2`, and `stage-3` branches).
- ([16:30](https://youtu.be/d9EXwn1Eshs?t=990)) Inspects PR #1 ('Let customers transfer tickets to a friend'), where Gitar reviews code changes across `tickets.py` and `transfers.py`.
- ([20:15](https://youtu.be/d9EXwn1Eshs?t=1215)) Gitar identifies a critical business logic flaw: when an original ticket buyer cancels their order, transferred tickets are also cancelled, enabling fraudulent resale/refund exploits.
- ([22:10](https://youtu.be/d9EXwn1Eshs?t=1330)) Triggers automated remediation by commenting `gitar fix` on the pull request; Gitar acknowledges the command and pushes a patch commit resolving the issue without breaking tests.

## Stage 2: Custom Project Context & Rule Enforcement

- ([24:30](https://youtu.be/d9EXwn1Eshs?t=1470)) Examines PR #2 ('Add a $3.50 per-ticket service fee') and demonstrates how Gitar leverages repo-specific context files inside `.gitar/`.
- ([25:20](https://youtu.be/d9EXwn1Eshs?t=1520)) Reviews `.gitar/review/all-in-pricing.md`, which defines mandatory business conventions: all displayed prices must present the 'all-in' cost inclusive of non-optional service fees.
- ([27:00](https://youtu.be/d9EXwn1Eshs?t=1620)) Configures `.gitar/rules/` to trigger automated custom actions; whenever pricing endpoints change, Gitar executes a 'Price display check' rule.
- ([28:10](https://youtu.be/d9EXwn1Eshs?t=1690)) Demonstrates Gitar's output on PR #2: a structured table listing API endpoints, payload fields, computed customer charges, and explicit flags for non-compliant endpoints violating the all-in pricing policy.

## Stage 3: CI Failure Remediation and Autonomous Merging

- ([30:15](https://youtu.be/d9EXwn1Eshs?t=1815)) Enables 'Allow auto-merge' in GitHub repository settings under Pull Requests.
- ([30:50](https://youtu.be/d9EXwn1Eshs?t=1850)) Creates a GitHub branch ruleset enforcing that status check `test` (pytest workflow) must pass prior to merging into default branches.
- ([32:20](https://youtu.be/d9EXwn1Eshs?t=1940)) Navigates to PR #3 ('Accept ticket-page QR codes at the gate') where the `test` GitHub Action failed with error `test_ticket_cannot_be_scanned_twice`.
- ([35:05](https://youtu.be/d9EXwn1Eshs?t=2105)) Gitar analyzes the Pytest output logs and identifies that a refactor removed the `checked_in_at` field check during QR validation, allowing duplicate ticket scans.
- ([36:25](https://youtu.be/d9EXwn1Eshs?t=2185)) Issues PR commands `gitar auto-apply on` and `gitar auto-merge on`, instructing Gitar to fix the failing test autonomously and merge the PR automatically once CI turns green.

## Advanced Features & Enterprise Analytics Dashboard

- ([38:09](https://youtu.be/d9EXwn1Eshs?t=2289)) Presents Gitar's web analytics dashboard (`app.gitar.ai`) showing organizational metrics: PR breakdown by type, critical/important/minor review findings, and merge status.
- ([39:20](https://youtu.be/d9EXwn1Eshs?t=2360)) Highlights Functional Validation and Knowledge Compounding, where Gitar learns team conventions and reviewer feedback over time.
- ([40:31](https://youtu.be/d9EXwn1Eshs?t=2431)) Explains Cross-Repository and Cross-PR Analysis: Gitar detects breaking changes across multi-repo ecosystems or concurrent pull requests in flight before they land in production.
- ([41:20](https://youtu.be/d9EXwn1Eshs?t=2480)) Introduces Agentic Security, a feature built in partnership with OpenAI Daybreak to catch agent-generated security vulnerabilities such as prompt injections, Log4Shell, and subtle auth bypasses.

## Key Claims

- AI coding agents generate code faster than human engineering teams can inspect, creating review bottlenecks and increasing production incidents.
- Gitar provides autonomous end-to-end code verification (Review -> Fix -> Diagnose CI -> Auto-merge) to keep pace with AI code generation.
- Custom project context and business logic rules defined in `.gitar/` markdown files allow Gitar to flag intent errors that standard linters and tests miss.
- Cross-repository and cross-PR analysis prevents breaking dependencies across complex microservices before changes are merged.
- Agentic Security, developed with OpenAI Daybreak, targets security vulnerabilities specific to AI-generated pull requests.

## Terms & Concepts

- **Gitar**: An AI-powered code verification and remediation agent built by Sonar that automates pull request reviews, CI failure diagnosis, code fixes, and auto-merging.
- **All-In Pricing**: A business rule convention specified in markdown instruction files requiring all displayed item prices to include mandatory per-ticket or service fees up front.
- **Agentic Security**: A security analysis capability within Gitar, developed in partnership with OpenAI Daybreak, focused on detecting complex vulnerabilities in agent-generated code.
- **Cross-PR Analysis**: An advanced Gitar verification feature that evaluates multiple in-flight pull requests concurrently to detect silent interactions or breaking conflicts before merging.

## Candidate Topics

- Gitar
- SonarQube
- AI Code Verification
- Continuous Integration
- Automated Code Review
- AI Coding Agents
- Agentic Security
- GitHub Actions Automation
