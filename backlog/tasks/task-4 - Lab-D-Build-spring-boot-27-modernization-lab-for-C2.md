---
id: TASK-4
title: 'Lab D: Build spring-boot-27-modernization-lab for C2'
status: To Do
assignee: []
created_date: '2026-12-26 11:35'
labels:
  - lab
  - evidence
  - legacy-modernization
  - spring-boot
milestone: m-2
dependencies: []
documentation:
  - doc-4
  - doc-5
priority: low
type: feature
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the shared evidence lab for C2 from doc-4 (Niche Article Roadmap 2027).

Repository: `shahriarspace/spring-boot-27-modernization-lab` (new).

Required setup: Spring Boot 2.7 branch with thin tests; characterization tests; CI baseline; upgrade branch. Branches: baseline with added characterization tests; agent-assisted upgrade attempt containing one useful change and one test-weakening change; human-reviewed version where the test-weakening change is rejected and deterministic migration steps use OpenRewrite where applicable.

Pin versions; record evidence as commit hash, workflow run URL, and run date; keep credentials out; do not claim unobserved behavior.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 New repository contains a Spring Boot 2.7 service that builds reproducibly in GitHub Actions.
- [ ] #2 Baseline branch includes characterization tests that detect a behavior change.
- [ ] #3 Agent-assisted upgrade branch contains one useful change and one test-weakening change, with evidence recorded.
- [ ] #4 Human-reviewed branch rejects the test-weakening change and applies deterministic migration steps, using OpenRewrite where applicable.
- [ ] #5 CI evidence is recorded as commit hash, workflow run URL, and run date; version and build limits are documented.
<!-- AC:END -->
