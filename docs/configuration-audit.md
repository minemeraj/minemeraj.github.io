# Configuration and Agent Readiness Audit

Date: 2026-12-24

Scope: `C:\workspaces\Blog\portfolio`. The goal was to make every rendered
site identity, URL, locale, author, contact, and discovery value configurable
from central settings, without faking protocols or deploy capabilities.

## Configuration Sources

| Source | Controls |
| --- | --- |
| `src/config/config.json` | Site title, default origin, language, Open Graph locale, theme name, favicon/logo, settings, announcement, contact form endpoint and subject, copyright, navigation button, GTM, Disqus, author identity and bio, meta description/image, verification tokens, IndexNow key, and LLM/discovery generation flags |
| `src/config/social.json` | Rendered social links and schema.org `sameAs` profile links |
| `src/config/menu.json` | Header, dropdown, and footer navigation |
| `src/config/theme.json` | Theme colors, fonts, and generated CSS tokens |
| `SITE_URL` / `SITE_BASE_PATH` | Per-build public origin and base path; override `config.site.base_url` and `config.site.base_path` |
| `AGENT_RUNTIME` / `PUBLIC_AGENT_RUNTIME` | Align build-time discovery and Astro-page Worker metadata with the selected runtime |
| `src/content/agent-skills/**/SKILL.md` | Agent skill templates with `{{SITE_URL}}`, `{{SITE_NAME}}`, and `{{AUTHOR}}` tokens rendered at build time |
| `.agents/skills/self-improvement/SKILL.md` | Project-local self-improvement workflow; logs go to `.learnings/` |

## Resolved Hardcoding

| Area | Before | After |
| --- | --- | --- |
| Structured data | GitHub URL, avatar, job title, author bio, and language hardcoded in `src/lib/schema.ts` | `config.metadata.*`, `config.site.language`, and `social.json` |
| Base metadata | `lang="en"`, `en_US`, `astroplate` theme name, and author keyword hardcoded in `Base.astro` | `config.site.language`, `config.site.locale`, `config.site.theme_name`, `config.metadata.meta_author` |
| RSS | Site title, description, and fallback author hardcoded in `rss.xml.ts` | `config.site.title`, `config.metadata.meta_description`, `config.metadata.meta_author`, `config.site.language` |
| Pages | Brand, author, and contact subject repeated in page metadata, schema, and FAQ copy | Config-driven title, author, and subject values in affected Astro pages and `src/data/topics.ts` |
| Agent skills | `shahriarrabbani.de`, author, and brand hardcoded in `public/.well-known/agent-skills` | Moved to `src/content/agent-skills`; build renders tokens into `dist/.well-known/agent-skills` and computes SHA-256 digests from rendered bytes |
| Worker search copy | Brand name hardcoded in `src/worker.js` | Reads `src/config/config.json` at bundle time |
| discovery scripts | Brand name hardcoded in `robots.txt` comment | Reads `config.site.title` |
| Tutorial covers | Brand and hostname hardcoded in `scripts/generateTutorialCovers.mjs` | Reads site title and `SITE_URL`/base URL; rerun the script when branding or domain changes |
| LLM generator | Ignored configured base path during SSR route discovery | Reads base path from `getSiteConfig(process.env)` |
| Images | Content referenced `.webp` exports; rasterized images hid editable SVG sources | Visible images use SVG directly; German variants live in `public/images/de/`; `ImageMod` serves SVG natively |
| Localization | Single-language pages and content with English-only shared UI | English root + German `/de` routes, collections, localized UI/schema/meta/hreflang, per-language RSS, `llms.txt`, Markdown, and search index |

## Deliberately External or Manual

These are deployment/content inputs rather than rendered site configuration:

1. `params.contact_form_action` is still the placeholder
   `https://formspree.io/f/YOUR_FORM_ID`. Set a real Formspree or POST endpoint
   and set `params.contact_form_subject` if needed.
2. `seo.google_site_verification` and `seo.bing_site_verification` are empty
   until real Search Console and Bing Webmaster properties exist.
3. `seo.indexnow_key` is configurable in `config.json`. Rotate it and rebuild
   when moving to a new canonical host; the generated key file is
   `dist/<indexnow_key>.txt`.
4. `site.base_url` is the default custom origin, but live GitHub Pages builds
   use the repository variable `SITE_URL` from
   `.github/workflows/deploy-to-github-pages.yml`. Set that variable for the
   active canonical host.
5. `wrangler.jsonc` still contains deployment-specific Worker name and
   compatibility settings. Change the Worker name there before deploying to a
   different Cloudflare account.
6. `wrangler.jsonc`, `netlify.toml`, and GitHub Actions are host deployment
   configs. Cloudflare custom-domain attachment and DNS delegation remain manual.
7. Tutorial frontmatter `author` values, author markdown profile, about page
   prose, and privacy-policy prose are content data. Changing the author identity
   in `config.json` updates generated metadata and bylines, but authored Markdown
   files should be reviewed for name-specific prose.
8. `package.json` name/description/author are package metadata, not rendered site
   configuration.
9. Images are committed SVG assets now. Rerun `pnpm run generate-images` after
   changing brand text, domain, or translations; that rebuilds English tutorial
   covers, localized German SVGs, and editable OG SVG/PNG cards.
   Social preview images remain PNG because many social crawlers reject SVG.
10. Cloudflare Worker Markdown negotiation, search, and custom discovery response
    types remain unavailable on GitHub Pages until the Worker/domain is deployed.

## Self-Improvement Agent Support

Added `.agents/skills/self-improvement/SKILL.md` plus `.learnings/` templates for
errors, learnings, and feature requests. `AGENTS.md` now references the skill.
No daemon, timer, hook, or auto-commit loop is enabled yet. The skill defines the
capture, validation, promotion, privacy, rollback, and daemon boundaries so a
future daemon can process `.learnings/` without inventing behavior.

## Verification

Run after configuration changes:

```bash
pnpm check
SITE_URL=https://minemeraj.github.io SITE_BASE_PATH=/ pnpm build
```

Confirm generated outputs:

- `dist/.well-known/agent-skills/index.json` digests match rendered
  `SKILL.md` bytes.
- Rendered skills contain no `{{...}}` tokens.
- `robots.txt`, sitemap, RSS, canonical tags, JSON-LD, and `llms.txt` use the
  build's `SITE_URL`/`SITE_BASE_PATH`.
- Worker bundle succeeds with `wrangler deploy --dry-run` (JSON config import).
- German pages under `dist/de/` use `lang="de"`, German canonical/meta text,
  `/de/...` internal links, German SVG paths, and `hreflang` alternates.
- `dist/llms.txt`/`dist/de/llms.txt`, `dist/llms-full.txt`/`dist/de/llms-full.txt`,
  and all page `.md` alternates exist.
- Sitemap includes English and German indexable URLs and excludes noindex
  routes and paginated archives.
- Search index includes both languages; search modal filters by locale.
