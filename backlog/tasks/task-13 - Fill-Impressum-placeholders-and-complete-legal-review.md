---
id: TASK-13
title: Fill Impressum placeholders and complete legal review
status: In Progress
assignee: []
created_date: '2026-12-26 11:40'
updated_date: '2026-12-26 20:11'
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
- [x] #1 Owner supplies every required Impressum field for both English and German pages.
- [x] #2 All five placeholder tokens are removed from both pages, including repeated fields in the responsibility section.
- [ ] #3 The final wording has documented legal review before the task is closed.
- [x] #4 English and German pages render matching details and pass pnpm check and production build.
- [x] #5 Post-deploy smoke check verifies both live pages after the update.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Replace placeholders in the English and German Impressum content with the Kurzisms-style legal sections and client-rendered contact tokens.
2. Add one shared Impressum script that fills name, address, email, and phone from an encoded payload, linked on both routes; keep plain contact data out of the built HTML text.
3. Update page metadata and verify both routes, no placeholder tokens, and no plain contact details in built HTML.
4. Run pnpm check and production build; record notes in TASK-13 and leave legal-review closure open for the owner.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Impressum updated in EN and DE using owner-provided data from the Kurzisms Impressum and owner confirmations. Gemini AI disclaimer omitted. Sections: provider/contact, trade registration (§14 GewO, Stadt Würselen), VAT (§19 Abs. 1 UStG, no VAT ID), content responsibility (§18 Abs. 2 MStV), liability for content, liability for links, dispute resolution (§36 VSBG).
Contact details (name, street, city, email, phone) are rendered client-side from a base64 payload in `src/layouts/components/ImpressumDetails.astro`; static HTML contains no placeholder tokens and no plain street, postal code, email, or phone. Component is loaded on `/impressum` and `/de/impressum` and handles Astro ClientRouter navigation.
Verification: `pnpm check` 0 errors/warnings/hints. Production build passed. Browser check on both routes confirmed all fields render; email and phone are `mailto:`/`tel:` links. SPA navigation from home to `/impressum` also renders the fields.
Legal review by owner/lawyer is still open; task remains In Progress. Not deployed yet.

Deployed to production with wrangler on 2026-12-26. Worker Version ID `7f811e8e-4b2e-4002-b5bf-25c3295d4c4f`.
Live smoke: `/impressum`, `/de/impressum`, `/`, `/de`, `/consulting`, `/de/consulting`, `/contact`, `/de/contact`, `/sitemap-0.xml` (74 locs), `/llms.txt` all 200.
Live Impressum HTML: 8 `data-impressum` spans, no placeholder tokens, no plain PII, payload present with 5 fields. Live browser check: both pages render address/contact, email `mailto:`, phone `tel:`; no console errors.
Legal review remains open; AC #3 unchecked.
<!-- SECTION:NOTES:END -->
