---
id: TASK-1
title: 'Lab A: Build spring-boot-ai-review-lab for C1, A1, A2, and A3'
status: To Do
assignee: []
created_date: '2026-12-26 11:35'
updated_date: '2026-12-26 13:00'
labels:
  - lab
  - evidence
  - spring-boot
  - ai-review
milestone: m-5
dependencies:
  - TASK-4
documentation:
  - doc-4
  - doc-5
  - doc-15
priority: high
type: feature
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build order #4 under epic TASK-30. Start only after flagship demo TASK-4 completes.

Build the shared evidence lab for C1, A1, A2, and A3 from doc-4 (Niche Article Roadmap 2027).

Repository: `shahriarspace/spring-boot-ai-review-lab` (new).

Required setup:
- Maven multi-module Spring Boot service.
- Tags for 4.0.x and 4.2.x; branches for agent pull requests and security defects.
- GitHub Actions with JDK 17, 21, and 25 where supported.

Lab rules from the roadmap:
- Pin Java, Maven, Spring Boot, and tool versions in the article's tested-with block.
- Store evidence as a commit hash, workflow run URL, and run date. Do not claim behavior that was not observed in CI.
- Use GitHub Actions and existing tools. Do not build custom scanners, auth servers, or validators when a maintained project exists.
- Keep private credentials out of the lab; use synthetic data.
- Update an existing article instead of creating a near duplicate when the new evidence fits there better.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 New repository shahriarspace/spring-boot-ai-review-lab contains a Maven multi-module Spring Boot service with pinned versions.
- [ ] #2 Tags boot-4.0.x and boot-4.2.x exist, plus branches for agent pull requests and security defects.
- [ ] #3 GitHub Actions CI runs on JDK 17, 21, and 25 where supported and passes.
- [ ] #4 CI evidence for C1, A1, A2, and A3 is recorded as commit hash, workflow run URL, and run date.
- [ ] #5 No private credentials are present; fixtures are synthetic.
- [ ] #6 Lab state and evidence are linked from the relevant article tasks.
<!-- AC:END -->
