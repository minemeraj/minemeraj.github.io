---
id: TASK-18
title: 'Run post-deploy SEO/AEO check and record Indexing check: 2026-12-26'
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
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
The 2026-12-26 deploy (Worker version 871badfc-329a-4f1a-a5ef-25ae83a721cb) changed the home and consulting pages, Impressum routes, primary CTAs, and Spring Boot support box. Follow doc-2 (SEO and AEO Visibility Runbook) and record results in doc-11 (AEO Visibility Baseline).

Live smoke on deploy day already confirmed 74 sitemap URLs, 200 on changed routes, EN/DE hero/CTA/offers copy, and all five Impressum placeholders. This task covers the remaining indexing workflow: submit IndexNow if needed, confirm Google Search Console and Bing Webmaster Tools sitemap counts, inspect 1-3 priority URLs, and record a dated section `## Indexing check: 2026-12-26` in doc-11.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Technical smoke check result for the 2026-12-26 deploy is recorded in doc-11 with sitemap URL count and key status codes.
- [ ] #2 IndexNow submission status and Google/Bing sitemap counts are recorded; discovery is not reported as indexing.
- [ ] #3 Google and Bing URL Inspection states for 1-3 priority URLs are recorded with the date.
- [ ] #4 Any issue found gets a fix or a next check; the next check date is set 48-72 hours later.
- [ ] #5 doc-11 is updated with `backlog doc update doc-11`, not by editing its markdown file directly.
<!-- AC:END -->
