---
title: Enterprise Data Catalog & Self-Service Analytics
summary: Built a company-wide data catalog. In the 30 days ending Dec 15, active users grew 21% and average response time fell 47% versus the first 30 days of July. In a pilot, adding domain knowledge raised AI answer scores by 76%.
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

- **30-day active users grew 21% and average response time fell 47%.** We compared July 1 to 30 with November 16 to December 15, 2026. P90 response time fell 35%.

- **Shared knowledge across teams.** I launched a company-wide catalog where teams can trace a metric to its source and check the reasoning behind earlier analyses.
- **AI answer quality scores rose 76%.** In one pilot domain, we evaluated the same questions with and without reviewed knowledge. The figure measures relative improvement in the mean automated rubric score.
- **Average practitioner ratings rose 19%.** In November 2026, practitioners scored both answers in randomized order. Answers grounded in reviewed knowledge received higher ratings.

## What I’m working toward

I want every analysis to make clear which decision it supports and what would change the conclusion. When another team tests those assumptions in a new setting, I want their findings to become part of the shared record.
