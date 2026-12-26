---
id: TASK-4
title: >-
  Lab D (Flagship): Build Spring Boot upgrade + CVE fix evidence lab for C2 and
  upgrade case study
status: To Do
assignee: []
created_date: '2026-12-26 11:35'
updated_date: '2026-12-26 21:59'
labels:
  - lab
  - evidence
  - flagship
  - spring-boot
  - upgrade
  - cve
  - legacy-modernization
milestone: m-0
dependencies: []
references:
  - 'https://github.com/shahriarspace/spring-boot-27-modernization-lab'
documentation:
  - doc-4
  - doc-5
  - doc-15
priority: high
type: feature
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Flagship build order #1 under epic TASK-27, extending planned Lab D from doc-4. Reuse/extend the planned Lab D repository; create spring-boot-upgrade-cve-lab only if a documented scope review shows Lab D is too narrow. Do not start a fifth lab casually.

Goal: prove the main Spring Boot Upgrade & CVE Fix offer with a real upgrade and fix.

Required setup:
- Spring Boot 2.7 baseline -> Spring Boot 3.5/4.x upgraded branch; Java 17 -> 21; javax -> jakarta migration; OpenRewrite where applicable; characterization tests.
- One known vulnerable dependency before the fix and the corrected state after the fix. Record a real finding, not an invented one.
- Branch layout: boot-2.7 baseline with characterization tests; upgraded boot-3.5/boot-4.x branch; agent-assisted attempt containing one useful change and one test-weakening change for C2; human-reviewed branch rejecting the test-weakening change and applying deterministic migration steps.
- GitHub Actions CI builds and tests all branches. Local machine has no Java/Maven/Gradle toolchain, so Actions provides tested artifacts.
- Repository decision: keep the planned Lab D repository unless a documented scope review shows why a separate spring-boot-upgrade-cve-lab is required; no fifth lab.

Required artifacts:
- pom.xml (or build file), GitHub Actions workflow, test output, OSV-Scanner before/after results, CycloneDX SBOM before/after, PR checklist, remaining-risks note.
- Real numbers only. Do not claim zero vulnerabilities or universal safety.

Rules:
- Pin Java, Maven, Spring Boot, and tool versions; record evidence as commit hash, workflow run URL, and run date.
- Use existing maintained tools; do not build custom scanners or validators.
- Keep private credentials out; use synthetic fixtures.
- Keep all claims within observed CI evidence.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Lab D flagship repository contains Spring Boot 2.7 baseline -> Spring Boot 3.5/4.x upgrade, Java 17 -> 21, javax -> jakarta, OpenRewrite where applicable, and characterization tests; repo reuse or documented exception is recorded.
- [ ] #2 GitHub Actions CI builds and tests baseline, upgraded, agent-attempt, and human-reviewed branches; JDK and tool versions are pinned; evidence is recorded as commit hash, workflow run URL, and run date.
- [ ] #3 One real known vulnerable dependency is shown before the fix and after remediation with OSV-Scanner before/after results; CycloneDX SBOM before/after artifacts and a remaining-risks note are present; no zero-vulnerability guarantee.
- [ ] #4 C2 branch evidence is complete: agent attempt contains one useful change and one test-weakening change; human-reviewed branch rejects the test-weakening change and applies deterministic migration steps.
- [ ] #5 PR checklist and all required artifacts exist in repository/release evidence; CI evidence is linked from TASK-12 and TASK-27.1.
- [ ] #6 No private credentials or synthetic-only violations exist; no fifth lab exists unless a documented scope decision is recorded.
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Repository decision recorded (2026-12-26): owner confirmed and created `shahriarspace/spring-boot-27-modernization-lab` (public, default branch `main`). Base application: canonical Spring Petclinic at commit `276880edef4c3d1029865d19d6d28e982b9d4d01` (Spring Boot 2.7.3, Maven wrapper, existing tests, Apache-2.0 attribution retained). Keep Lab D as the only flagship lab; no fifth lab. Task remains To Do pending marketing gate and baseline implementation.
<!-- SECTION:NOTES:END -->
