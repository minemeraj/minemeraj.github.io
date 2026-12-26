---
id: TASK-21
title: Re-verify version-sensitive articles and Spring Boot support dates quarterly
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
labels:
  - content
  - maintenance
  - spring-boot
  - cra
milestone: m-3
dependencies: []
documentation:
  - doc-4
  - doc-1
priority: low
type: task
ordinal: 21000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Roadmap measurement requires re-verifying version-sensitive articles every quarter: Spring Boot, Spring AI, MCP security module, CycloneDX, and OSV-Scanner. Spring Boot support dates must come only from the spring.io support table with source link and as-of date; current checked-in rows are as of 2026-12-26. Update an article's `updated` date only after a real review.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Current versions and support dates are rechecked against primary sources for Spring Boot, Spring AI, MCP security module, CycloneDX, and OSV-Scanner.
- [ ] #2 Any changed date, version, command, or claim is updated in the affected EN/DE article pair and verified.
- [ ] #3 Support dates in site content keep the spring.io source link and a new as-of date if changed.
- [ ] #4 pnpm check and production build pass; reviewed articles get an updated date only after real changes.
<!-- AC:END -->
