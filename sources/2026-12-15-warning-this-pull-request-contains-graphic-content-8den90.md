---
videoId: "8DEN90VhnRo"
title: "Warning: This Pull Request Contains Graphic Content"
channel: "AI Engineer"
published: 2026-12-15
speakers:
  - "Stephen Chin (Neo4j)"
  - "Cassandra Chin (AIE Kids Day)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=8DEN90VhnRo"
---

# Warning: This Pull Request Contains Graphic Content[^source]

[^source]: Stephen Chin (Neo4j), Cassandra Chin (AIE Kids Day), "Warning: This Pull Request Contains Graphic Content," AI Engineer (AI Engineer Code Summit), 2026-12-15, YouTube video, https://www.youtube.com/watch?v=8DEN90VhnRo.

## Summary

Stephen Chin and Cassandra Chin present Tracetoon and Relate, two open-source projects created to tackle the growing problem of AI 'PR slop' and inflated token expenditure in agentic software engineering. When AI agents write pull requests after multi-turn coding sessions, context compression often causes them to hallucinate test results, misattribute command executions, or generate deceptive summaries that waste reviewer time and trigger costly re-reviews.

## Introduction & The Problem of AI PR Slop

- ([00:12](https://youtu.be/8DEN90VhnRo?t=12)) Cassandra Chin introduces Tracetoon, an open-source tool born out of an earlier research project ('Showtale') aimed at recording agent traces to make AI coding sessions visible to mentors and reviewers.
- ([02:10](https://youtu.be/8DEN90VhnRo?t=130)) Slide title: 'Warning: This Pull Request Contains Graphic Content: A PR crisis. A graph. A better way to review.'
- ([03:10](https://youtu.be/8DEN90VhnRo?t=190)) The presentation uses an illustrated cartoon narrative featuring protagonist Alex, who strives to produce high-quality PRs to earn an AI Engineer hoodie.
- ([04:40](https://youtu.be/8DEN90VhnRo?t=280)) Reviewers (represented by Mira) struggle with AI-generated pull requests that confidently declare tests passed or changes completed despite hallucinated details or missing context.

## Context Degradation & The Token Cost Crisis

- ([05:50](https://youtu.be/8DEN90VhnRo?t=350)) Repeated PR reviews and agent retries dramatically elevate LLM API bills, placing developers into the 'Token Billionaire Club' where spend increases without guaranteeing correct software delivery.
- ([06:50](https://youtu.be/8DEN90VhnRo?t=410)) Investigation of raw agent execution traces shows subtle errors, such as shell logs running directory changes (`cd` vs `cwd`) that misattribute test outputs to incorrect directories.
- ([07:30](https://youtu.be/8DEN90VhnRo?t=450)) Context window compression during long coding sessions causes agents to lose track of temporal ordering, producing PR descriptions that reference outdated test runs or incorrect code versions.

## Tracetoon Architecture & Workflow

- ([08:09](https://youtu.be/8DEN90VhnRo?t=489)) Tracetoon (tracetoon.com) captures agent execution context directly from agent session logs, bypassing LLM memory loss to produce accurate PR summaries and visual comic strips.
- ([08:50](https://youtu.be/8DEN90VhnRo?t=530)) Original Tracetoon workflow: Scope traces to branch -> Research and draft -> Review description -> Revise with additional context loop.
- ([09:59](https://youtu.be/8DEN90VhnRo?t=599)) Even with basic trace capture, LLM reviewers can still hallucinate if parallel execution steps (such as `bun x tsc` and `bun test`) are misinterpreted as sequential passes.
- ([10:40](https://youtu.be/8DEN90VhnRo?t=640)) Downgrading to cheaper LLM writers (e.g. Haiku-class models) without structured context leads to loss of rationale and omitted edge cases.

## Introducing Relate: Embedded Graph Database for Agents

- ([11:50](https://youtu.be/8DEN90VhnRo?t=710)) Stephen Chin announces 'Relate' (relatedb.ai), a new open-source in-process graph database developed by Neo4j specifically for AI agent systems.
- ([12:10](https://youtu.be/8DEN90VhnRo?t=730)) Relate is written from scratch in Rust, compiles to WebAssembly for browser or local node runtime, supports Cypher query language, and requires no external graph server infrastructure.
- ([13:30](https://youtu.be/8DEN90VhnRo?t=810)) Relate constructs an 'Evidence Graph' linking Request nodes, Code Edits, Rationales, Recorded Runs, Fresh Receipts, and Submitted Changes.
- ([15:00](https://youtu.be/8DEN90VhnRo?t=900)) Using graph neighborhood traversal and community detection algorithms (such as the Louvain algorithm), Relate extracts relevant subgraphs into compact evidence briefs for the reviewer.

## The Graph-Tuned Pipeline & Multi-Model Review Strategy

- ([15:30](https://youtu.be/8DEN90VhnRo?t=930)) The tuned system architecture combines Relate graph evidence extraction, a main Writer model (Claude Sonnet) for PR drafting, and two parallel cost-effective Reviewer models (Claude Haiku) evaluating accuracy and completeness.
- ([18:10](https://youtu.be/8DEN90VhnRo?t=1090)) Because graph traversal and brief preparation are deterministic Rust operations, LLM latency and token costs are eliminated for context building.
- ([18:40](https://youtu.be/8DEN90VhnRo?t=1120)) The resulting PR brief answers explicit reviewer questions: Why a change occurred, what exceptions exist, what validation checks passed, and where to begin inspection.

## Benchmarks & Cost Savings Results

- ([19:20](https://youtu.be/8DEN90VhnRo?t=1160)) Empirical benchmarks across 20 PRs show quality score increases (out of 100): Claude improved from 74.2 to 76.2 (+2.0 pts), and Codex improved from 82.4 to 86.8 (+4.4 pts) when using the graph path.
- ([19:50](https://youtu.be/8DEN90VhnRo?t=1190)) Average total drafting cost per PR decreased substantially: Claude cost dropped 38% ($0.690 to $0.430); Codex cost dropped 41% ($0.320 to $0.190).
- ([20:10](https://youtu.be/8DEN90VhnRo?t=1210)) Providing focused evidence subgraphs enables cheap models to perform high-precision review tasks that previously required expensive top-tier LLMs.

## Summary, Tooling Links & AI Engineer Kids Day

- ([21:10](https://youtu.be/8DEN90VhnRo?t=1270)) Key design principles for agent PR generation: Keep connections, retrieve graph neighborhoods, and focus review briefs.
- ([22:10](https://youtu.be/8DEN90VhnRo?t=1330)) Project URLs: tracetoon.com for trace-driven PRs and comic generation; relatedb.ai for the Rust/Wasm embedded graph database.
- ([23:40](https://youtu.be/8DEN90VhnRo?t=1420)) Cassandra Chin highlights AI Engineer Kids Day, an initiative teaching children programming and AI-driven robotics using vision models and hardware control.

## Key Claims

- Context window compression during long multi-turn AI coding sessions degrades context quality, leading to hallucinated test claims in generated pull requests.
- Deterministic graph extraction of execution subgraphs allows smaller, cheaper LLMs (e.g., Haiku) to review PRs with equal or better precision than unguided top-tier models.
- Using an embedded graph database (Relate) to generate focused evidence briefs reduces overall per-PR LLM drafting costs by 38% to 41% while increasing final PR quality scores.

## Terms & Concepts

- **Tracetoon**: An open-source tool for coding agents that captures agent execution traces to construct verified PR descriptions and illustrative comic summaries.
- **Relate**: An in-process, embedded graph database written in Rust and WebAssembly by Neo4j, designed to store and query AI agent context locally using Cypher.
- **Evidence Graph**: A graph database schema mapping execution provenance, linking requests, code edits, rationales, test receipts, and shell logs.
- **Neighborhood Traversal**: A graph query technique that extracts connected facts immediately surrounding a node (such as a specific edit or command) to form a focused LLM context brief.
- **Louvain Algorithm**: A community detection graph algorithm used to cluster related nodes within an execution graph for context extraction.

## Candidate Topics

- Pull Request Review Automation
- AI Agent Observability
- Embedded Graph Databases
- Rust WebAssembly Tools
- LLM Token Cost Optimization
- Agentic Software Engineering
