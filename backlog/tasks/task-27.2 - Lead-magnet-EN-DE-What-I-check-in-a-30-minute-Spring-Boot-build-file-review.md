---
id: TASK-27.2
title: 'Lead magnet (EN/DE): What I check in a 30-minute Spring Boot build-file review'
status: To Do
assignee: []
created_date: '2026-12-26 11:52'
updated_date: '2026-12-26 13:03'
labels:
  - article
  - en
  - de
  - lead-magnet
  - spring-boot
  - upgrade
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
priority: low
type: docs
ordinal: 32000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Optional lead magnet for flagship build order #1 under TASK-27. It supports the free build-file check CTA without duplicating the 4.x checklist or the upgrade case study.

Deliverable: concise EN/DE article with a sanitized sample report showing what a 30-minute build-file review can and cannot cover.

Required:
- Input: pom.xml or build.gradle, Java version, Spring Boot version, support status, upgrade path, and risks.
- Sanitized sample report based on real Lab D / flagship build files; remove private data and secrets.
- Verified spring.io support dates with source link and as-of date.
- No price shown. Copy says the price is fixed and agreed after the check.
- Primary CTA wording: "Book a free 30-minute build-file check" / "Kostenlosen 30-Minuten-Check anfragen". Scope limit: a one-page reply, not a full audit; no promise of zero vulnerabilities.

Overlap guard: do not repeat /blog/spring-boot-4-migration-checklist, /blog/openrewrite-ai-spring-boot-upgrade, or the upgrade case study evidence. Show the review process and sample output.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A sanitized sample report from real Lab D / flagship build files is attached to the article or project evidence; no secrets or private data remain.
- [ ] #2 Every version, command, behavior, and primary-source claim is verified and recorded; versions are pinned in a tested-with block.
- [ ] #3 English and German article pair is published with matching slug, categories, tags, dates, localized SVG cover, and German internal links under /de/....
- [ ] #4 Article passes doc-1 workflow: TL;DR first, 4-6 H2 sections with H3 only inside H2, exactly 5 genuine FAQs, description about 150-160 characters, at least one foundational internal link plus one restrained next step, and no H1 in Markdown.
- [ ] #5 Claims stay within observed evidence and stated limits; no invented clients, benchmarks, certifications, zero-risk claims, or legal guarantees.
- [ ] #6 CTA uses the approved primary wording and target, shows no price, states the price is fixed and agreed after the check, and states the review is not a full audit or zero-risk guarantee.
- [ ] #7 pnpm check and production build pass; built EN/DE pages, internal links, JSON-LD, hreflang, sitemap, and llms.txt are verified.
- [ ] #8 Post-deploy visibility check follows doc-2 (SEO and AEO Visibility Runbook) and is recorded in doc-11 (AEO Visibility Baseline).
<!-- AC:END -->
