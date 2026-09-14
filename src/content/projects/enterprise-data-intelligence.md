---
title: Enterprise Data Intelligence Platform
summary: Turned tacit business knowledge into reusable data context, connecting domain definitions, business rules, and lineage in a self-service AI platform across Web, MCP, and Slack.
category: Enterprise AI
period: 'Jan 2026 to Present'
role: 'Analytics Engineer · Product, RAG, evaluation'
organization: 'Kakao Mobility'
stack: ['Python', 'LangGraph', 'FastAPI', 'Next.js', 'BigQuery', 'Airflow', 'MCP', 'Langfuse']
cover: '../../assets/projects/enterprise-data-chat-en.png'
coverAlt: 'Query Chat mockup based on the product UI, with English navigation, conversation history, example questions, and composer'
tint: tint-1
mark: DI
featured: true
order: 70
---

## Problem

**Finding a table was only the first step. Understanding how the business uses it still required an expert.**
Metric definitions, status-code meanings, aggregation criteria, and exceptions often lived in
people’s experience, past queries, and scattered documents. A schema could describe a column
without explaining which records should count or why two similar metrics differed.

The goal was to make this **tacit business knowledge explicit, reviewable, and reusable**—so both
people and AI could work from the same business context instead of rediscovering it in each conversation.

## Approach

- **Captured business context through expert input.** Combined service guidelines, terminology,
  reference SQL, and feedback with a knowledge-interview workflow. Domain experts could answer
  targeted questions; their responses and evaluation cases became candidates for review.
- **Connected meaning to physical data.** Used an ontology and glossary layer to organize business
  concepts, definitions, and aliases alongside table and column context. This gave retrieval a
  business vocabulary beyond table-name matching.
- **Made that context inspectable in the web UI.** Built a lineage explorer for upstream/downstream
  relationships and data layers, with table details for column meanings, derivations, and source
  references. Service-level terminology and documentation helped users understand both where
  data came from and what it meant.
- **Kept knowledge improvement reviewable.** Distinguished submitted knowledge candidates from
  reviewed and applied knowledge. Expert corrections and recurring answer gaps fed a workflow
  for improving the shared knowledge base and evaluation cases.
- **Delivered evidence-backed answers in everyday workflows.** Connected this context to RAG
  and natural-language query workflows across Web, MCP, and Slack, with permission checks,
  guarded execution, and visible evidence.
- **Measured quality continuously.** Used a golden evaluation set, scheduled consistency checks,
  product telemetry, and session-level scoring to guide iteration.

## Why business knowledge matters

A question such as “How many completed transactions did we have?” needs more than valid SQL.
It needs an agreed definition of completion, a treatment of cancellations, and a date basis.
These are examples of business decisions that a table schema alone cannot resolve.

**The product connects three kinds of context:** ontology explains the business meaning;
lineage explains the data’s origin and transformations; expert-reviewed knowledge explains
how to interpret and use it. Together, they make an answer easier to inspect and reuse.

## Result

- **Self-service adoption | Reached 151 MAU in August MTD, up from 24 MAU in March.** From Jun 24
  to Aug 22, the product supported 178 active users, 1,621 sessions, and 60.9K requests across
  Web, MCP, and Slack.
- **Speed | Cut average response time from 21.5s to 4.0s, an 81% reduction.** P90 latency also
  fell from 38.6s to 6.8s as usage expanded.
- **Operational quality | Sustained 99.7% Web Trace completion in the latest 30-day window.**
  The team reviewed 2,173 traces through daily telemetry, scheduled audits, and session-level evaluation.
- **Trust by design | Made safeguards visible to users.** Permission-aware RAG, guarded query
  execution, evidence, and lineage are part of the product experience rather than hidden implementation details.
