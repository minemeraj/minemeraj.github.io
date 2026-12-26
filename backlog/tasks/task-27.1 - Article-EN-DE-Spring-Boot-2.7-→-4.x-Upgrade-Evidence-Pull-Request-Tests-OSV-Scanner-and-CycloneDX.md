---
id: TASK-27.1
title: >-
  Article (EN/DE): Spring Boot 2.7 → 4.x Upgrade Evidence: Pull Request, Tests,
  OSV-Scanner and CycloneDX
status: To Do
assignee: []
created_date: '2026-12-26 11:52'
updated_date: '2026-12-26 13:02'
labels:
  - article
  - en
  - de
  - spring-boot
  - upgrade
  - cve
  - case-study
milestone: m-0
dependencies:
  - TASK-4
references:
  - 'https://spring.io/projects/spring-boot#support'
documentation:
  - doc-4
  - doc-1
  - doc-5
  - doc-15
parent_task_id: TASK-27
priority: high
type: docs
ordinal: 31000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Flagship build order #1 under TASK-27. Workflow: doc-1 (Article Workflow); context: doc-4 and doc-5.

New case study, not another checklist. Use real Lab D / TASK-4 upgrade evidence from the flagship Spring Boot Upgrade + CVE Fix Demo.

Required proof:
- One known vulnerable dependency before the fix and its after state.
- Actual pull request changes, characterization tests, CI run, OSV-Scanner before/after results, CycloneDX SBOM before/after, and remaining risks.
- Real numbers only. Do not claim zero vulnerabilities or universal safety.

Overlap guard:
- /blog/spring-boot-2-7-end-of-oss-support covers support dates and the upgrade path.
- /blog/spring-boot-4-migration-checklist covers checklist items.
- /blog/openrewrite-ai-spring-boot-upgrade covers deterministic recipes.
- This article covers the actual upgrade evidence and decisions and links to those guides instead of repeating them.

Required links: /blog/spring-boot-2-7-end-of-oss-support, /blog/spring-boot-4-migration-checklist, /blog/openrewrite-ai-spring-boot-upgrade, /consulting.

Spring Boot support dates, if mentioned, must come from https://spring.io/projects/spring-boot#support with the source link and as-of date. Keep the primary CTA wording and target aligned with site rules: "Book a free 30-minute build-file check" / "Kostenlosen 30-Minuten-Check anfragen", linking to /contact or /de/contact unless the owner supplies a booking link.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Required artifact links to TASK-4 CI evidence with commit hash, workflow run URL, and run date; it proves the PR, tests, OSV-Scanner before/after, CycloneDX SBOM before/after, and remaining-risks note.
- [ ] #2 Every version, command, behavior, and primary-source claim is verified and recorded; versions are pinned in a tested-with block.
- [ ] #3 English and German article pair is published with matching slug, categories, tags, dates, localized SVG cover, and German internal links under /de/....
- [ ] #4 Article passes doc-1 workflow: TL;DR first, 4-6 H2 sections with H3 only inside H2, exactly 5 genuine FAQs, description about 150-160 characters, at least one foundational internal link plus one restrained next step, and no H1 in Markdown.
- [ ] #5 Claims stay within observed evidence and stated limits; no invented clients, benchmarks, certifications, zero-risk claims, or legal guarantees.
- [ ] #6 Overlap guard and kill criterion are honored; related existing articles are updated with links where useful instead of creating near-duplicates.
- [ ] #7 pnpm check and production build pass; built EN/DE pages, internal links, JSON-LD, hreflang, sitemap, and llms.txt are verified.
- [ ] #8 Post-deploy visibility check follows doc-2 (SEO and AEO Visibility Runbook) and is recorded in doc-11 (AEO Visibility Baseline).
<!-- AC:END -->
