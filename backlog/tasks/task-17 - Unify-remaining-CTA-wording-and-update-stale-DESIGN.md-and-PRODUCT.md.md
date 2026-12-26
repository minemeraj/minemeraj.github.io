---
id: TASK-17
title: Unify remaining CTA wording and update stale DESIGN.md and PRODUCT.md
status: Done
assignee: []
created_date: '2026-12-26 11:40'
updated_date: '2026-12-26 20:18'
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
- [x] #1 All CTA and `workWithMe` usages are reviewed and either aligned with the current primary CTA or documented as intentional exceptions.
- [x] #2 PRODUCT.md and DESIGN.md reflect the agreed CTA wording and current offer structure.
- [x] #3 English and German labels stay in parity.
- [x] #4 pnpm check and production build pass; changed pages render correctly on mobile and desktop.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review remaining CTA usages and mark contact-specific exceptions.
2. Change contact page H1 to neutral Contact/Kontakt; change article author-box link to Consulting/Beratung; align expertise and courses primary CTAs to the build-file check CTA.
3. Update PRODUCT.md and DESIGN.md with the current offer structure, CTA rule, and resolved/unresolved decisions.
4. Verify EN/DE parity, pnpm check, production build, and changed pages in browser.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Reviewed all remaining CTA strings. Changes: contact page H1 now Contact/Kontakt; article author link now Consulting/Beratung; Expertise primary CTA and Courses bottom CTA now use Book a free 30-minute build-file check / Kostenlosen 30-Minuten-Check anfragen. Course Register interest / Interesse anmelden links remain course-specific exceptions; View consulting / Beratung ansehen links remain secondary.
PRODUCT.md and DESIGN.md now state the current primary CTA, the contact-page and article-link exceptions, the fixed-price-after-check rule, Impressum legal-review-pending status, and open AI/booking decisions.
Verification: no old CTA strings remain in src, PRODUCT.md, or DESIGN.md; pnpm check 0 errors/warnings/hints; production build passed (157 pages, 74 pages processed); browser check of /contact, /de/contact, /courses, /de/courses, /expertise, /de/expertise confirmed headings and primary CTA, no old text, no horizontal overflow. Not deployed yet.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Aligned remaining CTA labels and living docs. Verified with pnpm check, production build, and browser render check on changed EN/DE pages. Not deployed yet.
<!-- SECTION:FINAL_SUMMARY:END -->
