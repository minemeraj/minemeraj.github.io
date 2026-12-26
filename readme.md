# Shahriar Robbani — Personal Site

Personal website of Shahriar Robbani: software engineering, architecture, AI engineering, software supply-chain security, technical articles, and focused consulting.

- Canonical domain: https://shahriarrobbani.com
- Repository: https://github.com/minemeraj/minemeraj.github.io
- GitHub profile: https://github.com/shahriarspace

Built on Astro 7, Tailwind CSS v4, TypeScript, and React islands. The site is bilingual: English at `/`, German at `/de`.

## Site Structure

| Route | Purpose |
| --- | --- |
| `/` | Personal homepage |
| `/about` | Conservative personal profile |
| `/expertise` | Enterprise software, AI engineering, supply-chain security |
| `/projects` | Verified public projects; currently the CRA Vulnerability Readiness Demo |
| `/blog` | Articles; existing article slugs preserved |
| `/consulting` | Independent consulting and proposed vulnerability readiness assessment |
| `/contact` | Contact form handled by the Cloudflare Worker |
| `/courses` | Secondary page for courses and workshops |
| `/topics/*` | Topic hubs for SBOM, Spring Boot, and Astro content |
| `/privacy-policy` | Privacy policy |
| `/de/*` | German mirror of every route above |

The brand on this site is **Shahriar Robbani**. `theweekendprojects.com` is a separate website and is not part of this repository.

## Stack and Deployment

- Framework: Astro `7.1.4`
- Runtime: Node `22.23.5`, pnpm `11.17.0`
- Hosting: Cloudflare Worker with static assets from `dist/` at `https://shahriarrobbani.com`
- Canonical origin: `https://shahriarrobbani.com`; `www.shahriarrobbani.com` redirects to the apex
- GitHub Pages: `https://minemeraj.github.io/`, deployed only from `main` by `.github/workflows/deploy-to-github-pages.yml`
- **Single-branch deploy rule:** `main` is the only branch. Merge work into `main`, push `main`, then deploy. Cloudflare `pnpm run deploy:cf-workers` runs `scripts/guard-main.mjs` and refuses non-`main` branches, dirty trees, or unpushed `main` commits. GitHub Pages workflow jobs also run only for `refs/heads/main`.

```bash
pnpm install
pnpm dev
pnpm check
pnpm build
pnpm run generate-images
pnpm run preview:cf-workers
pnpm run deploy:cf-workers
```

Build for the production domain or Worker runtime:

```powershell
$env:SITE_URL = 'https://shahriarrobbani.com'
$env:SITE_BASE_PATH = '/'
pnpm build
```

Worker build with runtime discovery links:

```powershell
$env:SITE_URL = 'https://shahriarrobbani.com'
$env:SITE_BASE_PATH = '/'
$env:AGENT_RUNTIME = 'worker'
$env:PUBLIC_AGENT_RUNTIME = 'worker'
pnpm build
pnpm exec wrangler deploy
```

## Configuration

Central settings live in:

- `src/config/config.json` - site title, canonical base URL, contact subject, metadata, author, SEO verification, IndexNow, LLM flags, Cloudflare Web Analytics token
- `src/config/social.json` — profile links and schema `sameAs`
- `src/config/menu.json` — navigation reference data
- `src/config/theme.json` — colors, typography, generated theme CSS
- `src/i18n/ui.ts` — English/German UI strings, navigation, footer, localized metadata and schema copy
- `src/data/siteContent.ts` — localized copy for home, expertise, projects, consulting, and contact pages
- `src/data/topics.ts`, `src/data/topics-de.ts` — topic hub definitions
- `src/data/courses.ts`, `src/data/courses-de.ts` — course cards

Canonical origin is overridden per build by `SITE_URL`; `SITE_BASE_PATH` defaults to `/`.

## Contact Form and Worker

The contact form posts to `/api/contact` (German: `/de/api/contact`). The Worker validates fields, rejects bad origins, uses a honeypot field, and sends through one of two configured providers:

1. **Cloudflare Email Sending** through the `send_email` binding named `CONTACT_EMAIL` (current production path)
2. **Resend API** with `RESEND_API_KEY`

Production configuration:

- `CONTACT_FROM` is set in `wrangler.jsonc` to `contact@shahriarrobbani.com`
- The `CONTACT_EMAIL` binding allows only that sender address
- `CONTACT_TO` is a Worker secret holding the destination inbox; it is not stored in the repository
- Cloudflare Email Sending is enabled for `shahriarrobbani.com`

Set secrets with Wrangler, for example:

```bash
wrangler secret put CONTACT_TO
```

Optional:

- `CONTACT_SUBJECT` - subject prefix
- `RESEND_API_BASE_URL` - override API base URL for local mock testing only

If no delivery path is configured, the endpoint returns `503` and the form shows an error instead of a fake success.

## Localization

- English root; German `/de`.
- German content collections: `src/content/blog-de/`, `src/content/about-de/`, `src/content/pages-de/`.
- German routes live under `src/pages/de/`.
- Shared page components accept a `locale` prop and render both languages from `src/data/siteContent.ts`.
- Language switch maps the current page between `/...` and `/de/...`.
- Taxonomy identifiers stay identical across languages so URLs and language switching remain stable; visible labels are mapped in `src/i18n/ui.ts`.
- Canonical URLs, `hreflang` alternates, RSS, Open Graph locale/image, sitemap, `llms.txt`, per-page Markdown, and search entries are generated for both languages.

## Articles and Content

Articles live in `src/content/blog/` (English) and `src/content/blog-de/` (German). Create a matching pair with the same filename and categories/tags.

```md
---
title: "Article title"
meta_title: "SEO title"
description: "One or two sentences."
date: 2026-12-24T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/tutorial-example.svg"
categories: ["Software Supply Chain Security"]
author: "Shahriar Robbani"
tags: ["sbom", "security"]
keywords:
  - "primary phrase"
draft: false
---

Body content.
```

Current article categories:

- `Software Architecture` (only when a real article uses it)
- `Java & Spring Boot`
- `AI Engineering` (only when real AI content exists)
- `Software Supply Chain Security`
- `Developer Tools`

Do not create empty categories. Existing articles should link to real routes such as `/consulting`, `/projects`, `/expertise`, `/about`, and `/topics/*`.

Diagram fences use:

````markdown
```mermaid
flowchart TD
  A[Build] --> B[Verify]
```
````

`scripts/remarkMermaid.mjs` emits a `pre.mermaid` block before Shiki. The Mermaid
renderer loads only on pages that contain a diagram and renders it as responsive
SVG in light and dark themes.

## Images

- Visible images are editable SVG files in `public/images/`; German variants live in `public/images/de/`.
- `ImageMod` serves `.svg` directly and keeps Astro image optimization for raster files.
- Social preview cards are PNG (`public/images/og-image.png`, `public/images/de/og-image.png`) because most social crawlers reject SVG; editable `og-image.svg` sources sit beside them.
- Regenerate all cover SVGs, localized SVGs, and OG cards with `pnpm run generate-images`.
- When adding a new tutorial cover, add it to the `covers` list in `scripts/generateTutorialCovers.mjs` and add its German text to `scripts/generateLocalizedImages.mjs`.

## SEO and Discovery

Generated during `pnpm build`:

- Unique titles/descriptions, canonical URLs, Open Graph/Twitter metadata, EN/DE `hreflang`
- Person-first JSON-LD: `WebSite`, `Person`, `WebPage`/`CollectionPage`/`ProfilePage`, `BlogPosting`, `BreadcrumbList`, visible `FAQPage`, `SoftwareSourceCode`, `Service` where accurate
- `/sitemap-index.xml` and `/sitemap-0.xml`
- `/robots.txt` with absolute sitemap URL and crawl signals
- `/llms.txt`, `/llms-full.txt`, `/de/llms.txt`, `/de/llms-full.txt`
- Per-page Markdown alternates, a Copy as Markdown button, and `/search-index.json`
- `/.well-known/agent-skills/index.json` with SHA-256 digests of rendered skill templates from `src/content/agent-skills/`
- `/.well-known/ai-catalog.json` and `/.well-known/api-catalog`

Worker runtime adds Markdown negotiation, `Vary: Accept`, `Link` headers, corrected catalog MIME types, and `/.well-known/search`. GitHub Pages serves static files only and cannot provide these runtime behaviours.

## Verification

Run after changes:

```bash
pnpm check
SITE_URL=https://shahriarrobbani.com SITE_BASE_PATH=/ pnpm build
```

Then check:

- No `The Weekend Projects`, `theweekendprojects.com`, or old placeholder strings in `dist/`
- Every EN/DE route renders; no dead internal links; all image references exist
- Existing article slugs preserved
- `sitemap-0.xml`, `robots.txt`, `llms.txt`, Markdown alternates, and search index generated
- JSON-LD parses on key pages
- German pages use `lang="de"`, German metadata, and `/de/...` links
- Light/dark and mobile/desktop layouts have no horizontal overflow
- Lighthouse/axe checks on Home, About, Expertise, Projects, Consulting, Contact, and an article (EN + DE)
- Worker local tests for contact validation, mock delivery, honeypot, German search, and Markdown negotiation
- `wrangler deploy --dry-run`

## History and Template

Built on the MIT-licensed [Astroplate](https://github.com/zeon-studio/astroplate) template. The original template demo assets and The Weekend Projects branding have been replaced with personal Shahriar Robbani content, SVG covers, and bilingual pages.

Planning, audits, decisions, and research live in Backlog.md. Run
`backlog doc list --plain`, then read with `backlog doc view <id> --plain`:
`doc-6` configuration audit, `doc-5` architecture decisions, `doc-1` article
workflow, `doc-7` article audit, `doc-2` SEO/AEO runbook, `doc-11` AEO
baseline, `doc-3` analytics engine, `doc-4` 2027 article roadmap, `doc-12`
keyword research, `doc-13`/`doc-14` demand research, `doc-15` proof-lab
build order and 90-day execution plan, `doc-16` marketing-first outreach
plan with batch 1 prospect sheet, and `doc-17` batch 1 German drafts. Raw
research JSON lives under
`backlog/docs/research/data/`.
