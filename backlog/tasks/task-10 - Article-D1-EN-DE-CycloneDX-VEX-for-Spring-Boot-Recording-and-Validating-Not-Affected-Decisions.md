---
id: TASK-10
title: >-
  Article D1 (EN/DE): CycloneDX VEX for Spring Boot: Recording and Validating
  Not-Affected Decisions
status: To Do
assignee: []
created_date: '2026-12-26 11:39'
updated_date: '2026-12-26 13:02'
labels:
  - article
  - en
  - de
  - cra
  - vex
milestone: m-1
dependencies:
  - TASK-3
documentation:
  - doc-4
  - doc-1
  - doc-15
priority: medium
type: docs
ordinal: 10000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Roadmap: doc-4 (Niche Article Roadmap 2027), brief D1. CRA build order #2 under epic TASK-28. Workflow: doc-1 (Article Workflow).

- Working slug: `cyclonedx-vex-spring-boot`
- German title: "CycloneDX VEX für Spring Boot: Not-affected-Entscheidungen belegen und validieren"
- Search target: primary `cyclonedx vex`; secondary `vex sbom`,
  `vulnerability triage evidence`, `osv scanner vex`
- Reader: a team that already produces a CycloneDX SBOM and an OSV-Scanner
  report, and now needs machine-readable triage decisions for release evidence.
- Pain evidence: the existing CRA cluster covers SBOM generation, scanning,
  `security.txt`, and a 24-hour runbook. Teams still lack a way to record why a
  finding is not affected without leaving a spreadsheet or a scanner ignore
  rule. OSV-Scanner does not natively emit or consume VEX, and CycloneDX VEX has
  its own states and justification values.
- Unique thesis: VEX is an evidence format, not a scanner suppression button.
  Each `not_affected` entry needs a justification, a detail, a timestamp, and
  a link to the component or vulnerability.
- Required artifact:
  - Extend `cra-vulnerability-demo` with one CycloneDX VEX JSON document for a
    recorded finding.
  - Use a valid `analysis.state`, `analysis.justification`, `detail`,
    `firstIssued`, and `lastUpdated`; include at least one `in_triage` or
    `resolved` example only if supported by evidence.
  - Validate with the maintained CycloneDX CLI, using the correct input version
    if needed.
  - Document whether and how Dependency-Track consumes the VEX file. If that
    import is not reproducible, keep the validated VEX file as the artifact and
    state the gap.
- Proposed H2 sections:
  1. "SBOM and scan are inputs, not decisions"
  2. "When a finding is not affected"
  3. "Build the CycloneDX VEX record"
  4. "Validate and attach it to release evidence"
  5. "What VEX does not prove"
  6. "References"
- Verify before drafting: CycloneDX VEX schema and enum values, CycloneDX CLI
  validation command, Dependency-Track VEX behavior, and current OSV-Scanner
  capabilities.
- Overlap guard: `cra-sbom-vulnerability-intake-spring-boot` covers intake,
  scanning, triage, and reporting. This article covers only machine-readable
  VEX evidence for a triage decision.
- Links: `/blog/cra-sbom-vulnerability-intake-spring-boot`,
  `/blog/cra-vulnerability-readiness-demo`,
  `/blog/from-sbom-to-vulnerability-response`, `/consulting`.
- Kill criterion: if the VEX document does not validate and the finding cannot
  be traced back to the SBOM and scan report, do not publish.
- Effort: medium. Build order #2 under epic TASK-28.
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
