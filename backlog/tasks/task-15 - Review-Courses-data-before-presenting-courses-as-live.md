---
id: TASK-15
title: Review Courses data before presenting courses as live
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
updated_date: '2026-12-26 21:24'
labels:
  - owner
  - content
  - courses
milestone: m-4
dependencies: []
documentation:
  - doc-6
priority: medium
type: chore
ordinal: 15000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The configuration audit notes that `src/data/courses.ts` and `src/data/courses-de.ts` contain illustrative in-development entries. Update or remove them before presenting any course as live. Owner input is required; do not invent course facts.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Owner confirms or corrects each course entry (title, description, status, level, format, duration, topics, CTA) in EN and DE, or removes unneeded entries.
- [ ] #2 No course is marked Published unless it is real and available.
- [ ] #3 English and German course lists match.
- [ ] #4 pnpm check and production build pass after any content change.
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner (2026-12-26): will add courses later. Keep task open until course entries/content are supplied; do not invent course facts.
<!-- SECTION:NOTES:END -->
