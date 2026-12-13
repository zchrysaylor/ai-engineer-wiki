---
title: Agentic Server Runtimes and Open Inference
summary: Architecture of stateful server-side agentic APIs, open-source self-hosted inference runtimes like vLLM Agentic API, disaggregated prefill/decode serving, and shared-prefix KV caching for agent swarms.
tags:
  - agent-infrastructure
  - inference
  - open-source-ai
  - vllm
  - prompt-caching
  - agent-swarms
updated: 2026-12-13
sources:
  - 2026-12-13-keep-the-harness-own-your-inference-francisco-javier-arc-8qajcr.md
---

# Agentic Server Runtimes and Open Inference

## Overview

Modern coding interfaces such as OpenAI Codex CLI and Claude Code provide polished local developer experiences, but rely on opaque, stateful server-side APIs—such as OpenAI's Responses API and Anthropic's Messages Threads—to manage conversation state, execute server-side tools, compact context, and perform prompt caching.[^1] Francisco Javier Arceo of Baseten (maintainer of vLLM Agentic API) argues that open-source AI requires owning not only the client-side [agent harness](./agent-harness-design.md), but also the server orchestration and inference layer underneath it.[^1]

Opening this middle server layer between client harnesses and model weights serves four purposes: tracing work (observability and telemetry), enforcing guardrails and sandboxing (such as OpenShell), investigating failure modes, and enabling open research into agent architectures while allowing developers to fine-tune, modify, and self-host open-weight models.[^1]

## The Two-Runtime Split: Harness vs. Agentic Server

In stateful agent architectures, the API endpoint itself functions as a runtime rather than a stateless text-completion wrapper.[^1] Arceo decomposes the end-to-end agent loop into two distinct runtimes:[^1]

- **Harness Runtime (client-side)**: Manages the local workspace, reads files, applies code patches/diffs, runs tests, and interacts with the user.[^1]
- **Agentic Server (server-side)**: Hydrates persistent conversation state, executes server-side tools, performs retrieval, compacts context windows, and dispatches requests to the inference engine.[^1]

Rather than resending full conversation histories on every turn, stateful APIs allow the client harness to send minimal marginal payloads (such as a `response_id` over WebSockets) while the server reconstructs the full model input context from its persistent database.[^1] Retaining state on the server reduces network latency and enables prompt caching and KV-cache reuse across iterative agent turns.[^1]

## Anatomy of an Agentic Server

Behind a stateful endpoint such as the Responses API sits a modular stack of server-side subsystems:[^1]

- **Conversations API (State Hydration)**: Persists conversation threads in a database and hydrates the full prompt context from a compact client reference (`response_id`) before each inference call.[^1]
- **Compaction API**: An RL-trained context summarization mechanism that replaces long message histories with a compacted context payload (`CMP01`) to prevent context window saturation during long-running tasks while preserving task goals, critical constraints, and unfulfilled work.[^1]
- **Files & Vector Stores API**: Offloads retrieval-augmented generation (RAG) pipelines—including document chunking, embedding generation, hybrid keyword/vector search, reranking, and automatic citation injection—from the client harness to the server.[^1]
- **Containers & Skills API**: Packages reusable procedural instructions (see [Agent Skills](./agent-skills.md)) alongside isolated code execution environments (such as Docker or OpenShell) to support remote Model Context Protocol (MCP) tool execution.[^1]
- **Inference Backend**: Runs open-weight models (such as Qwen 2.5/3 Flash) behind an open serving engine.[^1]

Under this architecture, agent memory is treated not as a single static feature, but as a structured system combining **Conversation State**, **Retrieval (RAG/Vector Stores)**, and **Compaction**.[^1]

## Open-Source Implementation: vLLM Agentic API

The **vLLM Agentic API** is an open-source, server-side agentic middleware designed to power local coding harnesses like Codex CLI and Claude Code with self-hosted open-weight models.[^1] Its technical stack includes:[^1]

- **Protocol compatibility**: Implements both OpenAI Responses and Anthropic Messages API contracts, supporting standard outputs, tool execution calls (`call_id`, `type`), and compacted context payloads.[^1]
- **Pluggable persistence and retrieval**: Uses SQLite for single-node local setups or PostgreSQL for distributed multi-tenant deployments, paired with Milvus for vector storage and server-side File Search.[^1]
- **Inference engine integration**: Connects to vLLM, SGLang, `llm-d`, and Dynamo, supporting setups ranging from single-node machines (such as a SPARK DGX node with 128 GB unified memory) to multi-node Kubernetes fleets.[^1]

On standard retrieval benchmarks (NFCorpus, SciFact, and ArguAna), vLLM Agentic API's Milvus-backed File Search matches OpenAI's proprietary File Search API retrieval accuracy to three decimal places.[^1]

## Disaggregated Serving and Shared-Prefix Caching for Swarms

Separating the agentic server from GPU inference allows teams to decouple CPU-bound orchestration tasks (database state hydration, file search, tool routing) from expensive GPU compute.[^1]

- **Disaggregated prefill and decode**: When scaling from a single GPU node to a multi-node Kubernetes cluster, routing layers such as **`llm-d`** split inference into dedicated **prefill** (prompt processing) and **decode** (token generation) GPU pools to maximize GPU utilization.[^1]
- **Shared-prefix KV caching for agent swarms**: As workloads scale to parallel agent swarms—running hundreds or thousands of concurrent agents to explore complex reasoning paths or code candidates—multiple sub-agents frequently branch off a common context checkpoint.[^1] Shared-prefix prompt caching lets parallel requests reuse the same prefilled KV state rather than recomputing the shared prefix per agent, making large-scale swarms economically viable.[^1]

## Tradeoffs & Architectural Context

- **Proprietary stateful APIs vs. self-hosted agentic servers**: Proprietary API providers increasingly embed state hydration, auto-compaction, retrieval, and tool execution inside closed server-side endpoints such as OpenAI's Responses API and Anthropic's Messages Threads.[^1] Arceo (2026-12-13) argues that developers should keep compatible local client harnesses while replacing opaque proprietary backends with open-source agentic servers and self-hosted open-weight inference, preserving control over observability, guardrails, model fine-tuning, and GPU infrastructure economics (see also [Agent Harness Design](./agent-harness-design.md)).[^1]

[^1]: [Keep the Harness, Own Your Inference — Francisco Javier Arceo, Baseten](../sources/2026-12-13-keep-the-harness-own-your-inference-francisco-javier-arc-8qajcr.md) — Francisco Javier Arceo (Forward Deployed Engineer, Baseten; Maintainer, vLLM Agentic API), 2026-12-13 ([YouTube](https://youtu.be/8qaJcrhTraA)).
