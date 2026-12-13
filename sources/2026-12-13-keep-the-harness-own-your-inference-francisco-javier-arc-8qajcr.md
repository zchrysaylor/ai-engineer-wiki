---
videoId: "8qaJcrhTraA"
title: "Keep the Harness, Own Your Inference — Francisco Javier Arceo, Baseten"
channel: "AI Engineer"
published: 2026-12-13
speakers:
  - "Francisco Javier Arceo (Forward Deployed Engineer, Baseten; Maintainer, vLLM Agentic API)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=8qaJcrhTraA"
---

# Keep the Harness, Own Your Inference — Francisco Javier Arceo, Baseten[^source]

[^source]: Francisco Javier Arceo (Forward Deployed Engineer, Baseten; Maintainer, vLLM Agentic API), "Keep the Harness, Own Your Inference — Francisco Javier Arceo, Baseten," AI Engineer (AI Engineer Code Summit), 2026-12-13, YouTube video, https://www.youtube.com/watch?v=8qaJcrhTraA.

## Summary

Francisco Javier Arceo presents a vision and open-source solution for decentralizing AI coding harnesses and agentic runtimes. While popular coding interfaces (such as OpenAI Codex or Claude Code) offer polished local experiences, they rely on opaque, stateful server-side APIs that execute tool calls, manage conversation state, and perform context compaction behind closed doors. Arceo argues that open source requires owning the inference layer, allowing developers to swap commercial APIs with open-weight models and self-hosted infrastructure.

To bridge this gap, Arceo introduces the vLLM Agentic API—an open-source, server-side agentic implementation compatible with OpenAI Responses and Anthropic Messages protocols. The talk details the internal mechanics of server-side agent loops, including state rehydration, prompt/KV-caching, auto-compaction, server-side tool execution (such as vector file search and sandboxed containers), and disaggregated prefill/decode routing across Kubernetes fleets (using llm-d and vLLM). Finally, Arceo explores the future of multi-agent swarms leveraging shared-prefix prompt caching.

## Introduction: Open Source, Harnesses, and Owning Inference

- ([00:00](https://youtu.be/8qaJcrhTraA)) Introduces the talk title 'Keep the Harness, Own Your Inference: What happens between the harness and inference?' and emphasizes that open-source AI is essential for developer freedom and autonomy.
- ([01:05](https://youtu.be/8qaJcrhTraA?t=65)) Stresses that developers should not have to trust proprietary APIs for their core software development workflows, highlighting the need to fine-tune, modify, and host open weights on self-owned infrastructure.

## Demystifying the Harness-to-Server Loop

- ([01:50](https://youtu.be/8qaJcrhTraA?t=110)) Walks through a standard coding harness interaction: a user submits a prompt ('Fix this bug'), the client harness sends instructions to the API, the server model generates tool calls or patches, and the client executes the diffs locally.
- ([02:30](https://youtu.be/8qaJcrhTraA?t=150)) Explains how stateful server APIs (such as OpenAI's Responses API or Anthropic's Messages Threads) optimize network latency by transferring only the marginal turn payload over WebSockets while preserving context state on the server.
- ([03:50](https://youtu.be/8qaJcrhTraA?t=230)) Highlights how server-side state retention enables efficient prompt caching, KV-cache reuse, and reduced compute overhead across iterative agent turns.

## Why Open the Server Machinery?

- ([04:50](https://youtu.be/8qaJcrhTraA?t=290)) Argues that the middle server layer between client harnesses and LLM weights is currently opaque, creating a critical need for open-source agentic server research.
- ([05:18](https://youtu.be/8qaJcrhTraA?t=318)) Outlines four key imperatives for opening agentic server machinery: tracing work (observability and telemetry), enforcing guardrails/sandboxing (e.g., OpenShell), investigating failure modes, and enabling research into future agent architectures.

## Demonstrating vLLM Agentic API with Open Weights

- ([05:54](https://youtu.be/8qaJcrhTraA?t=354)) Introduces the vLLM Agentic API project, an open-source server designed to power coding harnesses like Claude Code and Codex CLI using self-hosted open-weight models (e.g., Qwen 2.5/3 Flash).
- ([07:10](https://youtu.be/8qaJcrhTraA?t=430)) Demonstrates server-side tool calling using a Qwen model running on a SPARK DGX node (128 GB unified memory), executing a web search via the You.com API to fetch information beyond the model's pre-training knowledge cutoff.

## Architecture of an Agentic Server System

- ([09:08](https://youtu.be/8qaJcrhTraA?t=548)) Deconstructs the agent loop into two distinct runtimes: the Harness Runtime (local workspace reading files, applying patches, running tests) and the Agentic Server (hydrating state, executing server tools, compacting context).
- ([09:50](https://youtu.be/8qaJcrhTraA?t=590)) Presents a complete system diagram behind the Responses API endpoint, encompassing Conversations API, Compaction API, Files & Vector Stores API (file search/RAG), Containers & Skills API (MCP, sandboxed tool execution), and Inference backend.
- ([11:13](https://youtu.be/8qaJcrhTraA?t=673)) Explains Compaction: an RL-trained context summarization mechanism that replaces long message histories with a compacted context payload (`CMP01`) to prevent context window saturation while preserving critical constraints.
- ([12:20](https://youtu.be/8qaJcrhTraA?t=740)) Covers the Files and Vector Stores API, which offloads RAG pipeline responsibilities (chunking, hybrid keyword/vector search, reranking) from the client to the server.
- ([14:11](https://youtu.be/8qaJcrhTraA?t=851)) Discusses the Skills API and Containers API, which package reusable procedural instructions and code execution environments (e.g., Docker/OpenShell) to support remote Model Context Protocol (MCP) execution.

## The API as the Runtime & Implementation Details

- ([15:37](https://youtu.be/8qaJcrhTraA?t=937)) Summarizes the shift where the API endpoint becomes the complete runtime handling execution, context management, and knowledge retrieval.
- ([16:50](https://youtu.be/8qaJcrhTraA?t=1010)) Shows JSON response examples for standard model outputs, tool execution calls (`call_id`, `type`), and compact context payloads.
- ([18:00](https://youtu.be/8qaJcrhTraA?t=1080)) Illustrates state hydration in action: the client sends a minimalist request containing `response_id`, and the agentic server reconstructs the model input context from its persistent database before issuing the next inference call.
- ([20:30](https://youtu.be/8qaJcrhTraA?t=1230)) Details the technical stack of vLLM Agentic API: supports OpenAI-compatible and Anthropic-compatible API contracts, utilizes SQLite for local setups or PostgreSQL for distributed multi-tenant environments, and integrates with vLLM, SGLang, llm-d, and Dynamo.

## Memory Architecture & Open Retrieval Benchmarks

- ([21:30](https://youtu.be/8qaJcrhTraA?t=1290)) Defines agent memory as a structured system comprising Conversation State, Retrieval (RAG/Vector Stores), and Compaction, rather than a single static feature.
- ([22:50](https://youtu.be/8qaJcrhTraA?t=1370)) Walks through server-side File Search implementation using Milvus for vector storage, uploading document PDFs (e.g., ElasticNet statistical papers), generating embeddings, and automatically injecting retrieved citations into the prompt.
- ([25:00](https://youtu.be/8qaJcrhTraA?t=1500)) Presents benchmark evaluation results comparing vLLM Agentic API file search against OpenAI's proprietary file search on NFCorpus, SciFact, and ArguAna datasets, showing matching retrieval accuracy to three decimal places.

## Live Code Repair Demo & Disaggregated Infrastructure

- ([25:20](https://youtu.be/8qaJcrhTraA?t=1520)) Demonstrates a end-to-end bug fix scenario across three synchronized panes: Codex CLI client, vLLM Agentic API server, and vLLM inference engine streams repairing an ElasticNet penalty function in `penalty.py`.
- ([28:10](https://youtu.be/8qaJcrhTraA?t=1690)) Analyzes context window dynamics during long-running agent tasks, contrasting active context saturation with periodic compaction checkpoints.
- ([30:00](https://youtu.be/8qaJcrhTraA?t=1800)) Explains scaling from a single GPU machine to a multi-node Kubernetes cluster using `llm-d`, separating CPU-bound agent logic (state hydration, tool calls) from GPU compute by using disaggregated prefill and decode pools to maximize GPU utilization.

## Agent Swarms & Shared-Prefix Prompt Caching

- ([32:30](https://youtu.be/8qaJcrhTraA?t=1950)) Looks ahead to agent swarms (e.g., running thousands of parallel agents to explore complex reasoning paths or code candidates, as seen in frontier lab benchmarks).
- ([34:40](https://youtu.be/8qaJcrhTraA?t=2080)) Shows how parallel agent swarms heavily benefit from shared-prefix prompt caching, allowing hundreds of concurrent agents branching off a common context checkpoint to share prefill compute cost.
- ([36:10](https://youtu.be/8qaJcrhTraA?t=2170)) Concludes with a live terminal demonstration of Codex CLI submitting an ASCII art drawing prompt to a local vLLM Agentic API instance backed by SQLite and vLLM.

## Key Claims

- Open source AI requires developers to own the inference and server orchestration layer, not just local client harnesses.
- Proprietary API providers rely on stateful server-side architectures (e.g., OpenAI Responses API, Anthropic Messages Threads) to handle context hydration, auto-compaction, and tool execution off the client.
- Open-source agentic servers allow CPU-bound orchestration tasks (database state hydration, file search, tool routing) to be decoupled from expensive GPU inference compute.
- vLLM Agentic API achieves matching retrieval performance (to three decimal places) compared to OpenAI's proprietary File Search API across standard benchmarks like NFCorpus, SciFact, and ArguAna.
- Shared-prefix KV caching is critical for cost-effective agent swarms, enabling thousands of parallel sub-agents to branch off a single prefilled context checkpoint.

## Terms & Concepts

- **Harness**: The client-side UI or CLI tool (e.g., Codex CLI, Claude Code) that manages local file systems, applies code patches, runs tests, and interacts with the user.
- **vLLM Agentic API**: An open-source, server-side agentic middleware that implements OpenAI Responses and Anthropic Messages protocols, offering state management, compaction, vector file search, and tool execution for open-weight models.
- **Responses API**: A stateful API specification introduced by OpenAI that accepts minimal turn payloads (`response_id`) and manages prompt context, tool execution, and caching on the server.
- **Compaction**: An automated, RL-driven context compression technique that summarizes long conversation histories while preserving critical task goals, constraints, and unfulfilled work.
- **Disaggregated Serving**: An inference infrastructure architecture that separates prefill (prompt processing) GPU nodes from decode (token generation) GPU nodes, routed via intelligent load balancers like llm-d.
- **Shared-Prefix Prefill**: A prompt-caching technique where multiple parallel inference requests share identical initial prompt context, avoiding redundant prefill computation across agent swarms.

## Candidate Topics

- vLLM Agentic API
- OpenAI Responses API Protocol
- Agent Infrastructure
- Context Window Compaction
- Disaggregated Inference Serving
- Agent Swarms
- Server-Side Tool Execution
- Prompt Caching and KV-Cache Reuse
