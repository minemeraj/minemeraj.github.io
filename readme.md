# The Weekend Projects — Portfolio

Personal portfolio for Shahriar Robbani. The site publishes tutorials, presents upcoming courses, and sells consulting, workshops, and technical content services.

Built on the free MIT-licensed [Astroplate](https://github.com/zeon-studio/astroplate) template with Astro 7, Tailwind CSS v4, TypeScript, and React islands.

- Live site: https://minemeraj.github.io/portfolio/
- Repository: https://github.com/minemeraj/portfolio

## Features

- Homepage with hero, three service pillars, and latest tutorials
- Tutorials/blog with categories, tags, related posts, search, sitemap, RSS-friendly metadata, and dark mode
- `/courses` page with sample course cards driven by a typed data file
- `/services` page with offers, deliverables, and a four-step process
- Contact form ready for a Formspree endpoint
- Markdown-based author profile and tutorial posts
- Offline, self-hosted fonts (Heebo and Signika via Fontsource)
- LLM-friendly output (`llms.txt`, `llms-full.txt`, and per-page `.md` files)
- GitHub Pages workflow, Netlify config, and Cloudflare Workers config included

## Requirements

- Node.js 22+
- pnpm 11+

## Commands

```bash
pnpm install
pnpm dev       # local dev server
pnpm build     # production build to dist/
pnpm preview   # preview the production build
pnpm check     # Astro type/diagnostics check
```

## Project Structure

```text
src/
├─ config/
│  ├─ config.json         # Site title, URL, SEO, contact form action, features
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
│  ├─ courses.ts          # Course cards on /courses
│  └─ services.ts         # Service cards on /services
├─ pages/
│  ├─ courses.astro
│  ├─ services.astro
│  ├─ contact.astro
│  └─ ...
└─ styles/                # Tailwind entry point and generated theme variables
public/
├─ favicon.svg
└─ images/                # Covers, avatar, OG image
```

## Configuration to Review Before Publishing

1. **Contact form**
   - Current `params.contact_form_action` in `src/config/config.json` is `https://formspree.io/f/YOUR_FORM_ID`.
   - Create a Formspree form (or another POST endpoint) and replace `YOUR_FORM_ID`.
   - The form will not deliver mail until this is set.
2. **Social links**
   - GitHub is set to `https://github.com/minemeraj` in `src/config/social.json` and `src/content/authors/shahriar-robbani.md`.
   - Add LinkedIn, X, or other profiles to those files when ready.
3. **Author profile and brand**
   - Review `src/content/about/-index.md`, `src/content/authors/shahriar-robbani.md`, and the brand copy in `src/config/config.json`.
   - Current brand is The Weekend Projects; change it if your portfolio uses another name.
4. **Tutorials**
   - Three starter posts live in `src/content/blog/`. Keep, edit, or replace them.
5. **Courses and services**
   - Edit `src/data/courses.ts` and `src/data/services.ts`. The starter entries are illustrative and marked "In development".
6. **Site URL and base path**
   - `src/config/config.json` currently uses `base_url: "https://minemeraj.github.io"` and `base_path: "/portfolio"` for GitHub Pages.
   - For a custom domain or `<username>.github.io` repository, update `base_url` and `base_path` and re-run `pnpm build`.

## Publishing a Tutorial

Create `src/content/blog/my-tutorial.md`:

```md
---
title: "My Tutorial Title"
meta_title: "My Tutorial Title"
description: "One or two sentences for search and cards."
date: 2026-12-30T09:00:00Z
image: "/images/my-cover.webp"
categories: ["Software Supply Chain"]
author: "Shahriar Robbani"
tags: ["sbom", "security"]
draft: false
---

Tutorial content goes here.
```

Guidelines:

- The filename becomes the URL: `/blog/my-tutorial`.
- Put images in `public/images/` and reference them as `/images/...`.
- Root-relative links and image paths in Markdown/MDX are automatically prefixed with `site.base_path` at build time, so write links such as `[contact](/contact)` normally.
- Use `.webp`, `.png`, or `.jpg` for images processed by `ImageMod`; SVG needs `format="svg"` or should be rasterized first.
- Set `draft: true` to hide a post from production builds. Use `pnpm dev` or `pnpm build -- --buildDrafts` to preview drafts.
- Categories and tags are generated automatically from frontmatter.
- Author name in frontmatter must match an author file in `src/content/authors/` (slugified).

## Updating Courses and Services

Edit the typed arrays in:

- `src/data/courses.ts`
- `src/data/services.ts`

The page layouts render whatever is in those arrays. To add a course or service, copy an existing object and change its fields.

## Homepage and Section Content

- Hero copy and feature blocks: `src/content/homepage/-index.md`
- CTA banner: `src/content/sections/call-to-action.md`
- Testimonials: `src/content/sections/testimonial.md` (disabled by default; add real testimonials before enabling)
- Navigation: `src/config/menu.json`

## Deployment

The build output is static HTML in `dist/`.

- **GitHub Pages**: `.github/workflows/deploy-to-github-pages.yml` builds and deploys on pushes to `main`. The site is live at https://minemeraj.github.io/portfolio/.
  - Project site: keep `base_url` as the origin and set `base_path` to `/<repo-name>`.
  - User site or custom domain: set `base_url` to the public origin and `base_path` to `/`.
- **Netlify**: `netlify.toml` runs `pnpm build` and publishes `dist`. Set `base_path` to `/` for a root-domain deploy unless using a subpath.
- **Cloudflare Workers**: `wrangler.jsonc` is configured; run `pnpm run deploy:cf-workers` after authenticating Wrangler. Set `base_path` to `/`.
- Keep `site.base_url` and `site.base_path` aligned with the host so sitemaps, canonical URLs, and social images are correct.

## License and Credits

- Template: [Astroplate](https://github.com/zeon-studio/astroplate) by Zeon Studio, MIT licensed. See `LICENSE`.
- Astroplate documentation and agent guidance remain in `.agents/` and `AGENTS.md`.
- Template demo images were replaced with illustrations generated for this project; SVG sources and rasterized WebP files live in `public/images/`.
