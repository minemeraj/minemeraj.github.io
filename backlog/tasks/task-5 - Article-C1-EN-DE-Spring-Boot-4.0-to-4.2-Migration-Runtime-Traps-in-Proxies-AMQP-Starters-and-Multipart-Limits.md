---
id: TASK-5
title: >-
  Article C1 (EN/DE): Spring Boot 4.0 to 4.2 Migration: Runtime Traps in
  Proxies, AMQP Starters, and Multipart Limits
status: To Do
assignee: []
created_date: '2026-12-26 11:39'
updated_date: '2026-12-26 13:01'
labels:
  - article
  - en
  - de
  - spring-boot
  - upgrade
milestone: m-5
dependencies:
  - TASK-1
documentation:
  - doc-4
  - doc-1
  - doc-15
priority: high
type: docs
ordinal: 5000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Roadmap: doc-4 (Niche Article Roadmap 2027), brief C1, priority P1. Workflow: doc-1 (Article Workflow).

- Working slug: `spring-boot-4-0-to-4-2-migration-traps`
- German title: "Spring Boot 4.0 auf 4.2 migrieren: Laufzeitfallen bei Proxies, AMQP-Startern und Multipart-Limits"
- Search target: primary `spring boot 4.2 migration`; secondary
  `spring boot 4.1 migration`, `spring boot 4.0 end of life`,
  `spring boot forwarded headers`, `spring boot rabbitmq amqp starter`
- Reader: a team already on Spring Boot 4.0 or 4.1 with a reverse proxy,
  RabbitMQ or AMQP, and file uploads. The upgrade compiles, but behavior changes
  at runtime.
- Pain evidence: the upgrade is time-bound, and Spring Boot 4.2 release notes
  list real breaking changes that a normal compile or unit test suite can miss.
- Unique thesis: a 4.0 to 4.2 upgrade is not a version-number bump. Four
  runtime surfaces need explicit tests before rollout: forwarded headers, AMQP
  starters, multipart limits, and REST test/client behavior.
- Required artifact: Lab A tags `boot-4.0.x` and `boot-4.2.x`. The service uses
  a proxy header path, RabbitMQ starter, and multipart endpoint. CI shows the
  old configuration failing after the upgrade and the corrected configuration
  passing.
- Verify from official release notes at draft time:
  - Spring Boot 4.1 release notes: removed 4.0 deprecations, `-DskipTests` and
    AOT behavior, jOOQ Java 21 requirement, Derby and layertools changes.
  - Spring Boot 4.2 release notes: forwarded header properties under
    `server.request.header.forwarded`, deprecated `RestTemplate` support in
    favor of `RestClient`, RabbitMQ starter rename from
    `spring-boot-starter-amqp` to `spring-boot-starter-rabbitmq`, WebFlux
    multipart defaults, buildpack builder change, embedded LDAP SSL bundle
    requirement.
  - Confirm column names, defaults, and exact property keys in the pinned
    source release.
- Proposed H2 sections:
  1. "What changes after Spring Boot 4.0"
  2. "Forwarded headers and proxy defaults"
  3. "RabbitMQ and the AMQP starter split"
  4. "Multipart limits and deprecated REST test clients"
  5. "Upgrade sequence, tests, and rollback evidence"
  6. "References"
- Artifact checks: CI matrix on supported Java versions, a test that fails on
  the old proxy configuration, a test that proves the selected AMQP starter,
  and a multipart test at the new limit.
- Overlap guard: the existing `spring-boot-4-migration-checklist` covers 3.5 to
  4.x. This article starts at 4.0 and covers only runtime changes from 4.1 and
  4.2.
- Links: `/blog/spring-boot-4-migration-checklist`,
  `/blog/spring-boot-production-readiness-checklist`, `/consulting`.
- Kill criterion: if Lab A cannot reproduce at least three release-note changes
  on a real upgrade path, fold the findings into the existing migration article
  instead.
- Effort: medium. Priority: first.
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
