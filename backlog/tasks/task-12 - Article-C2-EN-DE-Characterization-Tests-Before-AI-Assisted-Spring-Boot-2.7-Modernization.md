---
id: TASK-12
title: >-
  Article C2 (EN/DE): Characterization Tests Before AI-Assisted Spring Boot 2.7
  Modernization
status: To Do
assignee: []
created_date: '2026-12-26 11:39'
updated_date: '2026-12-26 13:02'
labels:
  - article
  - en
  - de
  - legacy-modernization
  - spring-boot
milestone: m-0
dependencies:
  - TASK-4
documentation:
  - doc-4
  - doc-1
  - doc-15
priority: high
type: docs
ordinal: 12000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Roadmap: doc-4 (Niche Article Roadmap 2027), brief C2. Flagship build order #1 under epic TASK-27. Workflow: doc-1 (Article Workflow).

- Working slug: `ai-spring-boot-2-7-modernization-characterization-tests`
- German title: "Characterization-Tests vor der KI-gestützten Modernisierung von Spring Boot 2.7"
- Search target: primary `legacy modernization with ai`; secondary
  `spring boot 2.7 migration`, `ai legacy code refactoring`,
  `legacy modernization agents`
- Reader: a team maintaining a Spring Boot 2.7 service that cannot jump to
  Spring Boot 4.x in one change and wants to use coding agents without losing
  behavior.
- Pain evidence: Sonar 2026 ranks managing technical debt as the top toil task
  (41%), debugging legacy code second (32%), and understanding existing systems
  third (23%). Stack Overflow 2026 reports 69.3% cite plausible-but-wrong AI
  code as a time loss. Search demand for legacy modernization is more commercial
  than informational.
- Unique thesis: AI is useful after the behavior baseline exists. The first job
  is characterization tests, not a rewrite. Agents can propose changes and tests,
  but a reviewer must reject any diff that changes the baseline tests or masks
  a failure.
- Required artifact: Lab D with a Spring Boot 2.7 service, a small test suite,
  and three branches:
  - Baseline with added characterization tests.
  - Agent-assisted upgrade attempt containing one useful change and one
    test-weakening change.
  - Human-reviewed version where the test change is rejected and deterministic
    migration steps use OpenRewrite where applicable.
- Proposed H2 sections:
  1. "Why an agent should not rewrite the service first"
  2. "Build a behavior baseline"
  3. "Split agent tasks into safe and unsafe"
  4. "Worked example: a rejected test-weakening change"
  5. "Upgrade path from 2.7 through 3.x to 4.x"
  6. "References"
- Overlap guard: `spring-boot-2-7-end-of-oss-support` covers support dates and
  the upgrade path. `openrewrite-ai-spring-boot-upgrade` covers deterministic
  recipes. This article covers characterization tests and agent change control.
- Links: `/blog/spring-boot-2-7-end-of-oss-support`,
  `/blog/openrewrite-ai-spring-boot-upgrade`,
  `/blog/spring-boot-4-migration-checklist`, `/consulting`.
- Kill criterion: if the Spring Boot 2.7 lab cannot build reproducibly in CI or
  the characterization tests cannot detect a behavior change, keep it as draft.
- Effort: high. Priority: flagship #1 under epic TASK-27.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Required artifact exists and is linked with commit hash, workflow run URL, and run date where CI evidence applies; it proves the brief's claims.
- [ ] #2 Every version, command, behavior, and primary-source claim is verified and recorded; versions are pinned in a tested-with block.
- [ ] #3 English and German article pair is published with matching slug, categories, tags, dates, localized SVG cover, and German internal links under /de/....
- [ ] #4 Article passes doc-1 workflow: TL;DR first, 4-6 H2 sections with H3 only inside H2, exactly 5 genuine FAQs, description about 150-160 characters, at least one foundational internal link plus one restrained next step, and no H1 in Markdown.
- [ ] #5 Claims stay within observed evidence and stated limits; no invented clients, benchmarks, certifications, zero-risk claims, or legal guarantees.
- [ ] #6 Overlap guard and kill criterion in the brief are honored; related existing articles are updated with links where useful.
- [ ] #7 pnpm check and production build pass; built EN/DE pages, internal links, JSON-LD, hreflang, sitemap, and llms.txt are verified.
- [ ] #8 Post-deploy visibility check follows doc-2 (SEO and AEO Visibility Runbook) and is recorded in doc-11 (AEO Visibility Baseline).
<!-- AC:END -->
