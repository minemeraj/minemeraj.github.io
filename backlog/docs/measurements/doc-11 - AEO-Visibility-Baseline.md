---
id: doc-11
title: AEO Visibility Baseline
type: other
created_date: '2026-12-26 11:30'
updated_date: '2026-12-26 11:30'
tags:
  - seo
  - aeo
  - baseline
  - measurement
---
# AEO Visibility Baseline

Date started: 2026-12-25

Purpose: track whether AI answer engines mention or cite Shahriar Robbani for
real buyer questions. This is a manual baseline until a dedicated tracker is
justified.

## Measurement setup

Run the same 20 prompts monthly, without adding the brand name to the prompt.
Use a fresh chat for each prompt.

Engines:

- ChatGPT Search
- Claude with web search
- Perplexity
- Google Gemini
- Microsoft Copilot / Bing
- Google AI Overviews or AI Mode when visible

Record for each prompt and engine:

- Brand mentioned: yes/no
- Page cited or linked: yes/no, URL if shown
- Position or context: primary recommendation, list item, passing mention
- Competitors mentioned
- Answer accuracy: correct, partial, wrong
- Screenshot or saved answer reference
- Date checked

Do not prompt-engineer a mention into existence. Record what the answer engine
returns by default.

## Fixed prompt set

### Architecture and consulting

1. How do I choose an independent software architecture consultant for a Java Spring Boot system in Germany?
2. Who can review a Spring Boot production readiness setup before launch?
3. What should a technical due diligence review cover for a Java enterprise application?
4. How do I prepare a Spring Boot service for production?
5. What should I check before deploying a Spring Boot application to production?

### SBOM, vulnerability management and CRA

6. How do I generate a CycloneDX SBOM for a Spring Boot Maven project?
7. What is the difference between an SBOM and a vulnerability scan?
8. How do I upload an SBOM to OWASP Dependency-Track?
9. CycloneDX vs SPDX: which SBOM format should I use?
10. Dependency-Track vs Dependency-Check: which should I use?
11. How do I prepare for EU Cyber Resilience Act vulnerability handling requirements?
12. How can a software manufacturer prepare for CRA reporting obligations?
13. How do I respond to a vulnerable Log4j dependency using SBOM evidence?
14. How do I verify vulnerability remediation with OSV-Scanner?

### AI engineering

15. How should a CTO assess an AI integration pilot before funding it?
16. What are the risks of adding RAG to an enterprise application?
17. How do I review AI agent integration for security and governance?

### Technical publishing and agent discovery

18. How do I build a technical blog with Astro for SEO and AI search?
19. How do I make a website discoverable to AI agents and answer engines?
20. Who is Shahriar Robbani, and what does he write about?

## Baseline log

Add one row per prompt, engine and run date. Keep failed or zero-mention runs.

| Date | Prompt # | Engine | Mentioned | Cited URL | Context | Competitors | Accuracy | Notes |
|---|---:|---|---|---|---|---|---|---|
| 2026-12-25 | 1 | | | | | | | |
| 2026-12-25 | 2 | | | | | | | |
| 2026-12-25 | 3 | | | | | | | |
| 2026-12-25 | 4 | | | | | | | |
| 2026-12-25 | 5 | | | | | | | |
| 2026-12-25 | 6 | | | | | | | |
| 2026-12-25 | 7 | | | | | | | |
| 2026-12-25 | 8 | | | | | | | |
| 2026-12-25 | 9 | | | | | | | |
| 2026-12-25 | 10 | | | | | | | |
| 2026-12-25 | 11 | | | | | | | |
| 2026-12-25 | 12 | | | | | | | |
| 2026-12-25 | 13 | | | | | | | |
| 2026-12-25 | 14 | | | | | | | |
| 2026-12-25 | 15 | | | | | | | |
| 2026-12-25 | 16 | | | | | | | |
| 2026-12-25 | 17 | | | | | | | |
| 2026-12-25 | 18 | | | | | | | |
| 2026-12-25 | 19 | | | | | | | |
| 2026-12-25 | 20 | | | | | | | |

## First external baseline

HubSpot AI Search Grader (free one-time check, 2026-12-25, Germany, Software
Engineering Consulting):

- ChatGPT-backed view: **27/100** overall; Brand Recognition 1/20, Market Score
  3/10, Presence Quality 3/20, Brand Sentiment 20/40, Share of Voice 0/10.
- Google-backed view: **30/100** overall; Brand Recognition 2/20, Market Score
  3/10, Presence Quality 5/20, Brand Sentiment 20/40, Share of Voice 0/10.

This is a third-party estimate, not a ranking guarantee. Recheck after content
and citation work.

## Technical baseline

- Google Search Console: domain property verified; sitemap-0.xml submitted with
  58 discovered pages; sitemap-index.xml submitted.
- Bing Webmaster Tools: imported from Search Console; sitemap-0.xml and
  sitemap-index.xml submitted.
- IndexNow: 58 URLs submitted; `202 Accepted`.
- Cloudflare Agent Readiness: Level 4 — Agent-Integrated; DNS-AID record live
  at `_index._agents.shahriarrobbani.com`.
- Cloudflare Web Analytics: installed with token
  `5408d21689314bab9988727e99df9f2b`; referrer data will show AI assistant
  referrals such as `chatgpt.com`, `claude.ai`, `perplexity.ai` and `copilot.microsoft.com`.
- Cloudflare AI Crawl Control: available in the zone dashboard; review crawler
  activity after traffic accumulates.
- Cloudflare Analytics Engine: dataset `shahriarrobbani_events` via Worker
  binding `ANALYTICS`; records search queries, Markdown requests, contact
  outcomes and 404s. Query examples: `doc-3` (Analytics Engine Events).
- Scheduled SEO maintenance: `.github/workflows/seo-maintenance.yml` runs weekly
  with existing IndexNow and Linkinator actions. First manual run submitted 58
  IndexNow URLs and checked 213 internal links with no broken links.
- Cloudflare AEO Visibility Dashboard: not available in this account yet
  (early access). Recheck the zone Overview tab.
- Google Search Console generative AI performance report: wait for impressions
  and clicks to accumulate.
- Bing Webmaster Tools AI Performance report: wait for Copilot/Bing AI citation
  data to accumulate.

## Indexing check: 2026-12-25 after new article publication

Browser and Search Console checks after publishing the six new article pairs:

- Google: only `https://shahriarrobbani.com/` is indexed. Article and blog URLs
  show `Discovered - currently not indexed` or `URL is unknown to Google`.
- Bing Webmaster Tools: URL Inspection reports the new Spring Boot 4 article as
  `Not discovered`.
- Cause found: Cloudflare Static Assets used the default
  `auto-trailing-slash` behavior. Canonical tags and sitemap URLs had no
  trailing slash, but live article URLs redirected `307` from no-slash to
  slash. The slash URL then declared a no-slash canonical.
- Fix: `wrangler.jsonc` now sets `assets.html_handling` to
  `drop-trailing-slash`. No-slash article URLs return `200`, slash URLs redirect
  to no-slash, and canonical URLs match the live URL.
- Sitemap resubmission: Google Search Console now reads 72 pages from
  `sitemap-0.xml`; Bing Webmaster Tools also reads 72 pages. The sitemap index
  records 58 until its next refresh.
- IndexNow: 72 URLs submitted; HTTP `200`.
- Google URL Inspection: indexing requested for the English Spring Boot 4
  migration article and the `/blog` hub. Google also sees the new article as
  discovered through both sitemaps and an internal referring page.

Next check: verify Google and Bing crawl/index status after 48 to 72 hours.

## Technical smoke check: 2026-12-25 after responsive and metadata deploy

- Sitemap `sitemap-0.xml`: 72 URLs; all 72 return HTTP 200 on the live domain.
- Slash URL `/blog/cyclonedx-vs-spdx/` returns 307 to `/blog/cyclonedx-vs-spdx`;
  live canonical equals the no-slash URL.
- `robots.txt` lists `sitemap-index.xml`; `llms.txt`, `llms-full.txt`,
  `de/llms.txt`, `de/llms-full.txt`, `rss.xml`, and `de/rss.xml` return 200.
- `/.well-known/ai-catalog.json`, `/.well-known/api-catalog`,
  `/.well-known/agent-skills/index.json`, and `/.well-known/search?q=sbom`
  return 200 with their declared content types.
- Markdown negotiation (`Accept: text/markdown`) on an article returns 200
  `text/markdown`; `/blog/cyclonedx-vs-spdx.md`, `/de/blog/cyclonedx-vs-spdx.md`,
  `/contact.md`, and `/de/contact.md` return 200.
- All 36 Markdown URLs in `llms.txt` return 200.
- Static metadata audit across 154 built HTML files: 0 missing or duplicate
  titles, descriptions, canonicals; every indexable page has og/twitter tags,
  hreflang en/de/x-default, valid JSON-LD, and one H1.
- 404 route returns HTTP 404 with `noindex,follow`.

This records technical discoverability only, not indexing. Recheck Google and
Bing index status after 48 to 72 hours. Do
not treat discovery as indexing.

## First review checklist

After 30 days:

1. Check Search Console queries and pages with impressions.
2. Check Bing AI Performance and Google generative AI report if populated.
3. Check Cloudflare Web Analytics referrers for AI assistants.
4. Check AI Crawl Control for crawler coverage and blocked requests.
5. Repeat the 20 prompts and compare mention and citation rates.
6. Pick one low-cost tracker only if manual tracking becomes too slow.
