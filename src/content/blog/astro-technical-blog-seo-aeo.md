---
title: "Astro SEO and AEO Guide for a Technical Blog"
meta_title: "Astro SEO and AEO Guide for Technical Blogs"
description: "Make an Astro technical blog discoverable to search engines and AI agents with canonical URLs, structured data, sitemaps, Markdown and llms.txt."
date: 2026-12-22T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/tutorial-astro-seo-aeo.svg"
categories: ["Developer Tools"]
author: "Shahriar Robbani"
tags: ["astro", "seo", "aeo", "llms-txt", "agent-discovery"]
keywords:
  - "astro seo tutorial"
  - "astro technical blog"
  - "llms.txt tutorial"
  - "answer engine optimization"
  - "markdown negotiation"
  - "agent skills discovery"
draft: false
faqs:
  - question: "What is the difference between SEO and AEO?"
    answer: "SEO aims to help search engines crawl, understand, and rank pages. AEO, or answer engine optimization, aims to help search engines and AI answer systems find a direct, accurate answer and cite the page. The technical work overlaps heavily: crawlable content, clear structure, canonical URLs, and accurate structured data help both."
  - question: "Does llms.txt improve Google rankings?"
    answer: "There is no evidence that llms.txt directly affects Google search rankings. It is a proposed convention for giving language models and agents a curated index of useful content. Publish it if you want to support those consumers, but treat it as an addition to solid SEO, not a replacement."
  - question: "How can an Astro site return Markdown based on the Accept header?"
    answer: "A purely static host cannot vary a response by Accept. You can publish .md files next to pages and link them with link rel=\"alternate\" type=\"text/markdown\". For real content negotiation, put a small edge Worker in front of the static assets that checks Accept and serves the .md file with Content-Type text/markdown and Vary: Accept."
  - question: "Should I allow AI crawlers to train on my technical blog?"
    answer: "That is a business choice. Allowing search and live AI retrieval can increase citations and referral traffic while reserving model training. State the preference clearly in robots.txt and Content-Signal or Content-Usage directives, and remember that these are signals, not technical enforcement."
  - question: "What structured data does a technical blog need?"
    answer: "A practical baseline is WebSite, Person, Organization, BlogPosting, BreadcrumbList, and WebPage or CollectionPage types. Add FAQPage only when real questions and answers are visible on the page. Skip review, rating, and price markup unless you have real data."
---

> **TL;DR:** Astro can support SEO and AEO well when pages ship crawlable HTML, one canonical origin, accurate structured data, a sitemap, RSS, `llms.txt`, and Markdown alternatives. Publish agent metadata only for services that exist, and use an edge Worker when real Markdown negotiation or search is needed.

An Astro blog is fast by default, but speed alone does not make it discoverable. Search engines need clean URLs and structured meaning. AI answer engines and agents need content that is easy to retrieve, distinguish, and cite. This guide covers the patterns I use on this site: build-time files, structured data, and an optional edge layer for Markdown negotiation.

Every pattern here is implemented in this repository. I avoid listing a checklist feature as "done" unless there is a real endpoint or file behind it.

## 1. Make the origin and base path configurable

Hard-coded domains cause duplicate content, broken canonical tags, and stale sitemap URLs when a site moves. Read the deployment origin from the build environment:

```js
// scripts/siteConfig.mjs
const configuredUrl = env.SITE_URL || config.site.base_url;
const siteUrl = configuredUrl.replace(/\/+$/, "");
const rawBase = env.SITE_BASE_PATH ?? config.site.base_path ?? "/";
```

Then use those values everywhere: `astro.config.mjs` (`site`, `base`), layout canonical tags, Open Graph URLs, sitemap, RSS, `robots.txt`, `llms.txt`, and per-page Markdown. A preview deployment can build with its own `SITE_URL` without changing code.

The same build can be deployed with `SITE_URL=https://minemeraj.github.io` while a custom domain is pending, then rebuilt with `SITE_URL=https://shahriarrobbani.com` once DNS is live. One rule: canonical URLs must always match the host actually serving the page.

### 2. Emit clean metadata in one layout

Put title, description, canonical URL, robots directives, Open Graph, Twitter cards, RSS discovery, and JSON-LD in a single base layout. In Astro, a typical head contains:

```astro
<link rel="canonical" href={canonicalHref} />
<meta name="robots" content={robotsContent} />
<meta property="og:url" content={canonicalHref} />
<meta property="og:type" content={ogType} />
<link
  rel="alternate"
  type="application/rss+xml"
  title="Shahriar Robbani RSS feed"
  href={withBase("/rss.xml")}
/>
<link rel="describedby" type="text/plain" href={withBase("/llms.txt")} />
<link rel="alternate" type="text/markdown" href={markdownHref} />
```

Two details are easy to miss:

- **Noindex pages must be consistent.** Tags, draft-thin archives, and the 404 page should not appear in the sitemap or `llms.txt`. If a page has `noindex`, do not advertise a Markdown alternate that only exists for indexed content.
- **Structured data should be a graph.** One script with `@graph`, stable `@id` values, and references such as `author: { "@id": ".../#person" }` gives parsers a connected picture instead of isolated fragments.

### 3. Use useful schema types, not exotic ones

For this site the graph includes:

- `WebSite` with publisher and author references.
- `Person` for the author, with `knowsAbout`, `image`, and `sameAs` links that are real.
- `Organization` for the publication.
- `BlogPosting` for articles, with `datePublished`, `dateModified`, `headline`, `image`, `author`, `publisher`, and `mainEntityOfPage`.
- `BreadcrumbList` on inner pages.
- `CollectionPage` and `ItemList` on tutorial, topic, and course listings.
- `Course` and `Service` items for real offerings.
- `FAQPage` where the questions and answers are visible on the page.

Do not add `AggregateRating`, `Review`, fake `PriceRange`, or invented credentials. Validators catch mismatches quickly, and honest data is less maintenance.

## 4. Build discovery files from the same data

The `@astrojs/sitemap` integration produces `sitemap-index.xml` and `sitemap-0.xml`. Filter thin pages out:

```js
function sitemapFilter(page) {
  const pathname = new URL(page).pathname;
  return !(
    pathname === "/tags" ||
    pathname.startsWith("/tags/") ||
    pathname === "/404" ||
    pathname.startsWith("/404/")
  );
}
```

Then generate the rest after `astro build`:

- **`rss.xml`** as a static Astro endpoint, using absolute URLs and real publish dates.
- **`robots.txt`** at the output root, generated from `SITE_URL`, not copied from `public/`. Reference the absolute sitemap index. Include explicit search, AI answer, and training preference signals. For this site the policy is: search and AI input allowed, model training not allowed.
- **`llms.txt`** with a curated, grouped list of important pages and their Markdown URLs. Exclude tags and other low-signal pages.
- **`llms-full.txt`** with the full text of those pages for consumers that want one document.
- **Per-page `.md` files** at the same path as the HTML page, such as `/blog/what-is-an-sbom.md` and `/index.md`. Exclude noindex pages.
- **An IndexNow key file** at `/<key>.txt` if you plan to submit new URLs to IndexNow-participating search engines.
- **A search index JSON** for an edge search endpoint, built from the same Markdown files.

One pitfall: if a post-build script generates files, it must read the same `SITE_URL` and `SITE_BASE_PATH` environment variables as the Astro build. Otherwise the HTML says one domain and `llms.txt` says another.

### 5. Publish real agent skills metadata

The Agent Skills discovery convention publishes an index at `/.well-known/agent-skills/index.json`. Each entry needs `name`, `type`, `description`, `url`, and a `sha256:` digest of the actual artifact. The index looks like this:

```json
{
  "$schema": "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
  "skills": [
    {
      "name": "software-supply-chain-security",
      "type": "skill-md",
      "description": "Plan and review SBOM generation and Dependency-Track workflows.",
      "url": "https://shahriarrobbani.com/.well-known/agent-skills/software-supply-chain-security/SKILL.md",
      "digest": "sha256:..."
    }
  ]
}
```

Generate the digest from the exact bytes of each `SKILL.md`. Serve the file with a Markdown content type. This is useful for agents that want a reusable procedure, such as a Spring Boot production review or this SEO checklist. It is not a substitute for the articles themselves.

### 6. Add honest catalogs and headers

If you publish agent skills, an AI Catalog at `/.well-known/ai-catalog.json` can list them using the AI Catalog specification's `specVersion` and `entries` array. An API catalog at `/.well-known/api-catalog` can describe a real search endpoint. An edge runtime can also send `Link` headers pointing to those catalogs.

Do not add MCP server cards, A2A cards, OAuth discovery, or payment protocol files unless those services exist. A scanner that checks for a file may give you a point for returning JSON, but downstream agents will discover the content is meaningless or broken.

## 7. Negotiate Markdown only where you can

Static hosts like GitHub Pages serve files as they are. They cannot inspect `Accept: text/markdown` and choose a different representation. Publishing `.md` files still helps agents that know to fetch them.

On Cloudflare Workers with static assets, a small Worker in front of the assets can:

1. Check for `GET` or `HEAD` on a page path.
2. If `Accept` includes `text/markdown`, request the matching `.md` file from the assets binding.
3. Return it with `Content-Type: text/markdown; charset=utf-8` and `Vary: Accept`.
4. Fall back to the HTML page and still add `Vary: Accept`.

Be careful not to serve Markdown when the client explicitly prefers HTML. Only negotiate when Markdown is requested without HTML winning the preference. In testing, check both:

```bash
curl -sI -H "Accept: text/markdown" https://shahriarrobbani.com/blog/what-is-an-sbom
curl -sI -H "Accept: text/html" https://shahriarrobbani.com/blog/what-is-an-sbom
```

### 8. Add a real search endpoint if you claim one

If the Worker exposes `/.well-known/search`, it should return useful Markdown for a query and advertise the supported query formats. A minimal response:

```http
HTTP/1.1 200 OK
Content-Type: text/markdown; charset=utf-8
Accept-Query: text/plain, application/json
Vary: Accept, Accept-Query
```

The body starts with `# Search results` and lists matching pages with URLs and descriptions. Support `HEAD` and GET without a query with documentation. Search over a static JSON index generated at build time. Do not claim an API you do not serve.

## 9. Answer questions directly in the content

Markup matters less than whether the page answers the query. For every tutorial and comparison:

- Open with a one-paragraph answer a person can read without scrolling.
- Use descriptive H2 headings phrased as the questions people ask.
- Put commands, configuration, and caveats next to the explanation.
- Add an FAQ only for real follow-up questions, with short direct answers.
- Link to related tutorials, topic hubs, courses, or services so the cluster is easy to explore.

For example, [What Is an SBOM and Why Should Your Team Care?](/blog/what-is-an-sbom) defines the term in the first sentence, [CycloneDX vs SPDX](/blog/cyclonedx-vs-spdx) starts with a direct recommendation, and the [SBOM topic hub](/topics/sbom) gathers the whole cluster.

### 10. Verify after deployment

After each deploy:

1. Check `robots.txt`, `sitemap-index.xml`, `rss.xml`, `llms.txt`, and a per-page `.md` URL with `curl -I` and confirm status and content type.
2. Validate the JSON-LD on home, a tutorial, a topic hub, courses, and services.
3. Run Lighthouse on mobile and desktop.
4. Submit the sitemap in Google Search Console and Bing Webmaster Tools.
5. Test agent scanners, but read what they actually requested. A missing score may reflect a custom domain that is not live yet, not a missing feature.

### What not to do

- Do not hand-write a static `robots.txt` that points at an old preview URL.
- Do not put placeholder verification tokens or fabricated review markup in production.
- Do not create a `llms.txt` full of thin pages just to increase its size.
- Do not claim Markdown negotiation on a host that cannot vary by `Accept`.
- Do not treat any single file or scanner score as a substitute for helpful, verifiable content.

## Keep reading

- [Why I Built This Site with Astro](/blog/why-i-built-this-site-with-astro)
- [Astro for Technical Content topic hub](/topics/astro)
- [Astro for Technical Content course](/courses)
- [Consulting and technical content support](/consulting)

For focused help applying this workflow, see [consulting](/consulting).

## References

- [Astro sitemap integration](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [Astro content collections](https://docs.astro.build/en/guides/content-collections/)
- [Agent Skills discovery index](https://schemas.agentskills.io/discovery/0.2.0/schema.json)
- [AI Catalog specification](https://ai-catalog.io/spec)
- [llms.txt proposal](https://llmstxt.org/)
- [Google Search Central: structured data](https://developers.google.com/search/docs/appearance/structured-data)
- [Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/)
