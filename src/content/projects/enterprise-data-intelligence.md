---
title: Enterprise Data Catalog & Self-Service Analytics
summary: Built a company-wide catalog linking metrics to their sources. By the August interim count, the analytics platform had 6.3× as many monthly active users as in March, with an 81% drop in average response time.
category: Enterprise AI
period: 'Jan 2026 to Present'
role: 'Analytics Engineer · Data modeling, knowledge management, AI evaluation'
organization: 'Kakao Mobility'
stack: ['Python', 'SQL', 'Data Lineage', 'Ontology', 'RAG', 'MCP']
cover: '../../assets/projects/enterprise-data-catalog-en.png'
coverAlt: 'Catalog and lineage diagram with illustrative data'
tint: tint-1
mark: DI
featured: true
order: 70
---

## Problem

**Why can two teams draw different conclusions from the same metric?** Consider a fictional reading app. Opening a book and finishing a chapter are both plausible ways to define a reader. The right choice depends on whether the team wants to understand discovery or sustained reading.

When that choice lives only in an analyst’s memory, the next team has to reconstruct it. I wanted colleagues to see **when a previous definition fits their question and why**.

## Approach

- **Start with the decision.** I asked business teams what they would do differently depending on the result. We chose the metric and comparison group together.
- **Connect meaning to evidence.** I modeled relationships between business terms and metrics in an ontology and used lineage to show how each metric was calculated from its sources.
- **Update the catalog after each analysis.** I reviewed exceptions with domain experts and recorded the reasoning and conditions that would help another team decide whether to apply them.

## Result

- By the August 2026 interim count, **monthly active users reached 6.3× the March level** and **average response time fell 81%**. **P90 response time fell 82%**, showing that slower requests also improved.

- **Shared knowledge across teams.** I launched a company-wide catalog where teams can trace a metric to its source and check the reasoning behind earlier analyses.
- **Improved AI answers.** We compared responses to the same questions with and without reviewed domain knowledge. Practitioners more often preferred the answers that used that knowledge.

## What I’m working toward

I want every analysis to make clear which decision it supports and what would change the conclusion. When another team tests those assumptions in a new setting, I want their findings to become part of the shared record.
