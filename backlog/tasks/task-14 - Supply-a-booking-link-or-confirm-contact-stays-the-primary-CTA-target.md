---
id: TASK-14
title: Supply a booking link or confirm /contact stays the primary CTA target
status: To Do
assignee: []
created_date: '2026-12-26 11:40'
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
