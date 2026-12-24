---
title: "Why I Built This Site with Astro"
meta_title: "Why I Built This Site with Astro"
description: "Why this site uses Astro: Markdown content collections, fast static pages, bilingual routes, SVG covers and a simple, maintainable publishing workflow."
date: 2026-12-04T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/tutorial-astro.svg"
categories: ["Developer Tools"]
author: "Shahriar Robbani"
tags: ["astro", "markdown", "i18n"]
keywords:
  - "why build a site with Astro"
  - "Astro technical blog"
  - "Astro Markdown content collections"
  - "Astro bilingual site"
draft: false
faqs:
  - question: "Why use Astro instead of WordPress for this site?"
    answer: "This site is mostly technical articles and pages that can be built from Markdown. Astro produces static HTML and CSS without a database or PHP runtime, while still allowing small interactive components where they are useful."
  - question: "How are English and German articles kept in sync?"
    answer: "Each article has an English file and a German file with matching filename, shared taxonomy identifiers, dates and cover basename. Shared page components and localized metadata provide the surrounding routes; translation itself is still a manual editorial step."
  - question: "Does this site need a database or CMS?"
    answer: "No. Content lives in Markdown files, and the site builds to static files. A database or headless CMS would only be worth adding if non-technical editors need a browser editing workflow."
  - question: "How does search work on a static Astro site?"
    answer: "Posts are indexed at build time into JSON, and the browser filters that index for local search. The optional Cloudflare Worker adds a separate search endpoint for agents and Markdown negotiation."
  - question: "Can this site move to another framework or CMS later?"
    answer: "Yes. Markdown content and frontmatter stay portable, and public article paths are independent of the build tool. A migration still requires testing metadata, URLs and discovery outputs."
---

> **TL;DR:** I built this site with Astro because it keeps articles in Markdown, ships fast static HTML, and lets me add bilingual routes, structured metadata and SVG covers without a CMS or a heavy client-side framework. The trade-offs are a build step and manual translation parity between English and German.

## Content stays in Markdown

Every article is a Markdown file with typed frontmatter. That keeps writing local and content portable: migrating an article is copying a file, not exporting rows from a database.

Astro content collections validate frontmatter during the build. A missing title or malformed date becomes a build error instead of a broken page. Each article also stores its own FAQs, categories, tags, cover path and keywords, so listing pages and structured data use the same source.

Bilingual content uses paired collections: `src/content/blog` for English and `src/content/blog-de` for German. Matching filenames keep article URLs and language switching predictable. The cost is honest and visible: every edit must be applied to both language files, and translation remains an editorial task rather than a build-time machine translation step.

### The build and publish loop

The publishing loop is deliberately small. A build validates content, renders pages, generates discovery files, and copies assets into `dist`. Scripts in `scripts/` generate localized tutorial covers, OG cards, `robots.txt`, `llms.txt`, per-page Markdown and the search index from the same content. No manual step edits generated HTML.

Because the output is static, a deploy is a file upload or a Git push. GitHub Pages serves the site as a simple fallback, while a Cloudflare Worker can add runtime responses in front of the same static assets. I can test the build locally, inspect the generated files, and reason about failures without a production server or database.

## Fast pages and small interactive islands

Astro renders pages to HTML and CSS during the build. Most pages need no client-side application code. Interactive pieces such as the search dialog, theme switcher and announcement are isolated islands rather than a full client runtime.

That matters when a reader arrives from a search result or article link on a slow connection. The browser receives readable HTML first, styling is local, and JavaScript is limited to controls that need it.

The optional Cloudflare Worker adds runtime capabilities that a purely static host cannot provide: Markdown negotiation, `Link` headers, corrected discovery content types and a search endpoint for agents. The site still builds to static assets, so the runtime remains an optional edge layer rather than a requirement for reading an article.

## Bilingual routes and reusable page components

The site serves English at `/` and German at `/de`. Shared page components accept a locale prop and read localized copy from one place, which avoids maintaining two copies of the homepage or consulting page markup.

Around the content layer:

- Localized metadata, canonical URLs and `hreflang` alternates come from the layout.
- Visible category and tag labels are translated while the underlying taxonomy identifiers stay stable.
- Article covers and social cards are generated as SVG sources with localized German variants where text appears.
- RSS, `llms.txt`, per-page Markdown, sitemap and search entries are generated at build time for both languages.

Generated assets are inspectable and editable. The cover system is a script that writes SVG files with localized text, and the OG card keeps a PNG export because many social crawlers do not render SVG.

## What I would change later

The current setup fits a one-person technical site: Markdown, Git, a build and static output. It is not the right workflow if a non-technical editorial team needs browser editing, scheduled publishing or a large media library. In that case, a headless CMS or a database-backed CMS would remove manual translation and file management, at the cost of more moving parts.

Two trade-offs are worth naming now:

1. **Translation stays manual.** Matching files and deterministic routes make parity testable, but they do not translate prose automatically or catch subtle drift in technical claims.
2. **Build-time discovery has limits.** Generated files are easy to audit, but runtime features need the Worker deployment. Keep the static fallback honest instead of claiming capabilities the host does not provide.

I would revisit that choice only when the editorial workflow, not the framework, becomes the bottleneck. A second writer, multilingual review steps or scheduled publishing might justify a structured CMS. For a solo technical site, adding a database before those needs exist would increase maintenance without improving the reading experience.

For now, simple files and a reproducible build are the right amount of architecture for a site that publishes technical articles and presents consulting work.

If you are working on an Astro content architecture or technical publishing workflow, see [consulting](/consulting), browse [projects](/projects), or read the [expertise overview](/expertise).

## References

- [Astro content collections](https://docs.astro.build/en/guides/content-collections/)
- [Astro internationalization](https://docs.astro.build/en/guides/internationalization/)
- [Astro image and asset handling](https://docs.astro.build/en/guides/images/)
- [Astro static output](https://docs.astro.build/en/guides/on-demand-rendering/)
