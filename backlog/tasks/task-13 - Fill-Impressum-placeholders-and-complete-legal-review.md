---
id: TASK-13
title: Fill Impressum placeholders and complete legal review
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
labels:
  - owner
  - legal
  - content
  - impressum
milestone: m-4
dependencies: []
documentation:
  - doc-5
  - doc-6
priority: high
type: chore
ordinal: 13000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
`/impressum` and `/de/impressum` are live with clearly marked placeholder fields. The owner must supply real details and have the final wording legally reviewed before the pages can be treated as final.

Current placeholders:
- `[FULL NAME]`
- `[STREET AND POSTCODE]`
- `[EMAIL]`
- `[PHONE OPTIONAL]`
- `[UST-HINWEIS/KLEINUNTERNEHMER]`

Source files: `src/content/pages/impressum.md` and `src/content/pages-de/impressum.md`. Do not invent any details.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Owner supplies every required Impressum field for both English and German pages.
- [ ] #2 All five placeholder tokens are removed from both pages, including repeated fields in the responsibility section.
- [ ] #3 The final wording has documented legal review before the task is closed.
- [ ] #4 English and German pages render matching details and pass pnpm check and production build.
- [ ] #5 Post-deploy smoke check verifies both live pages after the update.
<!-- AC:END -->
