---
id: TASK-28.1
title: >-
  Article (EN/DE): CRA 24-Hour Reporting Runbook — Tabletop Exercise for a
  Spring Boot Team
status: To Do
assignee: []
created_date: '2026-12-26 11:52'
updated_date: '2026-12-26 13:03'
labels:
  - article
  - en
  - de
  - cra
  - reporting
  - tabletop
milestone: m-1
dependencies:
  - TASK-3
documentation:
  - doc-4
  - doc-1
  - doc-5
  - doc-15
parent_task_id: TASK-28
priority: medium
type: docs
ordinal: 33000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
CRA reporting-readiness build order #2 under TASK-28. Work from Lab C / TASK-3 artifacts. Workflow: doc-1 (Article Workflow).

Deliver a practical tabletop exercise article for a Spring Boot team preparing to assess and report a vulnerability under CRA reporting-readiness expectations. Technical readiness only: no legal advice and no CRA compliance certification.

Use artifacts from TASK-3: 24-hour reporting runbook, tabletop scenario, blank report, triage workflow, disclosure policy, security.txt, and CycloneDX VEX. Include one realistic synthetic scenario, roles, timeline, evidence handling, the blank report, and what the exercise does not prove.

Overlap guard:
- /blog/cra-sbom-vulnerability-intake-spring-boot covers intake, scanning, triage, and reporting.
- /blog/cra-vulnerability-readiness-demo covers the recorded demo.
- /blog/from-sbom-to-vulnerability-response covers the response workflow.
- This article focuses on the 24-hour reporting tabletop exercise and readiness evidence, linking to those articles instead of repeating them.

Required links: /blog/cra-sbom-vulnerability-intake-spring-boot, /blog/cra-vulnerability-readiness-demo, /blog/from-sbom-to-vulnerability-response, /consulting.

Kill criterion: if the runbook and blank report cannot be traced to Lab C artifacts, keep the article as draft.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Required artifact links to TASK-3 artifacts with commit hash, workflow run URL, and run date where CI evidence applies; the tabletop scenario, runbook, and blank report are real artifacts.
- [ ] #2 Every version, command, behavior, and primary-source claim is verified and recorded; versions are pinned in a tested-with block.
- [ ] #3 English and German article pair is published with matching slug, categories, tags, dates, localized SVG cover, and German internal links under /de/....
- [ ] #4 Article passes doc-1 workflow: TL;DR first, 4-6 H2 sections with H3 only inside H2, exactly 5 genuine FAQs, description about 150-160 characters, at least one foundational internal link plus one restrained next step, and no H1 in Markdown.
- [ ] #5 Claims are limited to technical readiness; the article explicitly states it is not legal advice, not a CRA compliance certification, and not a guarantee of meeting every legal deadline.
- [ ] #6 Overlap guard and kill criterion are honored; related existing articles are updated with links where useful instead of creating near-duplicates.
- [ ] #7 pnpm check and production build pass; built EN/DE pages, internal links, JSON-LD, hreflang, sitemap, and llms.txt are verified.
- [ ] #8 Post-deploy visibility check follows doc-2 (SEO and AEO Visibility Runbook) and is recorded in doc-11 (AEO Visibility Baseline).
<!-- AC:END -->
