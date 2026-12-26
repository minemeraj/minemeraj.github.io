---
id: TASK-14
title: Supply a booking link or confirm /contact stays the primary CTA target
status: Done
assignee: []
created_date: '2026-12-26 11:40'
updated_date: '2026-12-26 21:53'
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
- [x] #1 Owner either supplies an approved booking URL or confirms that /contact remains final.
- [x] #2 If a URL is supplied, every primary CTA (hero, header, offers section, consulting page) uses it consistently in EN and DE, with safe external-link attributes if applicable.
- [x] #3 If no URL is supplied, the /contact decision is recorded and the task closes without code changes.
- [x] #4 Any change passes pnpm check and production build and is verified on mobile and desktop.
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decisions (2026-12-26): add a calendar booking link for a free meeting; update all primary CTAs to point to booking; change CTA text to `Book a free 30-minute call` (German wording to confirm); keep `/contact` for general inquiries. No booking URL/provider supplied yet. Reference pattern inspected: perfinex.de uses Calendly inline embed on `/meeting` with CTA `Book My Free Call`. Next: owner creates Cal.com/Calendly/Google booking link; then implement external link or `/meeting` page.

Owner chose Calendly (2026-12-26). Calendly signup page opened in browser; account/event creation needs owner login. Waiting for public 30-minute event URL. Then implement CTA text 'Book a free 30-minute call' / DE wording and update all primary CTAs; keep /contact for general inquiries.

Calendly event created and verified: `https://calendly.com/robbani/free-30-minute-call` — Free 30-minute call; 30 min; Google Meet; Mon-Fri 09:00-17:00; 60 days ahead; 4h notice; 10/10 buffer; daily limit 2; invitee questions: required Spring Boot/Java version + review topic, optional Company; description set. Email reminders need Calendly Standard (paid), so left off; immediate calendar invitation remains on.
Site updated: primary CTA text now `Book a free 30-minute call` / `Kostenloses 30-Minuten-Gespräch buchen`; primary CTAs on home, header, offers, consulting, expertise, and courses link to Calendly in a new tab with `noopener noreferrer`; `/contact` stays for general inquiries; privacy policy EN/DE updated with Calendly section.
Verification: `pnpm check` 0 errors/warnings/hints; production build 157 pages / 74 processed; deployed Worker version `8ae59022-6ec7-439e-afcb-31aebc4ca8b8`; live custom domain and GitHub Pages home/de return 200 with Calendly links and no old CTA; Calendly public page returns 200. AC #3 is N/A because a booking URL was supplied.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Set up Calendly booking and wired all primary CTAs to it with new EN/DE CTA text; /contact remains for general inquiries. Verified with pnpm check, build, live smoke on both hosts, and Calendly page check.
<!-- SECTION:FINAL_SUMMARY:END -->
