---
videoId: "ENfIOhcxbWg"
title: "Build a Personal Agent with Exa Search"
channel: "AI Engineer"
published: 2026-12-17
speakers:
  - "Jakub Hojsan (Exa)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=ENfIOhcxbWg"
---

# Build a Personal Agent with Exa Search[^source]

[^source]: Jakub Hojsan (Exa), "Build a Personal Agent with Exa Search," AI Engineer (AI Engineer Code Summit), 2026-12-17, YouTube video, https://www.youtube.com/watch?v=ENfIOhcxbWg.

## Summary

This workshop demonstrates how to build an open-source, full-stack personal AI agent running locally on a laptop, complete with search, memory, browser automation, and SMS/iMessage integrations. Jakub Hojsan, Forward Deployed Engineering Lead at Exa, walks through the reference architecture of modern personal agents like Grokbot, Instinct, and Muse, detailing how Exa's neural search engine powers real-time web retrieval for autonomous AI workflows.

The session covers combining Exa's search API and highlights feature with OpenRouter for model inference (Qwen), Mem0 for persistent context and preference tracking, Kernel for dynamic browser automation, and Linq/Telegram for messaging interfaces. Participants follow a hands-on coding flow using Model Context Protocol (MCP) and terminal prompts to incrementally assemble an agent capable of executing complex web tasks, returning rich UI cards, sending voice notes, and executing proactive notifications.

## Introduction & Reference Architecture for Personal Agents

- ([00:30](https://youtu.be/ENfIOhcxbWg?t=30)) Jakub introduces the workshop focusing on building an open-source personal agent equipped with search, memory, browser automation, and messaging interfaces.
- ([01:10](https://youtu.be/ENfIOhcxbWg?t=70)) Jakub explains his background as the first forward deployed engineer at Exa, joining over a year ago.
- ([02:00](https://youtu.be/ENfIOhcxbWg?t=120)) Instructions are provided for setting up the local workspace by cloning `https://github.com/jakubhojsan/aie-code-personal-agent.git` and setting up Node.js v26.12.1+ via `nvm` and `npm ci`.
- ([07:09](https://youtu.be/ENfIOhcxbWg?t=429)) Exa is presented as an independent web index designed specifically for AI agents, indexing >100 billion web pages, tracking over 2 trillion URLs, and crawling tens of billions of pages daily.
- ([08:30](https://youtu.be/ENfIOhcxbWg?t=510)) The core technical components of a modern personal agent comprise ~80% standard infrastructure (memory, LLM inference, neural web search, and headless browser use) and ~20% proactive decision logic.

## Exa API Capabilities & Highlights Engine

- ([10:20](https://youtu.be/ENfIOhcxbWg?t=620)) The `/search` endpoint takes natural-language queries and returns ranked source URLs along with relevant page passages.
- ([11:00](https://youtu.be/ENfIOhcxbWg?t=660)) The `/contents` endpoint allows scraping and parsing readable text content, highlights, or summaries from a given array of target URLs.
- ([11:48](https://youtu.be/ENfIOhcxbWg?t=708)) The `/agent/runs` endpoint provides asynchronous deep research capabilities, taking an objective and an output JSON schema to perform iterative multi-step searches.
- ([12:50](https://youtu.be/ENfIOhcxbWg?t=770)) The `/monitors` endpoint enables subscription-based web monitoring to trigger webhooks when targeted topics or company fields change.
- ([13:38](https://youtu.be/ENfIOhcxbWg?t=818)) Exa Highlights uses extractive ML models to pull dense, high-relevance text snippets directly from raw web pages, minimizing LLM token consumption while avoiding hallucinated summaries.
- ([15:40](https://youtu.be/ENfIOhcxbWg?t=940)) Exa Connect integrates third-party data providers (e.g., Crunchbase, ZoomInfo, Similarweb, Financial Datasets, OpenAlex) directly into the agent search index.

## Component Stack & System Architecture

- ([17:20](https://youtu.be/ENfIOhcxbWg?t=1040)) System architecture diagram: Messages flow from Linq (iMessage/RCS) to the central Model engine (Qwen via OpenRouter), connected to Memory (Mem0), Search (Exa Search API), and Browser Automation (Kernel).
- ([18:00](https://youtu.be/ENfIOhcxbWg?t=1080)) Local execution layout: The agent loop, conversation history, and Mem0 storage run locally on the user laptop, connecting via HTTPS/tunneling to hosted APIs for inference, search, browsing, and messaging.
- ([18:35](https://youtu.be/ENfIOhcxbWg?t=1115)) Workshop execution strategy: Developers use Exa MCP (`exa.ai/mcp`) within coding assistants like Cursor/Codex to pull documentation and generate implementation code step-by-step.

## Hands-On Integration Walkthrough

- ([21:00](https://youtu.be/ENfIOhcxbWg?t=1260)) Step 1 (Inference): Configure OpenRouter API key (`OPENROUTER_API_KEY`) and test base LLM response generation via `npm run starterchat`.
- ([31:00](https://youtu.be/ENfIOhcxbWg?t=1860)) Step 2 (Search Integration): Integrate Exa Search API (`EXA_API_KEY`) into `starter/integrations.ts` using Exa highlights and search parameters (`numResults: 5`).
- ([34:40](https://youtu.be/ENfIOhcxbWg?t=2080)) Step 3 (Browser Automation): Connect Kernel (`kernel.sh`) browser service to handle dynamic JavaScript rendering when raw HTTP scraping is insufficient.
- ([38:00](https://youtu.be/ENfIOhcxbWg?t=2280)) Step 4 (Persistent Memory): Wire up Mem0 (`mem0.ai`) with Qwen embeddings to save user preferences across session restarts.
- ([50:10](https://youtu.be/ENfIOhcxbWg?t=3010)) Step 5 (Messaging Tunnels & Webhooks): Expose local webhooks using `ngrok http 3400` and link to Linq messaging API (`LINQ_API_KEY`) or Telegram bot tokens.

## Advanced Personal Agent Features & Proactive Logic

- ([57:40](https://youtu.be/ENfIOhcxbWg?t=3460)) Rich Media Cards: Explains how formatting URLs into Open Graph (OG) meta cards renders native interactive UI elements (like live weather cards) inside iMessage.
- ([58:50](https://youtu.be/ENfIOhcxbWg?t=3530)) User Experience Delights: Implementing immediate emoji reaction feedback, simulated typing indicator bubbles while the agent processes async tool calls, and text-to-speech voice notes via OpenRouter TTS.
- ([60:10](https://youtu.be/ENfIOhcxbWg?t=3610)) Proactive Agent Notifications: Explains how an agent can periodically poll Google Calendar or Gmail via OAuth, evaluate context against Mem0 user preferences, and dispatch proactive alerts over SMS/iMessage.

## Key Claims

- Over 80% of a personal AI agent's functional stack consists of boilerplate components (LLM, search API, persistent memory, browser automation), making simple open-source assemblies highly competitive with commercial agents.
- Extractive neural highlights from search engines significantly outperform generative LLM summaries by reducing context token overhead and eliminating summarization hallucinations.
- Standard Google search queries perform poorly inside autonomous AI agent loops compared to semantically-weighted natural language neural queries.

## Terms & Concepts

- **Exa Search API**: A neural web search engine designed for AI agents that indexes over 100 billion pages and provides natural language search, full contents extraction, and passage highlights.
- **Exa Highlights**: An extractive ML feature within Exa that parses search results to pull out key text passages directly relevant to the user query without using LLM summarization.
- **Mem0**: An open-source memory layer for AI agents that manages long-term user preferences, conversation history, and contextual recall using vector embeddings.
- **Kernel**: A managed browser automation infrastructure platform (kernel.sh) used by agents to execute dynamic JavaScript, interact with DOM elements, and bypass anti-bot scrapers.
- **Linq**: A messaging API service enabling backend applications and AI agents to send and receive native iMessage, RCS, and SMS communications.
- **Model Context Protocol (MCP)**: An open standard enabling AI assistants and coding agents to connect seamlessly to external tools, documentation servers, and APIs.

## Candidate Topics

- AI Agents
- Exa Search API
- Model Context Protocol
- Mem0
- Browser Automation
- Neural Web Search
- Personal AI Assistants
