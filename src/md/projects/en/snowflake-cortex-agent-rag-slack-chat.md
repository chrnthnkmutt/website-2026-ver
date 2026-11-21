---
title: Snowflake Cortex Agent RAG Slack Chat
year: "2025"
order: 1
role: AI engineering
stack: [Snowflake Cortex, Python, Snowpark, Slack Bolt]
tags: [rag, ai-agents, snowflake]
summary: A Retrieval-Augmented Generation assistant on Snowflake Cortex AI, answering questions right inside Slack.
cover: /images/projects/snowflake-cortex.png
repo: https://github.com/chrnthnkmutt/Snowflake_CortexAgentRAG_SlackChat
---

This project implements an intelligent **Retrieval-Augmented Generation (RAG)** system powered by Snowflake Cortex AI and integrated with Slack for conversational interactions. The system combines advanced vector search, intelligent question routing, data analytics, and visualization capabilities to deliver AI-powered assistance through a seamless chat interface.

## What's inside

- Cortex Agents and Cortex Search, with `VECTOR_COSINE_SIMILARITY` for retrieval
- `voyage-multilingual-2` embeddings (1024 dimensions)
- Claude 3.5 Sonnet as the language model
- Slack Bolt for Python in Socket Mode, with JWT key-pair authentication to Snowflake
- Automatic chart generation for analytics questions
