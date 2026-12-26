---
id: doc-2
title: SEO and AEO Visibility Runbook
type: guide
created_date: '2026-12-26 11:30'
updated_date: '2026-12-26 11:30'
tags:
  - seo
  - aeo
  - runbook
  - guide
---
# SEO and AEO Visibility Runbook

Purpose: make sure published pages are discovered, crawled, indexed, and
eligible to appear in search and AI answers. Discovery is not indexing. A
sitemap entry or IndexNow response is not proof that a page appears in Google
or Bing.

Use this runbook after every article publication, 48 to 72 hours later, and
weekly. Record findings in `doc-11` (AEO Visibility Baseline) under a dated
`## Indexing check: YYYY-MM-DD` heading.

## Cadence

| When | What to do |
|---|---|
| After every production deploy with new or changed pages | Run the technical smoke check, submit IndexNow if needed, resubmit sitemaps, request indexing for 1 to 3 priority URLs, record the result |
| 48 to 72 hours after publish | Check Google Search Console and Bing Webmaster Tools URL Inspection for each new URL; run `site:` and target-query searches |
| Weekly, with the SEO maintenance workflow | Check sitemap counts, IndexNow, broken links, new 404s, search visibility, and AI referral signals |
| Monthly | Review Search Console queries, pages with impressions, Bing AI Performance, Cloudflare analytics, and content freshness |
| Immediately when a page does not appear after 72 hours | Use the failure playbook below |

## 1. Technical smoke check

Run these before opening Search Console.

1. Confirm the deployed sitemap count matches the expected page count.
2. Confirm every new URL returns `200` without a redirect.
3. Confirm the trailing-slash URL redirects to the no-trailing-slash URL.
4. Confirm the page canonical equals the live no-slash URL.
5. Confirm `robots.txt` does not block the page and still lists the sitemap.
6. Confirm `llms.txt`, `sitemap-index.xml`, and `sitemap-0.xml` return `200`.
7. Confirm `wrangler.jsonc` still contains
   `"html_handling": "drop-trailing-slash"`. This keeps Cloudflare aligned with
   Astro canonical URLs and sitemap URLs.

Useful commands:

```powershell
# Sitemap URL count
$xml = curl.exe -sS https://shahriarrobbani.com/sitemap-0.xml
([regex]::Matches($xml, '<loc>')).Count

# Expected status: 200 without slash, 307 to no-slash with slash
curl.exe -sSI https://shahriarrobbani.com/blog/<slug> | Select-String '^HTTP/|^location:'
curl.exe -sSI https://shahriarrobbani.com/blog/<slug>/ | Select-String '^HTTP/|^location:'

# Canonical check
curl.exe -sS https://shahriarrobbani.com/blog/<slug> |
  Select-String -Pattern '<link rel="canonical"[^>]+>'
```

Do not hand-edit files in `dist/` or generated sitemap output. Fix the source or
Cloudflare configuration, rebuild, and deploy.

## 2. IndexNow and sitemap submission

The existing workflow is `.github/workflows/seo-maintenance.yml`. It runs weekly
and submits `sitemap-index.xml` through `jtprogru/indexnow`, then checks internal
links through `JustinBeckwith/linkinator-action`.

After a new article pair is deployed:

1. Check the current sitemap URL count.
2. Run the existing SEO maintenance workflow, or send one IndexNow POST with all
   sitemap URLs if the workflow cannot be triggered.
3. Expect HTTP `200` or `202` from IndexNow.
4. Open Google Search Console and Bing Webmaster Tools sitemap pages.
5. If discovered page counts are stale, resubmit `sitemap-0.xml` and confirm the
   count updates. Then resubmit `sitemap-index.xml`.
6. Do not claim a page is indexed from IndexNow or sitemap success.

Google Search Console:

- Property: `sc-domain:shahriarrobbani.com`
- Sitemaps:
  `https://search.google.com/search-console/sitemaps?resource_id=sc-domain%3Ashahriarrobbani.com`
- URL Inspection: click `Search` in the left or top navigation, paste the live
  no-slash URL, press Enter.

Bing Webmaster Tools:

- Sitemaps page for the site.
- URL Inspection page for the site.
- If Bing web search shows a CAPTCHA, use Bing Webmaster Tools URL Inspection
  instead of treating the CAPTCHA page as a search result.

## 3. Google Search Console checks

For each new URL:

1. Inspect the live no-slash URL.
2. Record the page indexing state:
   - `URL is on Google`: indexed.
   - `Discovered - currently not indexed`: Google knows the URL but has not
     crawled or indexed it yet.
   - `Crawled - currently not indexed`: Google fetched the page but excluded it.
   - `Duplicate, Google chose different canonical than user`: canonical problem.
   - `URL is unknown to Google`: discovery problem.
3. Request indexing only for 1 to 3 priority URLs. Repeated requests do not move
   the page up the queue.
4. Check that the sitemap and a referring page are listed under Discovery.
5. Check the Page indexing report for sitewide patterns.

Expected interpretation:

- `Discovered - currently not indexed` shortly after publish is normal. Check
  again after 48 to 72 hours.
- Many pages stuck in `Crawled - currently not indexed` or duplicate canonical
  states require a technical content or internal-link diagnosis, not more
  submissions.
- `URL is unknown to Google` after a sitemap refresh means discovery is broken.
  Check sitemap inclusion, robots, internal links, and submitted sitemap count.

## 4. Bing Webmaster Tools checks

1. Inspect the live no-slash URL in URL Inspection.
2. Record whether the status is `Discovered`, `Crawled`, or `Not discovered`.
3. If `Not discovered`, confirm the sitemap lists the URL, resubmit the sitemap,
   and run IndexNow.
4. Check the sitemap page for `Success`, warnings, errors, and discovered URL
   count.
5. After traffic accumulates, check Bing AI Performance for Copilot or Bing AI
   citations.

## 5. Live search checks

Use the in-app browser with the existing logged-in profile. Search results can
be personalized by location and history, so record the region and date. If a
result is ambiguous, compare with Search Console or Bing Webmaster Tools URL
Inspection.

Minimum checks:

1. Brand query: `Shahriar Robbani software engineering consultant`.
2. Google index query: `site:shahriarrobbani.com`.
3. Google blog index query: `site:shahriarrobbani.com/blog`.
4. Bing index query: `site:shahriarrobbani.com` if Bing search is not blocked by
   a CAPTCHA.
5. Two or three target queries for the newly published articles. Use the
   article's primary keyword plus a distinctive phrase.
6. One German query when a German article was published.

Current priority URLs to check after the six new article pairs:

- `https://shahriarrobbani.com/blog/spring-boot-4-migration-checklist`
- `https://shahriarrobbani.com/blog/spring-boot-2-7-end-of-oss-support`
- `https://shahriarrobbani.com/blog/openrewrite-ai-spring-boot-upgrade`
- `https://shahriarrobbani.com/blog/cra-sbom-vulnerability-intake-spring-boot`
- `https://shahriarrobbani.com/blog/llm-integration-existing-spring-boot-application`
- `https://shahriarrobbani.com/blog/spring-ai-mcp-server-client-example`
- Matching German URLs under `https://shahriarrobbani.com/de/blog/...`

Current target-query examples:

- `spring boot 4 migration guide`
- `spring boot 2.7 end of life`
- `openrewrite spring boot 4 recipe`
- `cyber resilience act sbom requirements spring boot`
- `llm integration existing spring boot application`
- `spring ai mcp server example`
- `spring boot 4 migration guide` in Germany

Record whether the page appears in the top results, appears only with a branded
query, or does not appear.

## 6. AEO checks

AEO depends on the same crawl and index foundation. Check:

1. `https://shahriarrobbani.com/llms.txt` and `llms-full.txt` return `200` and
   include the new pages where expected.
2. Agent discovery files under `/.well-known/` still return `200`.
3. Markdown negotiation works with `Accept: text/markdown`.
4. Structured data on an article page has one H1, `Article` or appropriate page
   schema, `FAQPage` where used, and valid `hreflang` alternates.
5. Cloudflare Analytics Engine logs search and Markdown requests as expected.
6. Cloudflare Web Analytics shows referrals from AI assistants after traffic
   accumulates.
7. Google Search Console generative AI report and Bing AI Performance show
   citation or impression data when available.

Do not claim AI visibility from technical AEO files alone. AEO citations require
indexed pages and observed referrals or mentions.

## 7. Failure playbook

### Page is not indexed after 72 hours

1. Confirm canonical, status code, robots meta, and sitemap inclusion.
2. Confirm at least one internal link points to the page without a redirect.
3. Inspect the page in Search Console and Bing Webmaster Tools.
4. Resubmit the sitemap if the count is stale.
5. Request indexing once for the highest-priority URLs.
6. Add or improve internal links from relevant existing pages.
7. Wait and recheck. Do not submit the same URL repeatedly.

### Sitemap count is stale

1. Verify the live sitemap actually contains the expected URLs.
2. Resubmit `sitemap-0.xml` in Google Search Console and Bing Webmaster Tools.
3. Confirm the count updates to the live sitemap count.
4. Resubmit `sitemap-index.xml` if it still reports the old count.
5. Check again the next day.

### Slash redirect or canonical mismatch returns

1. Check `wrangler.jsonc` for `html_handling: "drop-trailing-slash"`.
2. Confirm Astro still uses `trailingSlash: "never"`.
3. Redeploy the Worker.
4. Verify no-slash is `200`, slash redirects to no-slash, and canonical matches.
5. Record the incident in `doc-11` (AEO Visibility Baseline).

### Brand search shows stale external profiles

Update the external profile directly. A stale LinkedIn, XING, or social headline
is not a site bug and cannot be fixed in the repository.

## 8. Recording results

Add a dated section to `doc-11` (AEO Visibility Baseline):

```markdown
## Indexing check: YYYY-MM-DD

- Sitemap: X URLs live; Google Y discovered; Bing Z discovered.
- IndexNow: N URLs submitted; HTTP status.
- Google: homepage status; new article states.
- Bing: new article states.
- Live search: which queries return which site URLs.
- Issues: blockers found and fixes applied.
- Next check: date.
```

Keep the log factual. Do not write "indexed" when Search Console says
`Discovered - currently not indexed`. Do not write "ranking" when a page only
appears in a branded search.
