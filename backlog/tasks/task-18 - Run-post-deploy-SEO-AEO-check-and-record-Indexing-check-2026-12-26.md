---
id: TASK-18
title: 'Run post-deploy SEO/AEO check and record Indexing check: 2026-12-26'
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
updated_date: '2026-12-26 13:03'
labels:
  - seo
  - aeo
  - operations
  - visibility
milestone: m-3
dependencies: []
references:
  - 'https://shahriarrobbani.com/sitemap-0.xml'
documentation:
  - doc-2
  - doc-11
  - doc-3
priority: high
type: task
ordinal: 18000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The 2026-12-26 deploy (Worker version d6eb88fb-250d-4ba1-982e-0207b5c45ba3, deployed from commit daa3e25 on branch setup-backlog-md) changed the home and consulting pages, Impressum routes, primary CTAs, and Spring Boot support box. Follow doc-2 (SEO and AEO Visibility Runbook) and record results in doc-11 (AEO Visibility Baseline).

Live smoke on deploy day already confirmed 74 sitemap URLs, 200 on changed routes, EN/DE hero/CTA/offers copy, and all five Impressum placeholders. This task covers the remaining indexing workflow: submit IndexNow if needed, confirm Google Search Console and Bing Webmaster Tools sitemap counts, inspect 1-3 priority URLs, and record a dated section `## Indexing check: 2026-12-26` in doc-11.

The earlier Worker version 871badfc-329a-4f1a-a5ef-25ae83a721cb was superseded by the 2026-12-26 deploy that included the Backlog proof-lab epics. Live smoke after the latest deploy confirmed 200 on changed routes and sitemap, EN/DE CTA presence, 74 sitemap URLs, and remaining Impressum placeholders. Record against the latest version in doc-11. The 48-72 hour recheck (TASK-19) targets 2026-12-28 to 2026-12-29.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Technical smoke check result for the 2026-12-26 deploy is recorded in doc-11 with sitemap URL count and key status codes.
- [ ] #2 IndexNow submission status and Google/Bing sitemap counts are recorded; discovery is not reported as indexing.
- [ ] #3 Google and Bing URL Inspection states for 1-3 priority URLs are recorded with the date.
- [ ] #4 Any issue found gets a fix or a next check; the next check date is set 48-72 hours later.
- [ ] #5 doc-11 is updated with `backlog doc update doc-11`, not by editing its markdown file directly.
<!-- AC:END -->
