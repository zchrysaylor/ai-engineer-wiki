---
videoId: "TqWEJhxcWzk"
title: "Agentic Code Review with Omnigent"
channel: "AI Engineer"
published: 2026-12-13
speakers:
  - "Elise Gonzales (Product Manager, Databricks)"
  - "Bradford Chang (Solutions Architect, Databricks)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=TqWEJhxcWzk"
---

# Agentic Code Review with Omnigent[^source]

[^source]: Elise Gonzales (Product Manager, Databricks), Bradford Chang (Solutions Architect, Databricks), "Agentic Code Review with Omnigent," AI Engineer (AI Engineer Code Summit), 2026-12-13, YouTube video, https://www.youtube.com/watch?v=TqWEJhxcWzk.

## Summary

This workshop introduces Omnigent, an open-source meta-harness developed at Databricks that composes multiple AI agent harnesses (such as Claude Code, Codex, and Pi) and model providers to automate software development lifecycle (SDLC) tasks. As AI-generated code causes an exponential increase in pull requests, manual code review becomes a bottleneck. Omnigent solves this by deploying multi-agent review systems where different models cross-evaluate code changes, enforce repository policies, and perform automated bug repairs directly within GitHub Actions.

Through a hands-on walk-through using Neon's AI Gateway, the presenters demonstrate how to configure multi-model code review workflows, tune reviewer prompts, enforce control policies (such as blocking repo-wide searches or unauthorized network access), and invoke automated repair agents via pull request comments. The session underscores the value of combining diverse AI harnesses and model capabilities to improve review accuracy, enforce safety guardrails, and accelerate maintainer velocity.

## Introduction & The Code Review Scaling Challenge

- ([00:00](https://youtu.be/TqWEJhxcWzk)) Elise Gonzales and Bradford Chang introduce Omnigent, an open-source meta-harness for orchestrating AI agents across software development tasks.
- ([01:08](https://youtu.be/TqWEJhxcWzk?t=68)) Highlight the explosion in AI-generated code, citing stats from the Omnigent project showing over 4,400 pull requests and nearly 1,400 issues opened within a single month.
- ([01:56](https://youtu.be/TqWEJhxcWzk?t=116)) Explain that human attention has become the primary bottleneck in engineering workflows, making manual review of thousands of monthly PRs unfeasible.
- ([02:26](https://youtu.be/TqWEJhxcWzk?t=146)) Propose an agentic model where AI agents handle the first pass of triage, code review, bug reproduction, and candidate repairs, reserving human intervention for high-value decisions.
- ([03:20](https://youtu.be/TqWEJhxcWzk?t=200)) Present a real example from the Omnigent repository where an automated review bot caught a subtle terminal exit bug preventing delivery before code was merged.

## Omnigent Meta-Harness Architecture & Value Proposition

- ([04:05](https://youtu.be/TqWEJhxcWzk?t=245)) Define Omnigent as a meta-harness providing unified abstraction over various agent harnesses (Claude Code, Codex, Pi) and LLM providers (Anthropic, OpenAI, Databricks, Neon).
- ([04:29](https://youtu.be/TqWEJhxcWzk?t=269)) Outline Omnigent's core pillars: Compose (mixing models/harnesses), Control (enforcing OS-level sandboxes and CEL policies), and Collaborate (shared live agent sessions).
- ([05:28](https://youtu.be/TqWEJhxcWzk?t=328)) Demonstrate the benefit of multi-model code review on a single diff: combining Claude Code and Codex enables models to critique each other and catch bugs a single model might miss.
- ([06:17](https://youtu.be/TqWEJhxcWzk?t=377)) Explain how teams can define custom agents declaratively using simple YAML files tailored to domain-specific code patterns and testing standards.

## Hands-on Workshop Setup: Neon Credentials & GitHub Forking

- ([06:50](https://youtu.be/TqWEJhxcWzk?t=410)) Guide workshop attendees to sign up at neon.tech and submit their Organization ID to claim $250 in Neon AI Gateway inference credits.
- ([08:20](https://youtu.be/TqWEJhxcWzk?t=500)) Outline the four steps covered in the practical workshop: 1) Automated PR bot review, 2) Swapping model harnesses via config, 3) Enforcing security policies, and 4) Automated bug repair.
- ([09:50](https://youtu.be/TqWEJhxcWzk?t=590)) Walk through forking the target repository (`omnigent-ai/agentic-sdlc-workshop`), explicitly instructing participants to uncheck 'copy main branch only'.
- ([13:05](https://youtu.be/TqWEJhxcWzk?t=785)) Demonstrate retrieving the `NEON_AI_GATEWAY_BASE_URL` and `NEON_AI_GATEWAY_TOKEN` from the Neon console and adding them as GitHub Repository Secrets.
- ([16:20](https://youtu.be/TqWEJhxcWzk?t=980)) Instruct participants to enable GitHub Actions on their newly created repository fork.

## Executing Automated PR Review with Multi-Model Bots

- ([17:48](https://youtu.be/TqWEJhxcWzk?t=1068)) Show how to create a pull request from the `exercise/csv-export` branch into the fork's main branch to trigger the automated CI/CD agentic review.
- ([19:40](https://youtu.be/TqWEJhxcWzk?t=1180)) Observe the `Polly` coordinator agent initiating parallel reviews using Claude Code (with Sonnet) and Codex (with GPT-5/6 models).
- ([22:25](https://youtu.be/TqWEJhxcWzk?t=1345)) Analyze the generated PR review comment, which flagged a critical blocking privacy flaw: the new CSV export function omitted an `owner` SQL filter, inadvertently exposing all users' private notes.
- ([24:50](https://youtu.be/TqWEJhxcWzk?t=1490)) Demonstrate updating `review.yml` and `models.yaml` to change reviewer focus (ignoring nitpicky style comments, requiring file/line evidence) and swapping the Claude model from Sonnet to Opus.
- ([29:35](https://youtu.be/TqWEJhxcWzk?t=1775)) Re-run the workflow by closing and reopening the PR, showing updated and deeper analysis from the newly configured Opus model.

## Omnigent UI, Automated Bug Repair, and Policy Enforcement

- ([31:30](https://youtu.be/TqWEJhxcWzk?t=1890)) Showcase the Omnigent standalone Web/Desktop application interface, featuring live session tracking, file tree viewing, agent orchestration, and MCP server integrations.
- ([34:50](https://youtu.be/TqWEJhxcWzk?t=2090)) Demonstrate invoking an automated repair agent by posting a PR comment formatted as `/repair export_notes returns every user's notes; filter the export by owner`.
- ([37:20](https://youtu.be/TqWEJhxcWzk?t=2240)) Introduce policy enforcement using Common Expression Language (CEL), showing how `no_search` policies restrict repair agents from executing unauthorized repo-wide searches or arbitrary tool calls.
- ([42:00](https://youtu.be/TqWEJhxcWzk?t=2520)) Examine the repair bot's output: it successfully generated an inline GitHub PR suggestion containing the corrected SQL query parameterization alongside a new regression test.

## Real-World SDLC Use Cases & Conclusion

- ([43:40](https://youtu.be/TqWEJhxcWzk?t=2620)) Present key opportunities for agentic automation across the engineering lifecycle: auto-triage (P0/P1 tagging), fast first responses, reproducing reported issues, scheduled codebase sweeps, and automatic release note generation.
- ([45:50](https://youtu.be/TqWEJhxcWzk?t=2750)) Highlight Databricks' internal use of Omnigent to auto-reproduce open-source GitHub issues, attempt fixes, and pass validated PRs to human maintainers.
- ([47:20](https://youtu.be/TqWEJhxcWzk?t=2840)) Show how Omnigent allows developers to fork chat sessions across different models (e.g. switching from Claude Code to Codex mid-session) using unified billing and token management.
- ([48:10](https://youtu.be/TqWEJhxcWzk?t=2890)) Encourage open-source contribution to Omnigent via GitHub and Discord.

## Key Claims

- Human attention is the main bottleneck in modern software engineering due to the massive surge in LLM-assisted code generation and PR volume.
- Combining distinct agent harnesses (e.g., Claude Code and Codex) on the same code diff produces higher quality reviews than relying on any single agent or model alone.
- Policy enforcement via declarative rules (CEL) and OS-level sandboxing is essential to prevent autonomous coding agents from executing unsafe actions like unauthorized repo searches or credential leakage.

## Terms & Concepts

- **Omnigent**: An open-source meta-harness created by Databricks that standardizes, composes, controls, and orchestrates multiple AI coding harnesses and LLM providers.
- **Meta-Harness**: An abstraction layer sitting above individual agent frameworks (harnesses) like Claude Code or Codex, offering unified API access, policy controls, and multi-model collaboration.
- **Neon AI Gateway**: A proxy service providing a single API endpoint to route requests and manage credentials across various frontier LLM models.
- **Polly**: An agent coordinator within Omnigent designed to delegate review and repair sub-tasks to different underlying model harnesses and synthesize their outputs into single PR comments.
- **CEL (Common Expression Language)**: A fast, non-Turing complete expression language used by Omnigent to evaluate policy rules and block unauthorized tool calls dynamically.

## Candidate Topics

- AI-Assisted Software Engineering
- Agentic Software Development Lifecycle
- Multi-Model Code Review
- Omnigent
- LLM Policy Enforcement
- Automated Bug Repair
- Developer Infrastructure
