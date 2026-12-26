---
id: TASK-14
title: Supply a booking link or confirm /contact stays the primary CTA target
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
updated_date: '2026-12-26 21:29'
labels:
  - owner
  - cta
  - decision
milestone: m-4
dependencies: []
documentation:
  - doc-5
priority: medium
type: chore
ordinal: 14000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The primary CTA is `Book a free 30-minute build-file check` / `Kostenlosen 30-Minuten-Check anfragen` and currently links to `/contact` / `/de/contact` because no external booking link has been supplied. Owner input is needed before changing the target.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Owner either supplies an approved booking URL or confirms that /contact remains final.
- [ ] #2 If a URL is supplied, every primary CTA (hero, header, offers section, consulting page) uses it consistently in EN and DE, with safe external-link attributes if applicable.
- [ ] #3 If no URL is supplied, the /contact decision is recorded and the task closes without code changes.
- [ ] #4 Any change passes pnpm check and production build and is verified on mobile and desktop.
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decisions (2026-12-26): add a calendar booking link for a free meeting; update all primary CTAs to point to booking; change CTA text to `Book a free 30-minute call` (German wording to confirm); keep `/contact` for general inquiries. No booking URL/provider supplied yet. Reference pattern inspected: perfinex.de uses Calendly inline embed on `/meeting` with CTA `Book My Free Call`. Next: owner creates Cal.com/Calendly/Google booking link; then implement external link or `/meeting` page.

Owner chose Calendly (2026-12-26). Calendly signup page opened in browser; account/event creation needs owner login. Waiting for public 30-minute event URL. Then implement CTA text 'Book a free 30-minute call' / DE wording and update all primary CTAs; keep /contact for general inquiries.
<!-- SECTION:NOTES:END -->
