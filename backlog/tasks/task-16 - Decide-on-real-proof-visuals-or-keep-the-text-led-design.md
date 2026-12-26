---
id: TASK-16
title: Decide on real proof visuals or keep the text-led design
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
labels:
  - owner
  - design
  - decision
  - proof
milestone: m-4
dependencies: []
documentation:
  - doc-8
  - doc-9
  - doc-10
priority: low
type: chore
ordinal: 16000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The UI/UX audits flag the text-led design and lack of real project screenshots, product imagery, or approved marks. Taste house rules still list `no-visual`, `text-only`, `button-styles`, `off-grid`, `nav-family`, `section-gaps`, and `fold-cut`; these need real assets or a broader redesign, not stock or invented visuals. Owner decides whether to supply approved real assets or keep the current text-led design.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Owner either supplies approved real proof assets with usage rights or records the decision to keep the text-led design.
- [ ] #2 If assets are added, they are real, localized where needed, have alt text, and introduce no fake clients, logos, certifications, or metrics.
- [ ] #3 If assets are added, responsive checks at 320, 390, 768, 1024, and 1440 pass with no overflow or broken images, plus pnpm check and production build.
- [ ] #4 Decision is recorded in the task and reflected in DESIGN.md if the visual direction changes.
<!-- AC:END -->
