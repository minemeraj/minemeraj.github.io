---
id: TASK-28
title: 'Epic: CRA Reporting-Readiness Evidence Kit'
status: To Do
assignee: []
created_date: '2026-12-26 11:51'
updated_date: '2026-12-26 13:03'
labels:
  - epic
  - cra
  - vex
  - evidence
  - readiness
milestone: m-1
dependencies: []
documentation:
  - doc-4
  - doc-5
  - doc-15
priority: high
type: feature
ordinal: 28000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build order #2. Low effort, high fit with the CRA readiness offer. Extend the existing shahriarspace/cra-vulnerability-demo (Lab C); do not create a new lab or add a new dependency.

Add to Lab C: validated CycloneDX VEX, security.txt, disclosure policy, triage workflow, 24-hour reporting runbook, tabletop exercise scenario plus blank report, short roadmap, and CI validation.

Existing roadmap work in this epic:
- TASK-3: Lab C, extend cra-vulnerability-demo with the reporting-readiness evidence kit.
- TASK-10: Article D1 (EN/DE), CycloneDX VEX for Spring Boot.

New child task in this epic:
- CRA 24-hour reporting runbook: tabletop exercise for a Spring Boot team (EN/DE).

Scope boundary: technical readiness evidence only. No legal advice and no CRA compliance certification.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 TASK-3 completes the Lab C reporting-readiness kit with validated CycloneDX VEX, security.txt, disclosure policy, triage workflow, 24-hour runbook, tabletop scenario, blank report, short roadmap, and CI validation.
- [ ] #2 TASK-10 (D1) and the new CRA 24-hour reporting runbook article are published in EN/DE and link to the Lab C artifacts and existing CRA articles.
- [ ] #3 Existing CRA articles are updated with links to the kit instead of near-duplicate articles where the new evidence belongs there.
- [ ] #4 All artifacts use existing tools and credentials stay out; the kit makes no legal-advice or compliance-certification claim.
<!-- AC:END -->
