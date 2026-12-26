---
id: TASK-26
title: Confirm AI offer placement and positioning before adding AI pages or campaigns
status: To Do
assignee: []
created_date: '2026-12-26 11:42'
labels:
  - owner
  - ai
  - decision
  - content
milestone: m-4
dependencies: []
documentation:
  - doc-9
  - doc-5
  - doc-12
priority: medium
type: chore
ordinal: 26000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
PRODUCT.md lists AI placement as unresolved, and doc-9 (UI/UX Audit: Resolution and Later Passes) says it still needs owner input. doc-12 (Keyword and Query Research) recommends keeping the AI offer as a short consulting block rather than a new full page, and linking from an article CTA.

Current site state: the shared offers section already includes "AI Pilot for existing applications" (German: "KI-Pilot für bestehende Anwendungen") with guardrails and no promised business result. Confirm whether this placement and positioning are final before building dedicated AI offers, campaign pages, or broader AI content.

Do not invent AI capabilities, prices, clients, guarantees, or legal claims. English and German must stay in parity.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Owner confirms the AI offer placement (current shared offers block, a later dedicated page, or removal) and the approved positioning.
- [ ] #2 If the current placement is confirmed, the decision is recorded in Backlog without code changes.
- [ ] #3 If placement changes, English and German copy is updated together with no invented prices, clients, guarantees, or legal claims.
- [ ] #4 Any code change passes pnpm check and the production build and is checked on mobile and desktop.
- [ ] #5 Full decision context stays linked to doc-5 and doc-9; doc-12 guidance is followed or explicitly superseded.
<!-- AC:END -->
