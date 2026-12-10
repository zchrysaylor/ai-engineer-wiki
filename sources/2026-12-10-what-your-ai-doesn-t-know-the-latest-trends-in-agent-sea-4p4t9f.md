---
videoId: "4P4T9fvAsmA"
title: "What Your AI Doesn't Know: The Latest Trends in Agent Searches"
channel: "AI Engineer"
published: 2026-12-10
speakers:
  - "Jeffrey Pinner (CTO, Exa)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=4P4T9fvAsmA"
---

# What Your AI Doesn't Know: The Latest Trends in Agent Searches[^source]

[^source]: Jeffrey Pinner (CTO, Exa), "What Your AI Doesn't Know: The Latest Trends in Agent Searches," AI Engineer (AI Engineer Code Summit), 2026-12-10, YouTube video, https://www.youtube.com/watch?v=4P4T9fvAsmA.

## Summary

Jeffrey Pinner, CTO of Exa, discusses why AI agents require external search capabilities and how traditional keyword search fails modern agent workflows. Frontier AI models suffer from parametric memory cutoffs and represent only a tiny fraction (50T tokens) of the indexed web (510T tokens). Furthermore, real-world tasks in coding, legal analysis, and due diligence demand up-to-date, structured, and deep web knowledge.

To evaluate agent knowledge retrieval, Exa introduced the ATLAS benchmark, which tests agents on entity identification and multi-column attribute enrichment. While closed-book models score only 9% and traditional keyword search scores 28%, Exa's semantic search architecture achieves a 45% ATLAS score (+56% over keyword search) at 28% lower token cost. Exa achieves this by embedding pages and queries into a single vector space, crawling at 1M pages/sec with a 3-minute crawl-to-index latency, integrating walled-off proprietary datasets, and returning token-dense highlighted answers instead of raw HTML pages.

## The Rise of Agentic Web Search and Knowledge Limitations

- ([00:19](https://youtu.be/4P4T9fvAsmA?t=19)) Agent searches on Exa grew 100x in two years, rising from 12.6 million requests/month in October 2024 to 315 million in October 2025 and 1.33 billion in October 2026.
- ([01:05](https://youtu.be/4P4T9fvAsmA?t=65)) Agents and automated systems now generate approximately half of overall web traffic, with ChatGPT handling about one-fifth of Google's search volume.
- ([01:28](https://youtu.be/4P4T9fvAsmA?t=88)) Frontier AI models are inherently out of date by 4 to 8 months by the time they are deployed or replaced, as training cutoffs lag model launches by 2–5 months and new model cycles take 2–3 months.
- ([02:20](https://youtu.be/4P4T9fvAsmA?t=140)) Parametric training datasets cover only a sliver of total human knowledge: a typical frontier model training run uses 50 trillion tokens, compared to 510 trillion tokens on the indexed web and 3,100 trillion tokens across the total web.
- ([03:00](https://youtu.be/4P4T9fvAsmA?t=180)) High-value enterprise tasks (coding changelogs/vulnerabilities, legal precedents/filings, and corporate due diligence) rely heavily on dynamic external knowledge outside static model memory.

## Evaluating Knowledge Retrieval with the ATLAS Benchmark

- ([03:38](https://youtu.be/4P4T9fvAsmA?t=218)) Exa developed the ATLAS benchmark to test agent knowledge by requiring models to find entities matching complex conditions, enrich every table column with factual attributes, and score rows strictly against a golden answer key.
- ([04:40](https://youtu.be/4P4T9fvAsmA?t=280)) Model memory accuracy degrades dramatically over time: models correctly recall ~50% of entity facts prior to 2025, but recall drops below 10% for facts from 2026 after training cutoffs.
- ([05:10](https://youtu.be/4P4T9fvAsmA?t=310)) When evaluated in a closed-book setting without web search, frontier models achieve a baseline ATLAS benchmark score of only 9%.

## Why Traditional Search Fails AI Agents

- ([05:30](https://youtu.be/4P4T9fvAsmA?t=330)) Human web searches average 3 words per query, whereas agent queries on Exa average 12 words (with 10% exceeding 17 words), adding extensive structural constraints, version numbers, dates, and logic conditions.
- ([06:00](https://youtu.be/4P4T9fvAsmA?t=360)) Keyword-based search algorithms fail complex natural language agent prompts (e.g., searching for EV battery dismantling equipment manufacturers founded after 2018 outside the US) by ignoring logical negative constraints and semantic context.
- ([06:40](https://youtu.be/4P4T9fvAsmA?t=400)) High-value web knowledge across news, financial statements, executive profiles, and scientific papers is frequently walled off or paywalled from standard search crawlers.
- ([07:00](https://youtu.be/4P4T9fvAsmA?t=420)) Fetching full web pages inflates token consumption: an agent executing 10 searches and reading 5 raw HTML pages per search consumes ~860,000 tokens per task just to pull a few facts.
- ([07:32](https://youtu.be/4P4T9fvAsmA?t=452)) Equipping agents with standard keyword search improves the ATLAS score from 9% to 28%, but most rows still fail due to missing or inaccurate retrieved context.

## Exa's Semantic Search Engine Architecture and Results

- ([08:00](https://youtu.be/4P4T9fvAsmA?t=480)) Exa parses natural language query intent to surface correct matching entities (such as Hydrovolt in Norway and R3 Robotics in Luxembourg) for complex multi-constraint agent requests.
- ([08:29](https://youtu.be/4P4T9fvAsmA?t=509)) Exa's real-time search pipeline continuously crawls, deduplicates, embeds every web page into a unified vector space, indexes it, and matches incoming embedded queries at up to 1 million pages per second with a 3-minute crawl-to-index latency.
- ([09:00](https://youtu.be/4P4T9fvAsmA?t=540)) Exa extends search coverage beyond the public web (130B+ pages) by unifying a curated Exa Library (50M+ companies, 18M+ people, 100M+ papers) and proprietary partner feeds (Crunchbase, ZoomInfo, Polymarket, Similarweb, Financial Datasets) behind a single unified API.
- ([09:40](https://youtu.be/4P4T9fvAsmA?t=580)) Instead of returning whole web pages, Exa extracts semantic highlights and token-dense answer snippets, reducing token overhead by 16x while maintaining equal extraction accuracy.
- ([10:30](https://youtu.be/4P4T9fvAsmA?t=630)) Combining semantic vector search, unified proprietary data access, and dense highlight extraction elevates the ATLAS score to 45% (+56% over keyword search) while reducing overall token costs by 28%.
- ([11:10](https://youtu.be/4P4T9fvAsmA?t=670)) Pinner concludes that while model reasoning capabilities remain fixed after training, agent performance can be significantly boosted by integrating semantic web search layers.

## Key Claims

- Frontier LLMs are 4 to 8 months out of date by the time they are launched or replaced by subsequent models.
- Parametric model training runs (50T tokens) cover less than 10% of the indexed web (510T tokens) and less than 2% of the overall web (3,100T tokens).
- Agent search queries are fundamentally different from human queries, averaging 12 words versus 3 words for human Google searches.
- Without search, frontier AI models score only 9% on the ATLAS multi-attribute factual enrichment benchmark.
- Replacing raw web page scraping with semantic snippet highlighting yields a 16x reduction in context tokens with no loss in extraction accuracy.
- Exa's semantic retrieval architecture increases agent task benchmark performance to 45% while reducing token cost by 28% relative to keyword search.

## Terms & Concepts

- **Exa**: A search engine designed specifically for AI agents, using vector embeddings and semantic search across public and proprietary web data.
- **ATLAS Benchmark**: A benchmark developed by Exa to evaluate AI agent performance on real-world knowledge retrieval, entity matching, and multi-column tabular data enrichment.
- **Parametric Knowledge**: Knowledge stored internally within the weights of a neural network model, as opposed to external retrieved knowledge.
- **Crawl-to-Index Latency**: The elapsed time between a web crawler discovering a new page and that page becoming searchable in a vector index (3 minutes in Exa's architecture).
- **Exa Connect**: An API integration tier within Exa that surfaces proprietary, paywalled, or non-public data from premium partners directly to AI agents.

## Candidate Topics

- AI Agents
- Retrieval-Augmented Generation (RAG)
- Vector Search Engines
- Semantic Search
- LLM Benchmarking
- ATLAS Benchmark
- Web Crawling and Indexing
- Exa
