---
name: astro-technical-blog
description: Plan, build, or debug an Astro blog for technical content using Markdown content collections, canonical metadata, sitemaps, RSS, llms.txt generation, and static or edge deployment. Use when working on an Astro-based tutorial or documentation site.
license: CC-BY-4.0
metadata:
  author: Shahriar Robbani
  displayName: Astro Technical Blog
  homepage: https://shahriarrabbani.de/topics/astro
  tags: "astro, markdown, static-site, publishing"
---

# Astro Technical Blog

Use this skill for content-first Astro sites that publish tutorials, docs, or courses. Favor Markdown in the repository, typed frontmatter, and build-time generation.

## Implementation pattern

1. **Content model**
   - Store posts as Markdown or MDX under `src/content/blog`.
   - Use a glob loader and validate required fields: title, description, date, updated, author, categories, tags, optional keywords and FAQs.
   - Keep draft filtering in the content helper so drafts do not leak into listings, sitemap, or Markdown output.
2. **Configuration**
   - Set `site` and `base` from environment overrides (`SITE_URL`, `SITE_BASE_PATH`) so the same code deploys to a preview host and a custom domain.
   - Use `trailingSlash: "never"` consistently and make URL helpers the only place that joins origin, base, and path.
   - Filter thin taxonomy and 404 pages out of the sitemap.
3. **Build-time discovery files**
   - Generate `llms.txt`, `llms-full.txt`, and per-page `.md` files from built HTML after `astro build`.
   - Generate `robots.txt` at the output root rather than hand-editing the public directory.
   - Ensure generated files use the same `SITE_URL` and `SITE_BASE_PATH` as the HTML.
   - If using a custom edge runtime, generate catalogs and search indexes at build time and serve them through static assets.
4. **Markdown negotiation (optional)**
   - A static host cannot vary responses by `Accept`. Use an edge Worker if needed.
   - For GET/HEAD page requests with `Accept: text/markdown`, map `/path` to `/path.md` (and `/` to `/index.md`), return `Content-Type: text/markdown; charset=utf-8`, and always send `Vary: Accept`.
   - Do not return Markdown when the client prefers HTML.
5. **Deployment**
   - GitHub Pages, Cloudflare Workers static assets, and similar hosts serve generated `dist/` output.
   - Attach a custom domain only after DNS points to the host; keep canonical URLs aligned with the live host.
   - Cache static assets by content hash; keep HTML and discovery files revalidating.

## Guardrails

- Do not invent frontmatter fields that the schema does not validate.
- Do not hard-code a domain in `public/robots.txt` when environment overrides exist.
- Do not claim edge behavior on a host that only serves static files.
- Verify generated files after every build with `curl` or a local preview.

## References

- Astro content collections: https://docs.astro.build/en/guides/content-collections/
- Astro sitemap integration: https://docs.astro.build/en/guides/integrations-guide/sitemap/
- Cloudflare Workers static assets: https://developers.cloudflare.com/workers/static-assets/
- Example site guides: https://shahriarrabbani.de/topics/astro
