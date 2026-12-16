---
videoId: "5jxA7FRxFso"
title: "Build Your First Kiro Crew App"
channel: "AI Engineer"
published: 2026-12-16
speakers:
  - "Arundeep Nagaraj (AWS)"
  - "Dan Kiuna (AWS)"
event: "AI Engineer Code Summit 2026"
url: "https://www.youtube.com/watch?v=5jxA7FRxFso"
---

# Build Your First Kiro Crew App[^source]

[^source]: Arundeep Nagaraj (AWS), Dan Kiuna (AWS), "Build Your First Kiro Crew App," AI Engineer (AI Engineer Code Summit 2026), 2026-12-16, YouTube video, https://www.youtube.com/watch?v=5jxA7FRxFso.

## Summary

Arundeep Nagaraj and Dan Kiuna from AWS present Kiro Crew, an open-source agentic application platform (Apache 2.0) built on top of the terminal-based Kiro CLI. They argue that traditional chat interfaces are inadequate for complex software engineering workflows. Kiro Crew addresses this by introducing the concept of 'apps'—custom graphical interfaces (built with React/JS) backed by agent plugins, Model Context Protocol (MCP) servers, persistent memory, and background cron jobs.

In this workshop session, attendees learn how to construct a 'Backlog Factory' application inside Kiro Crew. The app functions as an automated software factory that triages incoming GitHub issues, runs parallel sub-agents to reproduce bugs using real CLI commands, and executes an iterative fixer-reviewer agent loop until code diffs pass validation and are presented for final human merge.

## Introduction & Kiro Crew Overview

- ([00:00](https://youtu.be/5jxA7FRxFso)) Workshop intro presented by Arundeep Nagaraj (Customer Success Lead for Kiro at AWS) and Dan Kiuna (Customer Success Engineer at AWS).
- ([01:10](https://youtu.be/5jxA7FRxFso?t=70)) Workshop agenda outlines a brief intro (~10 mins), setup and sign-in (~5 mins), interactive lab exercises (~40 mins), and Q&A wrap-up (~5 mins).
- ([02:00](https://youtu.be/5jxA7FRxFso?t=120)) Overview of Kiro Crew: an Apache 2.0 open-source agent management platform launched in August 2026, accumulating over 4.8K GitHub stars and 70K+ users within Amazon.
- ([02:30](https://youtu.be/5jxA7FRxFso?t=150)) Kiro Crew originated internally at Amazon when engineers built a harness UI layer on top of Kiro CLI (the underlying terminal-based agent).

## UI Philosophy: Beyond the Chat Window

- ([02:50](https://youtu.be/5jxA7FRxFso?t=170)) Current AI agent interfaces suffer from relying solely on session lists and chat windows, forcing users to manually probe agents about progress.
- ([03:20](https://youtu.be/5jxA7FRxFso?t=200)) Demonstrates that different workloads demand tailored interfaces: lists for task backlogs, queues for support tickets, Kanban boards for stage tracking, and pipelines for multi-step automated processes.
- ([03:55](https://youtu.be/5jxA7FRxFso?t=235)) In Kiro Crew, custom domain-specific interfaces tailored for agent workflows are encapsulated as 'Apps'.

## Kiro Crew App Architecture & Operating System Analogy

- ([04:09](https://youtu.be/5jxA7FRxFso?t=249)) Showcases built-in Kiro Crew apps including Chat, Task Runner, Issue Radar, Mission Control, Papyrus, Agent Worlds, and Backlog Factory.
- ([05:00](https://youtu.be/5jxA7FRxFso?t=300)) Defines the Kiro Crew app stack: Skills + MCP servers create an Agent Plugin. An Agent Plugin combined with Cron jobs, persistent memory (verdicts.json), Harness API (@kiro/core), and a frontend UI bundle (UI/dist) forms a full Kiro Crew App.
- ([05:48](https://youtu.be/5jxA7FRxFso?t=348)) Draws an analogy between computer operating systems and Kiro Crew: Kiro Crew acts as the Agent OS, individual apps function like desktop applications, and the Discover section serves as the App Store.

## The Software Factory & Backlog Triage Workflow

- ([06:11](https://youtu.be/5jxA7FRxFso?t=371)) Explains the real-world problem driving Kiro Crew: their internal repository receives ~195 new GitHub issues daily, overwhelming human maintainers.
- ([06:20](https://youtu.be/5jxA7FRxFso?t=380)) Introduces the automated software factory workflow: incoming Issue -> Bug/Feature classification -> Reproduction & Triage -> Fix/Review Loop -> Final Human Merge.
- ([06:50](https://youtu.be/5jxA7FRxFso?t=410)) Triage evaluation criteria used by the agents include verifying if it's the right problem, performing 'Five Whys' root-cause analysis, and applying first-principles analysis.
- ([07:10](https://youtu.be/5jxA7FRxFso?t=430)) Illustrates repository issue labeling automation (e.g., needs-triage, needs-human, auto-fixable, drive-to-green, crew: in-progress).

## Hands-on Setup: Credits & Workshop App Installation

- ([07:52](https://youtu.be/5jxA7FRxFso?t=472)) Dan Kiuna leads the hands-on lab, guiding participants to sign into Kiro Crew.
- ([09:20](https://youtu.be/5jxA7FRxFso?t=560)) Attendees scan a QR code to redeem 1,000 bonus API credits for running model queries throughout the lab.
- ([11:20](https://youtu.be/5jxA7FRxFso?t=680)) Participants clone the workshop repository from `https://github.com/kirodotdev-labs/sample-kiro-crew-app-workshop` to install the Backlog Factory Workshop app.
- ([15:48](https://youtu.be/5jxA7FRxFso?t=948)) Walks through adding a local app registry path into Kiro Crew's Discover panel, enabling the app, and trusting its execution permissions.

## Building & Executing the Backlog Factory Pipeline

- ([17:48](https://youtu.be/5jxA7FRxFso?t=1068)) Displays the step-by-step interactive workshop app UI guiding attendees through Setup Check, App Build, Backlog Sorting, Bug Reproduction, and Fix & Review.
- ([19:34](https://youtu.be/5jxA7FRxFso?t=1174)) Demonstrates the Backlog Factory Kanban interface sorting ~100 repository issues into functional columns: Inbox, Triage, Reproduce, Fix & Review, Ready to Merge, and Needs You.
- ([20:10](https://youtu.be/5jxA7FRxFso?t=1210)) Details the 'Needs You' panel, where issues requiring human decisions (Agree, Build, Park, Reject) are listed with AI-generated summaries and suggested action prompts.
- ([21:00](https://youtu.be/5jxA7FRxFso?t=1260)) Executes Step 4 prompt, triggering Kiro Crew to spawn sub-agents to reproduce bugs by running CLI commands in local directories.
- ([23:30](https://youtu.be/5jxA7FRxFso?t=1410)) Shows expanded card details in the board view, displaying exact terminal outputs, stack traces, and failing command execution logs captured by helper agents.

## Software Factory Mechanics: Parallel Helpers & Review Loop

- ([30:31](https://youtu.be/5jxA7FRxFso?t=1831)) Explains how the main Backlog Factory agent splits incoming bugs into batches and hands them off to parallel helper sub-agents.
- ([31:07](https://youtu.be/5jxA7FRxFso?t=1867)) Each helper sub-agent independently executes reproduction tests, collects output logs, and returns verdicts to update the main Kanban board.
- ([32:10](https://youtu.be/5jxA7FRxFso?t=1930)) Explains the Fixer and Reviewer loop: once an issue is marked for fixing, a fixer agent generates code changes on a local branch, while a reviewer agent evaluates diffs and test results in a continuous loop until passing ('green').
- ([33:00](https://youtu.be/5jxA7FRxFso?t=1980)) Emphasizes safety: sub-agents operate locally on git branches and never push directly to GitHub; pull requests arrive in the 'Ready to Merge' lane for human review.

## Remixing, Sharing, and Hackathon Announcement

- ([34:01](https://youtu.be/5jxA7FRxFso?t=2041)) Highlights how developers can remix apps by adding custom rules or board lanes, and share them with teams by pushing app directories containing manifest files to GitHub.
- ([35:21](https://youtu.be/5jxA7FRxFso?t=2121)) Provides links to documentation (`https://kiro.dev/docs/crew/apps/`) and GitHub repositories (`kirodotdev/KiroCrew`).
- ([35:48](https://youtu.be/5jxA7FRxFso?t=2148)) Announces KIROWEEN 2026 hackathon running Oct 30 – Dec 4 with $100K in prizes across categories like Resurrection, Skeleton Crew, and Costume Contest.

## Key Claims

- Traditional chat interfaces are inadequate for managing multi-step agentic software engineering workflows.
- Decoupling agent capability into custom UIs (apps) backed by MCP servers and cron jobs enables scalable software factories.
- Autonomous agent pairs (Fixer and Reviewer) operating in an iterative loop can reliably triage, reproduce, and fix software bugs before human code review.

## Terms & Concepts

- **Kiro Crew**: An open-source (Apache 2.0) agent application platform built on top of Kiro CLI for managing AI agents, persistent memories, custom UIs, and background jobs.
- **Agent Plugin**: A packaged bundle combining agent Skills and Model Context Protocol (MCP) servers to extend an AI agent's toolset.
- **Backlog Factory**: A sample Kiro Crew app designed to automate GitHub repository issue triage, bug reproduction, and fixer-reviewer feedback loops.
- **Harness API**: The programmatic core API (@kirodotdev/kiro-core) used by Kiro Crew apps to invoke sub-agents, run background jobs, and interact with workspace state.

## Candidate Topics

- Agentic Software Engineering
- Kiro Crew
- Model Context Protocol (MCP)
- AI Code Assistants
- Autonomous Issue Triage
- Multi-Agent Architecture
