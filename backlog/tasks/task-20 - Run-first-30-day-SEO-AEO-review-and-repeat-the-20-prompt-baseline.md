---
id: TASK-20
title: Run first 30-day SEO/AEO review and repeat the 20-prompt baseline
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
labels:
  - seo
  - aeo
  - operations
  - research
milestone: m-3
dependencies: []
documentation:
  - doc-11
  - doc-2
priority: medium
type: task
ordinal: 20000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The AEO Visibility Baseline started 2026-12-25. Its first review checklist says to review after 30 days (around 2027-01-24):

1. Check Search Console queries and pages with impressions.
2. Check Bing AI Performance and the Google generative AI report if populated.
3. Check Cloudflare Web Analytics referrers for AI assistants.
4. Check AI Crawl Control for crawler coverage and blocked requests.
5. Repeat the 20 prompts from doc-11 and compare mention and citation rates with the first external baseline (HubSpot AI Search Grader on 2026-12-25: 27/100 ChatGPT-backed, 30/100 Google-backed).
6. Pick one low-cost tracker only if manual tracking becomes too slow.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Search Console, Bing AI Performance, Google generative AI report if populated, Cloudflare Web Analytics, and AI Crawl Control findings are recorded.
- [ ] #2 The 20 fixed prompts are rerun without brand names, and mention/citation results are compared with the baseline.
- [ ] #3 A dated review section is added to doc-11 through `backlog doc update doc-11`.
- [ ] #4 Next actions and the next review date are recorded; no tracker is purchased without an owner decision.
<!-- AC:END -->
