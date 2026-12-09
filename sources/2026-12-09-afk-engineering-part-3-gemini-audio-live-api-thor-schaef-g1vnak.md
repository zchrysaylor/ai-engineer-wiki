---
videoId: "G1vNAkHrKIQ"
title: "AFK Engineering (Part 3): Gemini Audio & Live API — Thor Schaeff, Google DeepMind"
channel: "AI Engineer"
published: 2026-12-09
speakers:
  - "Thor Schaeff (Developer Experience, Google DeepMind)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=G1vNAkHrKIQ"
---

# AFK Engineering (Part 3): Gemini Audio & Live API — Thor Schaeff, Google DeepMind[^source]

[^source]: Thor Schaeff (Developer Experience, Google DeepMind), "AFK Engineering (Part 3): Gemini Audio & Live API — Thor Schaeff, Google DeepMind," AI Engineer (AI Engineer Code Summit), 2026-12-09, YouTube video, https://www.youtube.com/watch?v=G1vNAkHrKIQ.

## Summary

Thor Schaeff, Developer Experience lead at Google DeepMind, presents an overview of Gemini Audio capabilities, focusing on Speech Understanding, Speech Generation, Real-Time Audio APIs, and AI Music Generation. He demonstrates how multimodal Gemini models allow developers to build voice-driven agents and applications beyond traditional text interfaces.

Key highlights include live demonstrations of Gemini 3.5 Transcribe with Smart Transcription, Gemini 3.8 Flash TTS for custom voice design, and the stateful WebSocket Gemini Live API supporting Gemini 3.8 Live Extended Thinking. Schaeff also showcases the Lyria 3.5 model powering a Live Jukebox DJ agent and discusses the tradeoffs between cascaded voice pipelines and native multimodal real-time audio models.

## Introduction & Gemini Audio Ecosystem Overview

- ([00:12](https://youtu.be/G1vNAkHrKIQ?t=12)) Thor Schaeff introduces his focus on developer experience for Gemini Audio at Google DeepMind, spanning audio understanding, speech generation, translation, and generative music.
- ([00:30](https://youtu.be/G1vNAkHrKIQ?t=30)) The Gemini Audio suite encompasses several specialized models: Gemini 3.5 Transcribe (Live and Smart Transcription), Gemini 3.5 Live Translate (Speech-to-Speech translation), Gemini 3.8 Flash TTS (Voice Design, Voice Replication, 2000+ voices, 100+ languages), Gemini 3.8 Live (Multimodal WebSocket, Extended Thinking), and Lyria 3.5 (Generative Music composition, mixing, mastering).
- ([01:23](https://youtu.be/G1vNAkHrKIQ?t=83)) Multimodality in Gemini allows models to reason natively over raw audio, vision, video, and text simultaneously, enabling detection of vocal emotion, local dialects, and overlapping speakers.
- ([02:30](https://youtu.be/G1vNAkHrKIQ?t=150)) Encourages developers to shift beyond text input and integrate voice control into remote AI agents, arguing that voice interaction creates far more natural user experiences.

## Audio Understanding & Gemini 3.5 Transcribe

- ([03:30](https://youtu.be/G1vNAkHrKIQ?t=210)) Gemini 3.5 Transcribe introduces two distinct operating modes: Verbatim Mode (exact transcript of spoken words including stutters and corrections) and Smart Transcription (real-time intent extraction and corrected final output).
- ([05:01](https://youtu.be/G1vNAkHrKIQ?t=301)) Schaeff demonstrates a coffee order demo where he repeatedly corrects his order orally. Verbatim Mode captures every word ('large coffee... actually a latte... with soy milk... no almond milk... iced... actually hot'), whereas Smart Transcription instantly resolves the intent to 'a large hot latte with almond milk'.
- ([06:29](https://youtu.be/G1vNAkHrKIQ?t=389)) Developers can grant managed agents access to Gemini API credentials and skills to ingest audio files via WhatsApp or Telegram voice notes, transcribe them, and execute downstream agentic workflows.

## Speech Generation: Gemini 3.8 Flash TTS & Custom Voice Design

- ([07:30](https://youtu.be/G1vNAkHrKIQ?t=450)) Google DeepMind introduces Gemini 3.8 Flash TTS and 3.8 Flash-Lite TTS for text-to-speech generation.
- ([08:50](https://youtu.be/G1vNAkHrKIQ?t=530)) Demonstrates benchmark data from Artificial Analysis showing Gemini 3.8 TTS achieving top-tier pronunciation robustness across English, Mexican Spanish, and Japanese.
- ([10:15](https://youtu.be/G1vNAkHrKIQ?t=615)) Walks through Voice Design in Google AI Studio (ai.studio). Developers can generate custom voices from descriptive text prompts specifying age, gender, accent, tone, and pacing.
- ([11:08](https://youtu.be/G1vNAkHrKIQ?t=668)) Schaeff uses voice-to-text to prompt: 'A really high-energy mid-20s female from Buenos Aires with a local Argentine Spanish accent hosting a morning radio show.' AI Studio generates multiple voice candidates and returns a reusable Voice ID tied to the user's API key.
- ([14:20](https://youtu.be/G1vNAkHrKIQ?t=860)) Shows code structure inside Antigravity IDE where an agent uses the custom Voice ID and Gemini API to synthesize spoken voice notes in automated workflows.

## Native Audio & Multimodal Real-Time: Gemini Live API

- ([16:40](https://youtu.be/G1vNAkHrKIQ?t=1000)) Introduces Gemini 3.8 Live and Gemini 3.8 Live Extended Thinking, accessible via the Gemini Live API over stateful WebSockets.
- ([17:15](https://youtu.be/G1vNAkHrKIQ?t=1035)) Architecture comparison: Standard Live API streams text/audio/video bi-directionally. Gemini 3.8 Live Extended Thinking pairs the native audio model with a background reasoning model to handle function calls and complex state tracking without breaking speech latency.
- ([18:00](https://youtu.be/G1vNAkHrKIQ?t=1080)) Shows Artificial Analysis Speech-to-Speech benchmark charts where Gemini 3.8 Live leads in Arena Preference Elo rankings.
- ([19:00](https://youtu.be/G1vNAkHrKIQ?t=1140)) Detailed sequence diagram comparing standard Live API tool calls (synchronous blocking) versus Extended Thinking Live API (background reasoning thread running asynchronously while streaming intermediate thinking tokens to the user).
- ([21:20](https://youtu.be/G1vNAkHrKIQ?t=1280)) Live demonstration of Gemini 3.8 Live in AI Studio via webcam. The model correctly identifies Schaeff's blue shirt and Gemma logo, seamlessly transitions to German to explain Gemma models, and shifts to Mandarin to answer conversational questions.
- ([24:30](https://youtu.be/G1vNAkHrKIQ?t=1470)) Highlights repository `google-gemini/gemini-live-api-examples` for building client-side WebSockets, ephemeral access tokens, and direct tool calling in client applications.

## Generative Music with Lyria 3.5 & Live Jukebox Demo

- ([27:10](https://youtu.be/G1vNAkHrKIQ?t=1630)) Presents the Lyria 3.5 music generation family: Lyria 3 Clip (30-second rapid previews/loops) and Lyria 3.5 (full-length controllable songs with verse, chorus, and custom instrumentation).
- ([27:40](https://youtu.be/G1vNAkHrKIQ?t=1660)) Live Jukebox demo: A conversational radio DJ agent powered by Gemini Live API takes voice requests from the speaker and calls the Lyria API tool to compose music on the fly.
- ([29:00](https://youtu.be/G1vNAkHrKIQ?t=1740)) Schaeff requests 'high-energy Japanese metal about awesome AI engineers in San Francisco'. The DJ acknowledges the request naturally, triggers an asynchronous Lyria job, and plays back the generated track live.

## Q&A Session & Architecture Tradeoffs

- ([32:05](https://youtu.be/G1vNAkHrKIQ?t=1925)) Audience question on API availability: Model access is rolling out via Google AI Studio, Gemini API pay-as-you-go, and Antigravity integrations.
- ([32:35](https://youtu.be/G1vNAkHrKIQ?t=1955)) Audience question on multi-speaker meeting rooms: Schaeff notes Gemini Live API handles multi-speaker identification effectively, allowing agents to track conversations among multiple people in a room.
- ([36:45](https://youtu.be/G1vNAkHrKIQ?t=2205)) Tradeoffs between Cascaded Pipelines (STT -> LLM -> TTS) vs Native End-to-End Multimodal Audio Models:
- ([37:05](https://youtu.be/G1vNAkHrKIQ?t=2225)) Cascades offer superior observability, fine-grained control, modular upgrades, and individual component benchmarking, making them preferred for strict enterprise workloads today.
- ([38:00](https://youtu.be/G1vNAkHrKIQ?t=2280)) Native Multimodal Models excel at conversational fluidity, low latency, full-duplex interruption handling, emotional expression, and understanding hyper-local dialects/slang.

## Key Claims

- Gemini 3.5 Transcribe Smart Transcription can resolve vocal corrections and stuttering in real-time to extract intent directly.
- Gemini 3.8 Live Extended Thinking decouples conversational audio streaming from background reasoning and function calling over WebSocket connections.
- Cascaded voice pipelines remain superior for enterprise governance and observability, whereas native multimodal models provide vastly better conversational latency, tone control, and dialect handling.

## Terms & Concepts

- **Gemini 3.5 Transcribe**: Gemini-native speech transcription model supporting Verbatim Mode and intent-resolving Smart Transcription.
- **Gemini 3.8 Flash TTS**: Google DeepMind text-to-speech model supporting prompt-based Voice Design and voice replication across 100+ languages.
- **Gemini Live API**: Stateful WebSocket API enabling real-time bi-directional streaming of text, audio, and video frames.
- **Lyria 3.5**: Google DeepMind music generation model capable of synthesizing full-length tracks, stems, and multi-genre compositions from text prompts.
- **Smart Transcription**: Transcription mode where Gemini filters mid-sentence spoken corrections and noise to output the final intended meaning.

## Candidate Topics

- Gemini Audio
- Gemini Live API
- Voice Agents
- Text to Speech
- Multimodal AI
- Lyria Music Generation
- Real-time AI Audio
