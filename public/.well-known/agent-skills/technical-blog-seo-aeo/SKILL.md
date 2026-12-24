---
name: technical-blog-seo-aeo
description: "Audit or plan a technical blog for search engines and AI answer engines: canonical URLs, structured data, sitemaps, RSS, llms.txt, per-page Markdown, agent skills discovery, and honest content clusters. Use when improving SEO, AEO, or agent discoverability for a developer content site."
license: CC-BY-4.0
metadata:
  author: Shahriar Robbani
  displayName: Technical Blog SEO and AEO
  homepage: https://shahriarrabbani.de/topics/astro
  tags: "seo, aeo, llms-txt, agent-discovery, technical-writing"
---

# Technical Blog SEO and AEO

Use this skill to audit a developer blog so search engines can index it and AI answer engines can quote it accurately. Prefer verifiable, low-maintenance artifacts over gimmicks.

## Audit sequence

1. **Technical baseline**
   - Every indexable page has one canonical URL matching the deployed origin and base path.
   - `robots.txt` is served at the origin root and references the absolute sitemap URL.
   - `sitemap-index.xml` / `sitemap-0.xml` list only canonical, indexable pages (no tags, archives, or 404).
   - RSS feed returns valid XML with absolute item URLs.
   - Open Graph and Twitter metadata exist; `og:url` matches canonical.
   - No `noindex` page appears in the sitemap; no important page carries `noindex`.
2. **Structured data**
   - `WebSite`, `Person`, and `Organization` nodes are stable and reference each other by `@id`.
   - Articles use `BlogPosting` with `datePublished`, `dateModified`, `author`, `publisher`, `image`, and `mainEntityOfPage`.
   - Collection pages and hubs add `BreadcrumbList` and meaningful `FAQPage` only when the questions and answers are visible on the page.
   - Validate JSON-LD output against schema.org and Google's rich-result rules. Do not add review, rating, or price markup without real data.
3. **Direct answers and content clusters**
   - Put a short, plain-language answer near the top of each informational page, followed by steps and caveats.
   - Build topic hubs that link tutorials, FAQs, and related courses or services.
   - Use original examples and honest limits; avoid invented benchmarks, testimonials, or certifications.
   - Write author bylines and an about page with real expertise and editorial standards.
4. **Agent and LLM discovery**
   - Publish `llms.txt` (curated index) and optionally `llms-full.txt` and per-page `.md` versions.
   - Advertise Markdown alternates with `<link rel="alternate" type="text/markdown">`.
   - If publishing agent skills, follow the Agent Skills discovery spec: `/.well-known/agent-skills/index.json` with `$schema`, `name`, `type`, `description`, `url`, and a real `sha256:` digest for every skill artifact.
   - Signal crawling preferences honestly in `robots.txt`; distinguish search indexing, AI input/retrieval, and model training.
   - Only claim `api-catalog`, `ai-catalog`, MCP, or A2A support when the endpoints and files actually exist and return the declared media types.
5. **Verification after deploy**
   - Submit the sitemap in Google Search Console and Bing Webmaster Tools.
   - Run Lighthouse (mobile and desktop) on home, tutorial, and hub pages.
   - Fetch robots, sitemap, RSS, llms.txt, Markdown alternates, and `.well-known` files with `curl` and inspect status and `Content-Type`.
   - Re-test with third-party agent-readiness scanners, but treat their score as a hint, not ground truth.

## Guardrails

- Never fake an MCP server, payment protocol, OAuth flow, review count, or customer logo.
- Do not put placeholder tokens in production metadata; empty verification values are better than fake ones.
- Custom domains need real DNS delegation before they can be canonical.
- Static hosts cannot negotiate content by `Accept`; that behavior needs an edge runtime or origin server.

## References

- Agent Skills discovery: https://schemas.agentskills.io/discovery/0.2.0/schema.json
- llms.txt proposal: https://llmstxt.org/
- Google structured data docs: https://developers.google.com/search/docs/appearance/structured-data
- The Weekend Projects Astro guides: https://shahriarrabbani.de/topics/astro
