---
id: doc-5
title: Architecture and Design Decisions
type: specification
created_date: '2026-12-26 11:30'
updated_date: '2026-12-26 11:42'
tags:
  - architecture
  - decisions
  - reference
---
# Architecture and Design Decisions

Date: 2026-12-24

> Backlog.md record: accepted decisions are indexed as `decision-1` through `decision-10`.
> CLI 1.49.3 stores only title and status for decision files, so the sections below are the
> full architecture decision context and consequences record.

## Brand and Identity

- Primary brand is **Shahriar Robbani** everywhere: site title, metadata, header/footer, schema, RSS, `llms.txt`, OG cards, SVG cover footers, and author box.
- `The Weekend Projects` and `theweekendprojects.com` are separate and are not promoted or linked from this site.
- GitHub public profile defaults to `shahriarspace` because the public CRA demo repository and reports live there.
- No company, team size, office, client, testimonial, certification, years-of-experience, or employer claim is made.

## Information Architecture

- Primary navigation: Home, About, Expertise, Projects, Articles, Consulting, Contact.
- `/blog` remains the article route and existing article slugs remain unchanged. Navigation labels it "Articles".
- `/services` and `/authors/*` were retired. Internal links were rewritten to `/consulting` or `/about`; no redirect aliases were added, per product decision.
- `/courses` remains as a secondary personal Courses page linked from the footer and related topic pages.
- `/topics/*` remain as article topic hubs linking from Expertise and articles.
- No URL aliases or meta-refresh redirect pages were added.

## Bilingual Architecture

- Default English at `/`; German at `/de`.
- New pages are shared Astro components in `src/layouts/pages/` taking a `locale` prop; copy comes from `src/data/siteContent.ts`.
- Existing article and content collections use sibling `*-de` collections; German routes live under `src/pages/de/`.
- Language switch maps matching paths between EN and DE; `/404` maps to each locale home.
- Taxonomy identifiers remain consistent across languages; visible labels are translated in `src/i18n/ui.ts`.

## Content and Claims

- CRA project facts are limited to verified public evidence from `shahriarspace/cra-vulnerability-demo`: Java 27, Spring Boot, CycloneDX, OSV-Scanner, Java CVE Reporter, GitHub Actions, Log4j 2.14.1 → 9 findings, Log4j 2.26.1 → 0 findings.
- Project results are labelled historical, point-in-time demonstration results. The vulnerable dependency is isolated for education.
- Consulting page presents a proposed assessment, not a priced product or proven client outcome. It states availability limits and no emergency response.
- CRA content is technical readiness support only; no legal advice or compliance certification.
- AI Engineering is framed as current exploration until public AI artifacts exist. No empty AI category was created.

## Images and Social Cards

- Visible images are SVG: tutorial covers, avatar, and localized German variants.
- `ImageMod` renders `.svg` with a plain `<img>` and keeps Astro optimization for rasters.
- Social cards remain PNG with editable SVG sources because many social crawlers do not render SVG. Branding and text are localized in `scripts/generateOgImages.mjs`.
- Unused gradient-heavy hero/service illustrations were removed.

## Worker and Contact

- The Worker is deployed on Cloudflare with custom domains for `shahriarrobbani.com` and `www.shahriarrobbani.com`; `www` requests receive a `301` to the apex while preserving path and query.
- The Worker retains Markdown negotiation, `Link` headers, search, and corrected discovery content types.
- `POST /api/contact` and `POST /de/api/contact` validate fields, enforce origin for browser requests, use a honeypot, and require configured delivery.
- Delivery uses Cloudflare Email Sending through the `send_email` binding `CONTACT_EMAIL`, with `CONTACT_FROM` set to `contact@shahriarrobbani.com` and the sender allowlisted in `wrangler.jsonc`. The recipient is a Worker secret `CONTACT_TO`, so the private inbox is not committed to the public repository.
- Resend remains a fallback through `RESEND_API_KEY` if needed. `CONTACT_SUBJECT` can override the subject prefix.
- If delivery is not configured, the Worker returns `503` and the form shows an error. No fake success path exists.

## SEO and Discovery

- Person-first JSON-LD graph: `WebSite`, `Person`, plus page-specific `WebPage`, `ProfilePage`, `CollectionPage`, `BlogPosting`, `SoftwareSourceCode`, `Service`, `FAQPage`, and `BreadcrumbList`.
- Organization schema for The Weekend Projects was removed.
- Per-build `SITE_URL` drives canonical URLs, sitemap, RSS, `llms.txt`, Open Graph, and agent discovery.
- EN/DE `hreflang`, localized metadata, localized OG image, per-language LLM files, per-page Markdown, and combined localized search index are generated.

## Verification Record

- `pnpm check`: 0 errors, 0 warnings, 0 hints.
- Production build with `SITE_URL=https://shahriarrobbani.com`: passed; 155 HTML pages (77 DE), 72 Markdown alternates (36 DE), 72 sitemap URLs (36 EN/36 DE), 72 search entries (36 DE).
- Copy as Markdown button appears on all 58 indexable EN/DE pages; every linked Markdown URL exists. Excluded from tags and paginated archives.
- Generated-output audit: no `The Weekend Projects`/`theweekendprojects`/Formspree/`YOUR_FORM_ID` strings; no dead internal links; all image references exist.
- Worker local tests: German Markdown negotiation, search, contact 200 EN/DE with mock provider, invalid email 400, wrong origin 403, GET 405, honeypot suppressed delivery.
- Live Cloudflare checks on 2026-12-24/25: apex and selected routes return 200; `www` returns 301 to apex; Markdown negotiation returns `text/markdown` with `Vary: Accept`; HTML keeps `text/html`; search returns JSON; discovery files return expected MIME types.
- Live contact checks: Cloudflare Email Sending enabled for `shahriarrobbani.com`; Worker accepted JSON contact POST with `200 {"ok":true}`; German HTML POST returned `303` to `/de/contact?sent=1`; invalid email returned 400, wrong origin 403, GET 405. Mailbox receipt was not independently verified by tooling.
- Lighthouse latest: home desktop 100 all categories; consulting desktop 100 all categories; CRA article mobile 97 performance, 100 accessibility/best practices/SEO.
- Responsive CDP checks: no horizontal overflow at 390 px on home, projects, consulting, contact, and article EN/DE.
