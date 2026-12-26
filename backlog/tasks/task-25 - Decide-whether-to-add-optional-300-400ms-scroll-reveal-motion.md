---
id: TASK-25
title: Decide whether to add optional 300-400ms scroll reveal motion
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
labels:
  - owner
  - design
  - motion
  - decision
milestone: m-4
dependencies: []
documentation:
  - doc-10
  - doc-5
priority: low
type: task
ordinal: 25000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The UI/UX Pro Max audit lists optional 300-400ms scroll reveal motion as an open design choice. The current design uses only a hero entrance and hover states; DESIGN.md says motion is restrained. Owner decides whether to keep the lighter motion or add scroll reveals.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Owner decides to keep the current lighter motion or add scroll reveals; the decision is recorded.
- [ ] #2 If added, motion respects reduced-motion preferences and is documented in DESIGN.md.
- [ ] #3 If added, pages at 320, 390, 768, 1024, and 1440 are checked for layout shift and readability; pnpm check and production build pass.
<!-- AC:END -->
