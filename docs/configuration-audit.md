# Configuration and Readiness Audit

Date: 2026-12-24

Scope: `C:\workspaces\Blog\portfolio`. The site is a bilingual personal consultancy and technical publication for Shahriar Robbani, built with Astro 7 and deployed as static assets behind a Cloudflare Worker.

## Configuration Sources

| Source | Controls |
| --- | --- |
| `src/config/config.json` | Site title (`Shahriar Robbani`), canonical base URL (`https://shahriarrabbani.de`), language/locale defaults, theme name, logo/favicon, settings, contact form endpoint (`/api/contact`), contact subject, copyright, nav button, author identity/avatar/bio, metadata images/descriptions, verification tokens, IndexNow key, LLM/discovery flags |
| `src/config/social.json` | Social links and schema `sameAs` (GitHub `shahriarspace`) |
| `src/config/menu.json` | Reference navigation data |
| `src/config/theme.json` | Colors, fonts, generated Tailwind theme tokens |
| `SITE_URL` / `SITE_BASE_PATH` | Per-build canonical origin and base path override |
| `AGENT_RUNTIME` / `PUBLIC_AGENT_RUNTIME` | Align build-time discovery and Worker metadata |
| `src/i18n/ui.ts` | English/German UI strings, navigation, footer, metadata, schema copy |
| `src/data/siteContent.ts` | Localized copy for Home, Expertise, Projects, Consulting, Contact |
| `src/data/topics*.ts`, `courses*.ts` | Topic hubs and course cards |
| `src/content/blog/`, `src/content/blog-de/` | Article pairs |
| `src/content/about/`, `about-de/`, `pages/`, `pages-de/` | Profile and policy content |
| `src/content/agent-skills/**/SKILL.md` | Template-rendered agent skill documents |
| `.agents/skills/self-improvement/SKILL.md` | Project-local self-improvement workflow; logs in `.learnings/` |

## Resolved Configuration Work

| Area | Current state |
| --- | --- |
| Brand | Personal identity `Shahriar Robbani`; The Weekend Projects references removed from source and generated output |
| Domain | Build accepts `SITE_URL`; production default is `https://shahriarrabbani.de` |
| Contact form | Posts to Worker `/api/contact` and `/de/api/contact`; provider configured through Worker env variables; placeholder Formspree removed |
| Structured data | Person-first schema; removed The Weekend Projects Organization; BlogPosting/Course/Service use Person provider/author; localized `inLanguage` |
| Base metadata | `lang`, `og:locale`, `theme-name`, canonical, hreflang, OG image, RSS/llms links localized |
| Routes | New Home/About/Expertise/Projects/Articles/Consulting/Contact; `/services` and `/authors/*` removed; `/courses` and `/topics/*` retained |
| Images | Visible assets are SVG; localized German SVGs under `public/images/de/`; unused gradient-heavy illustrations removed; OG cards keep PNG + editable SVG source |
| Localization | English root + German `/de`; shared page components and localized content collections; localized RSS, sitemap, Markdown, `llms.txt`, search, images |
| Discovery scripts | Render skills from templates; generate localized `llms.txt`/`llms-full.txt`; build search index for EN/DE |
| Worker | Markdown negotiation, search with German tokenization, contact endpoint with validation/honeypot/origin check/provider enforcement |

## External / Manual Inputs

1. **Worker contact delivery**: set `CONTACT_FROM`, `CONTACT_TO`, and either a Cloudflare `send_email` binding named `CONTACT_EMAIL` or `RESEND_API_KEY` as a Worker secret. Until configured, `/api/contact` returns `503`; no email is sent or faked.
2. **Domain and Worker deployment**: `shahriarrabbani.de` must be an active Cloudflare zone; build with `SITE_URL=https://shahriarrabbani.de` and attach the Worker custom domain. The current GitHub Pages workflow remains static fallback until cutover.
3. **Search engine verification**: `seo.google_site_verification` and `seo.bing_site_verification` remain empty until real console properties exist.
4. **IndexNow**: rotate `seo.indexnow_key` if moving canonical origin and rebuild.
5. **Profile links**: `social.json` uses `https://github.com/shahriarspace`; add other verified profiles only when available.
6. **Courses data**: `courses.ts` and `courses-de.ts` contain illustrative in-development entries; update before presenting as live courses.
7. **Authored prose**: `about` and `privacy-policy` Markdown are content; review when identity/contact provider changes.
8. **Agent skills and Worker API docs** remain English technical artifacts; human-facing site is fully EN/DE.

## Verification Performed

```bash
pnpm check
SITE_URL=https://shahriarrabbani.de SITE_BASE_PATH=/ pnpm build
pnpm run generate-images
```

Verified:

- `pnpm check`: 0 errors, 0 warnings, 0 hints.
- Build: 113 HTML pages (56 DE), 56 Markdown alternates, 58 sitemap URLs (29 DE), 56 search-index entries (28 DE), 26 client-search article entries (13 DE).
- Generated output contains no `The Weekend Projects`, `theweekendprojects`, `YOUR_FORM_ID`, or `Formspree` strings.
- No retired `/services` or `/authors` pages generated; no dead internal links or missing images.
- New routes exist in EN and DE: `/expertise`, `/projects`, `/consulting`, `/contact`, `/courses`, `/privacy-policy`, plus new CRA article.
- JSON-LD parses; graph uses `WebSite`, `Person`, and page-specific types; no Organization schema for The Weekend Projects.
- German pages: `lang="de"`, German canonical/meta, localized internal links, German SVG/OG paths, `hreflang` alternates.
- Worker local checks: German Markdown negotiation, German search, contact 200 EN/DE with mock Resend endpoint, invalid email 400, bad origin 403, GET 405, honeypot suppressed delivery.
- Responsive CDP checks at 390 px: no horizontal overflow on home, projects, consulting, contact, or CRA article EN/DE.
- Lighthouse: desktop home and consulting 100 across Performance/Accessibility/Best Practices/SEO; mobile CRA article 97 Performance, 100 Accessibility/Best Practices/SEO.

Remaining live cutover checks require the active Cloudflare zone/Worker deploy and real contact provider configuration.
