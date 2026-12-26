---
id: TASK-17
title: Unify remaining CTA wording and update stale DESIGN.md and PRODUCT.md
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
labels:
  - content
  - consistency
  - docs
milestone: m-3
dependencies: []
documentation:
  - doc-5
  - doc-8
  - doc-9
priority: medium
type: chore
ordinal: 17000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The offers update unified the primary CTA in the hero, header, offers section, and consulting page, but older wording remains in several places:

- Contact page H1: `Discuss a project` / `Projekt besprechen` (`src/data/siteContent.ts` `contactPageContent.title`).
- Article author link and `workWithMe` UI string (`src/i18n/ui.ts`, `PostSingle.astro`).
- Expertise page `primaryCta` and Courses page CTA links.
- Root `PRODUCT.md` and `DESIGN.md` still describe `Discuss a project` / `Projekt besprechen` as the one conversion action.

Decide which labels should adopt the current primary CTA and which are intentionally contact-specific, then align code and living docs.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 All CTA and `workWithMe` usages are reviewed and either aligned with the current primary CTA or documented as intentional exceptions.
- [ ] #2 PRODUCT.md and DESIGN.md reflect the agreed CTA wording and current offer structure.
- [ ] #3 English and German labels stay in parity.
- [ ] #4 pnpm check and production build pass; changed pages render correctly on mobile and desktop.
<!-- AC:END -->
