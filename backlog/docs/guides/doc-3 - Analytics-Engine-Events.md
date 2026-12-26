---
id: doc-3
title: Analytics Engine Events
type: guide
created_date: '2026-12-26 11:30'
updated_date: '2026-12-26 22:40'
tags:
  - analytics
  - cloudflare
  - reference
---
# Analytics Engine Events

The Worker uses Cloudflare's built-in Analytics Engine binding to record small,
aggregate events without adding third-party analytics code.

## Binding

`wrangler.jsonc`:

```jsonc
"analytics_engine_datasets": [
  {
    "binding": "ANALYTICS",
    "dataset": "shahriarrobbani_events"
  }
]
```

If the binding is missing, event writes are skipped and requests still work.

## Event schema

| Column | Meaning |
|---|---|
| `index1` | Event name |
| `blob1` | Event: `search`, `markdown`, `contact`, `not_found`, or `booking_click` |
| `blob2` | Request path (`/book` for booking clicks) |
| `blob3` | Search query (search events only, capped at 256 characters) |
| `blob4` | Source: `search-markdown`, `search-json`, `negotiated`, `direct-md`, `contact-html`, `contact-json`, `page`, or booking source (`hero`, `header`, `offers`, `consulting`, `expertise`, `courses`, `other`) |
| `blob5` | User-Agent, capped at 256 characters |
| `blob6` | Locale (`en`, `de`, or empty) |
| `double1` | Result count, or `1`/`0` for success events |
| `double2` | HTTP status |

Not logged: names, email addresses, contact messages, or IP addresses. Search
queries are capped and stored without a visitor identifier.

## Events recorded

- `search`: `/.well-known/search` requests with a `q` parameter, including
  zero-result queries.
- `markdown`: direct `.md` fetches and `Accept: text/markdown` negotiations.
- `contact`: successful or failed delivery from the contact endpoint, without
  form contents.
- `not_found`: page-path requests that return `404`.
- `booking_click`: GET/HEAD requests to `/book?src=<source>&lang=<en|de>`; record source, locale, user agent, result `1`, and status `302`, then redirect to the Calendly booking URL with `utm_source`, `utm_medium`, `utm_campaign`, and `utm_content` parameters. No cookies or PII. Calendly counts confirmed bookings; the Worker counts clicks only. On GitHub Pages, the static `/book` fallback page redirects with the same UTM parameters but cannot log to Analytics Engine.

## Example SQL

Cloudflare Analytics Engine SQL API requires an API token with Analytics Engine
read access. Replace `<ACCOUNT_ID>` and use the dataset name
`shahriarrobbani_events`.

```sql
SELECT blob3 AS query, count() AS searches, sum(double1) AS results
FROM shahriarrobbani_events
WHERE blob1 = 'search'
GROUP BY query
ORDER BY searches DESC
LIMIT 25;
```

```sql
SELECT blob3 AS query, count() AS zero_result_searches
FROM shahriarrobbani_events
WHERE blob1 = 'search' AND double1 = 0
GROUP BY query
ORDER BY zero_result_searches DESC
LIMIT 25;
```

```sql
SELECT blob2 AS path, blob4 AS source, count() AS requests
FROM shahriarrobbani_events
WHERE blob1 = 'markdown'
GROUP BY path, source
ORDER BY requests DESC
LIMIT 25;
```

```sql
SELECT blob2 AS missing_path, count() AS requests
FROM shahriarrobbani_events
WHERE blob1 = 'not_found'
GROUP BY missing_path
ORDER BY requests DESC
LIMIT 25;
```

## Conversion example

```sql
SELECT blob4 AS source, blob6 AS locale, count() AS booking_clicks
FROM shahriarrobbani_events
WHERE blob1 = 'booking_click'
GROUP BY source, locale
ORDER BY booking_clicks DESC
LIMIT 25;
```

Contact conversions use `blob1 = 'contact'` and `double1 = 1` for accepted deliveries.

## Scheduled SEO maintenance

`.github/workflows/seo-maintenance.yml` runs weekly and can be started manually:

- `jtprogru/indexnow` submits `sitemap-index.xml` to IndexNow.
- `JustinBeckwith/linkinator-action` crawls pages listed in `sitemap-0.xml`
  and checks internal links. External links are skipped because third-party
  sites often block or rate-limit bots. The action writes a link summary to the
  GitHub Actions job summary and fails the job when a broken internal link is
  found.

Both actions are pinned by commit. The IndexNow key is public and already hosted
at the site root.


