# The Weekend Projects — Portfolio

Portfolio and technical blog for Shahriar Robbani. The site publishes hands-on tutorials, presents upcoming courses, and offers consulting, workshops, and technical content services.

Built on the free MIT-licensed [Astroplate](https://github.com/zeon-studio/astroplate) template with Astro 7, Tailwind CSS v4, TypeScript, and React islands.

- Live site (GitHub Pages): https://minemeraj.github.io/
- Canonical custom domain (pending DNS delegation): https://shahriarrabbani.de
- Repository: https://github.com/minemeraj/minemeraj.github.io
- Author: https://github.com/minemeraj

## Features

- Homepage with hero, service pillars, featured topic hubs, latest tutorials, and visible FAQ
- Tutorials/blog with categories, tags, pagination, related posts, search, RSS, sitemap, and dark mode
- Topic hubs at `/topics`, `/topics/sbom`, `/topics/spring-boot`, and `/topics/astro`
- `/courses` page with sample course cards driven by a typed data file
- `/services` page with offers, deliverables, and a four-step process
- `/about`, `/authors/shahriar-robbani`, and `/contact` pages with author expertise and direct answers
- Contact form ready for a Formspree endpoint
- Markdown-based author profile and tutorial posts
- Offline, self-hosted fonts (Heebo and Signika via Fontsource)
- Build-configurable canonical origin and base path via `SITE_URL` and `SITE_BASE_PATH`
- Structured JSON-LD graphs for WebSite, Person, Organization, WebPage, BlogPosting, Course, Service, FAQPage, ItemList, and BreadcrumbList
- Discovery outputs generated at build time: `robots.txt`, `sitemap-index.xml`, RSS (`/rss.xml`), `llms.txt`, `llms-full.txt`, per-page `.md` files, IndexNow key file, and `search-index.json`
- Agent discovery: `/.well-known/agent-skills/index.json` with four validated `SKILL.md` files, `/.well-known/ai-catalog.json`, and `/.well-known/api-catalog`
- Optional Cloudflare Worker runtime (`src/worker.js`) for Markdown negotiation, `Vary: Accept`, `Link` headers, and a working Search for Agents endpoint at `/.well-known/search`
- GitHub Pages workflow, Netlify config, and Cloudflare Workers config included

## Requirements

- Node.js 22+
- pnpm 11+

## Commands

```bash
pnpm install
pnpm dev                 # local dev server
pnpm build               # production build to dist/
pnpm preview             # preview the production build
pnpm check               # Astro type/diagnostics check
pnpm run preview:cf-workers  # build and preview Worker locally with Wrangler
pnpm run deploy:cf-workers   # build and deploy Worker with Wrangler
pnpm run generate-llms       # regenerate llms.txt and per-page Markdown from dist/
```

### Build environment variables

| Variable | Purpose | Example |
| --- | --- | --- |
| `SITE_URL` | Public origin used in canonical URLs, sitemap, RSS, llms files, and catalogs | `https://minemeraj.github.io` |
| `SITE_BASE_PATH` | Public base path; use `/` for a user site, custom domain, or Worker | `/` |
| `AGENT_RUNTIME` | Set to `worker` so build scripts align with the edge runtime | `worker` |
| `PUBLIC_AGENT_RUNTIME` | Set to `worker` so Astro pages emit Worker-only discovery links | `worker` |

PowerShell example for the current GitHub Pages deployment:

```powershell
$env:SITE_URL = 'https://minemeraj.github.io'
$env:SITE_BASE_PATH = '/'
pnpm build
```

Bash example for the custom domain behind the Cloudflare Worker:

```bash
SITE_URL=https://shahriarrabbani.de \
SITE_BASE_PATH=/ \
AGENT_RUNTIME=worker \
PUBLIC_AGENT_RUNTIME=worker \
pnpm build
```

The same source builds for both hosts. Canonical URLs always match the host that serves the build.

## Project Structure

```text
src/
├─ config/
│  ├─ config.json         # Site title, URL, SEO, verification tokens, contact form action, llms rules
│  ├─ menu.json           # Header and footer navigation
│  ├─ social.json         # Footer social links
│  └─ theme.json          # Colors, fonts, type scale
├─ content/
│  ├─ blog/               # Tutorial posts (Markdown / MDX)
│  ├─ authors/            # Author profiles
│  ├─ homepage/           # Homepage hero and feature sections
│  ├─ about/              # About page copy
│  ├─ contact/            # Contact page metadata
│  ├─ pages/              # Privacy policy
│  └─ sections/           # CTA and testimonial sections
├─ data/
│  ├─ topics.ts           # Topic hub definitions and FAQs
│  ├─ courses.ts          # Course cards on /courses
│  └─ services.ts         # Service cards on /services
├─ layouts/
│  ├─ Base.astro          # Metadata, Open Graph, JSON-LD, discovery links
│  └─ PostSingle.astro    # Article layout, FAQ section, author box
├─ lib/
│  ├─ schema.ts           # Shared schema.org JSON-LD builders
│  └─ utils/url.ts        # Base-path and canonical URL helpers
├─ pages/
│  ├─ index.astro         # Homepage
│  ├─ blog/               # Tutorial listing and article routes
│  ├─ topics/             # Topic index and hub routes
│  ├─ courses.astro
│  ├─ services.astro
│  ├─ about.astro
│  ├─ contact.astro
│  ├─ rss.xml.ts          # RSS 2.0 endpoint
│  └─ ...
├─ worker.js              # Cloudflare Worker runtime
└─ styles/                # Tailwind entry point and generated theme variables
scripts/
├─ siteConfig.mjs         # Reads SITE_URL, SITE_BASE_PATH, AGENT_RUNTIME
├─ llmsGenerator.js       # Generates llms.txt, llms-full.txt, per-page .md
├─ discoveryGenerator.js  # Generates robots.txt, catalogs, skills index, search index
└─ generateTutorialCovers.mjs # Regenerates tutorial cover SVGs and WebPs
public/
├─ .well-known/
│  └─ sitepins.json
├─ favicon.svg
└─ images/                # Covers, avatar, OG image, SVG sources
src/content/agent-skills/  # Templated SKILL.md sources rendered into dist/.well-known/
.agents/skills/            # Local agent skills, including self-improvement
.learnings/                # Self-improvement logs (redacted, evidence-based)
docs/configuration-audit.md # Configuration and readiness audit
```

## Agent and SEO Discovery

After `pnpm build`, `scripts/llmsGenerator.js` and `scripts/discoveryGenerator.js` create:

- `/robots.txt` with crawl signals (`search=yes, ai-input=yes, ai-train=no`), search/AI agent groups, and the absolute sitemap URL. No static `public/robots.txt` is tracked because it would go stale between hosts.
- `/llms.txt` and `/llms-full.txt`, plus a `.md` version of every indexable page.
- `/.well-known/agent-skills/index.json` with SHA-256 digests of each rendered `SKILL.md` file generated from `src/content/agent-skills/`.
- `/.well-known/ai-catalog.json` listing the agent skills.
- `/.well-known/api-catalog` describing the real search endpoint.
- `/search-index.json` consumed by the Worker search route.
- `dist/<seo.indexnow_key>.txt` for IndexNow (the currently committed key is listed in `src/config/config.json`).

The source `SKILL.md` files are templates in:

- `src/content/agent-skills/software-supply-chain-security/SKILL.md`
- `src/content/agent-skills/spring-boot-production/SKILL.md`
- `src/content/agent-skills/technical-blog-seo-aeo/SKILL.md`
- `src/content/agent-skills/astro-technical-blog/SKILL.md`

Templates may use `{{SITE_URL}}`, `{{SITE_NAME}}`, and `{{AUTHOR}}`. The discovery generator renders them using `src/config/config.json` plus `SITE_URL`/`SITE_BASE_PATH`, writes `dist/.well-known/agent-skills/<name>/SKILL.md`, and computes each index digest from the exact rendered bytes. Each skill's frontmatter `name` must match its directory name. The build fails if a token remains unresolved, a name mismatches, or a description is missing.

### Cloudflare Worker runtime

GitHub Pages serves static files only. The Cloudflare Worker in `src/worker.js` adds runtime negotiation on hosts where it is deployed:

- `GET /page` with `Accept: text/markdown` serves the generated `/page.md` with `Content-Type: text/markdown; charset=utf-8` and `Vary: Accept`.
- HTML responses include `Vary: Accept` and `Link` headers to discovery catalogs.
- `GET /.well-known/search?q=...` returns ranked Markdown results by default or JSON with `Accept: application/json`; it advertises `Accept-Query: text/plain, application/json`.
- Direct `.md` requests return the Markdown content type.
- `/.well-known/api-catalog` is served as `application/linkset+json` and `/.well-known/ai-catalog.json` as `application/ai-catalog+json`.

This capability is not claimed for GitHub Pages builds. The site does not publish MCP, A2A, OAuth, payment, or authentication metadata because no such services exist.

## Configuration to Review Before Publishing

See `docs/configuration-audit.md` for the full configuration audit and remaining manual inputs. Central settings live in `src/config/config.json`, `src/config/social.json`, `src/config/menu.json`, and `src/config/theme.json`.

1. **Contact form**
   - `params.contact_form_action` in `src/config/config.json` is still `https://formspree.io/f/YOUR_FORM_ID`.
   - Create a Formspree form (or another POST endpoint) and replace `YOUR_FORM_ID`. The form will not deliver mail until this is set.
2. **Custom domain**
   - `shahriarrabbani.de` currently has no DNS delegation. Until DNS is configured, the site is served from https://minemeraj.github.io/ and the Pages workflow builds with `SITE_URL=https://minemeraj.github.io`.
   - After nameservers point to Cloudflare and the Worker route/custom domain is attached, set the repository variable `SITE_URL` to `https://shahriarrabbani.de` or build with the Worker environment above.
3. **Search engine verification**
   - Add real tokens to `seo.google_site_verification` and `seo.bing_site_verification` in `src/config/config.json` after creating Search Console and Bing Webmaster Tools properties.
   - Submit `https://<your-domain>/sitemap-index.xml` in both tools.
4. **Social links**
   - GitHub is set to https://github.com/minemeraj in `src/config/social.json` and `src/content/authors/shahriar-robbani.md`.
   - Add real LinkedIn, X, or other profiles to those files when ready.
5. **Author profile and brand**
   - Update `site.title`, `site.language`, `site.locale`, `site.base_url`, `metadata.meta_author`, `metadata.author_*`, `metadata.meta_description`, contact subject, copyright, and SEO values in `src/config/config.json`.
   - Review `src/content/about/-index.md` and `src/content/authors/shahriar-robbani.md` for name-specific prose, and rerun `node scripts/generateTutorialCovers.mjs` after changing brand title or domain.
   - The four agent skills under `src/content/agent-skills/` use template tokens and update automatically at build time.
6. **Courses and services**
   - Edit `src/data/courses.ts` and `src/data/services.ts`. Starter entries are illustrative and marked "In development".
7. **Testimonials**
   - `src/content/sections/testimonial.md` is disabled by default. Add only real testimonials before enabling it.
8. **Self-improvement workflow**
   - Use `.agents/skills/self-improvement/SKILL.md` and `.learnings/` for failures, corrections, and validated improvements. No daemon or hook is enabled; see the skill's daemon section for the boundary a future loop must follow.

## Publishing a Tutorial

Create `src/content/blog/my-tutorial.md`:

```md
---
title: "My Tutorial Title"
meta_title: "My Tutorial Title"
description: "One or two sentences for search and cards."
date: 2026-12-30T09:00:00Z
updated: 2026-12-30T09:00:00Z
image: "/images/my-cover.webp"
categories: ["Software Supply Chain"]
author: "Shahriar Robbani"
tags: ["sbom", "security"]
keywords:
  - "primary search phrase"
  - "secondary search phrase"
draft: false
faqs:
  - question: "A real follow-up question?"
    answer: >-
      A direct, accurate answer that also appears visibly on the page.
---

Open with a short direct answer, then add steps, commands, caveats, and references.
```

Guidelines:

- The filename becomes the URL: `/blog/my-tutorial`.
- Put images in `public/images/` and reference them as `/images/...`.
- Root-relative links and image paths are prefixed with `site.base_path` at build time; write links such as `[contact](/contact)` normally.
- Use `.webp`, `.png`, or `.jpg` for images processed by `ImageMod`; SVG needs `format="svg"` or should be rasterized first.
- `faqs` is optional. Each `{ question, answer }` pair renders visually on the article and is emitted as `FAQPage` structured data. Do not add FAQ schema for questions that are not visible on the page.
- Set `draft: true` to hide a post. Use `pnpm dev` or pass `--buildDrafts` to preview drafts.
- Categories and tags are generated automatically from frontmatter.
- Author name in frontmatter must match an author file in `src/content/authors/`.
- Add internal links to related tutorials and topic hubs so content clusters stay connected.

## Deployment

The build output is static HTML and generated discovery files in `dist/`.

- **GitHub Pages (current):** `.github/workflows/deploy-to-github-pages.yml` builds and deploys on pushes to `main`. Defaults build for `https://minemeraj.github.io` with base path `/`. Override with the repository variable `SITE_URL` when the custom domain is live. Do not reuse the old `/portfolio` project-site path.
- **Cloudflare Workers (custom domain target):** `wrangler.jsonc` configures the `shahriarrabbani-portfolio` Worker with `dist` as static assets and `src/worker.js` as the entry point. Deploy only after the domain is an active Cloudflare zone, then attach `shahriarrabbani.de` as a custom domain. Use the Worker build environment variables so Markdown negotiation links are emitted.
- **Netlify:** `netlify.toml` runs `pnpm build` and publishes `dist`. Set `SITE_URL` and `SITE_BASE_PATH` in the build environment for whichever host is canonical.
- After each deploy, verify `robots.txt`, `sitemap-index.xml`, `rss.xml`, `llms.txt`, a per-page `.md`, and `.well-known` files with `curl`, then rerun Lighthouse on desktop and mobile.

### Worker smoke test

```bash
curl -sI -H "Accept: text/markdown" https://shahriarrabbani.de/blog/what-is-an-sbom
curl -sI -H "Accept: text/html, text/markdown;q=0.5" https://shahriarrabbani.de/blog/what-is-an-sbom
curl -s -H "Accept: text/markdown" "https://shahriarrabbani.de/.well-known/search?q=cyclonedx+maven"
curl -s -H "Accept: application/json" "https://shahriarrabbani.de/.well-known/search?q=dependency+track+upload"
```

The first request should return `200`, `Content-Type: text/markdown; charset=utf-8`, and `Vary: Accept`. The second should return HTML. Search responses include `Accept-Query: text/plain, application/json`.

## License and Credits

- Template: [Astroplate](https://github.com/zeon-studio/astroplate) by Zeon Studio, MIT licensed. See `LICENSE`.
- Astroplate documentation and agent guidance remain in `.agents/` and `AGENTS.md`.
- Template demo images were replaced with illustrations generated for this project; SVG sources and rasterized WebP files live in `public/images/`.
