---
id: TASK-24
title: Evaluate optional on-blur validation for the contact form
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
labels:
  - enhancement
  - accessibility
  - forms
milestone: m-3
dependencies: []
documentation:
  - doc-10
priority: low
type: task
ordinal: 24000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The UI/UX Pro Max audit marks validation on blur as a minor gap: the contact form validates on submit and clears errors on input, but does not validate on blur. Evaluate whether adding on-blur validation improves the form without annoying users.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Owner or implementer decides whether on-blur validation is worth adding; if rejected, the decision is recorded.
- [ ] #2 If added, error summary, inline errors, `aria-invalid`, `aria-describedby`, and value retention still work in EN and DE.
- [ ] #3 Keyboard and screen-reader behavior is checked, and pnpm check plus production build pass.
<!-- AC:END -->
