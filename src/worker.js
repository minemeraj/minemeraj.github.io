import config from "./config/config.json";

/**
 * Cloudflare Worker runtime for the configured portfolio site.
 *
 * Static pages and discovery files come from the ASSETS binding. The Worker
 * adds honest HTTP-level capabilities that a purely static host cannot offer:
 *   - Markdown negotiation for page URLs (Accept: text/markdown)
 *   - Vary: Accept and Link discovery headers
 *   - Search for Agents at GET /.well-known/search (Accept-Query)
 *   - Correct content types for Markdown and JSON metadata
 */
const SEARCH_PATH = "/.well-known/search";
const SEARCH_INDEX_PATH = "/search-index.json";
const SEARCH_LOG_LIMIT = 4000;
const MAX_RESULTS = 8;
const SITE_TITLE = config.site.title;
const CANONICAL_HOST = new URL(config.site.base_url).hostname;

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "do", "does",
  "for", "from", "how", "i", "in", "is", "it", "my", "of", "on", "or",
  "should", "that", "the", "this", "to", "using", "vs", "what", "when",
  "where", "which", "why", "with", "you", "your",
  "aber", "alle", "als", "am", "an", "auch", "auf", "aus", "bei", "bin",
  "bis", "da", "das", "dass", "dein", "deine", "dem", "den", "der", "des",
  "die", "dies", "diese", "dieser", "ein", "eine", "einem", "einen", "einer",
  "es", "für", "hat", "haben", "hier", "ich", "im", "ist", "kann", "man",
  "mein", "meine", "mit", "nach", "nicht", "oder", "ohne", "sein", "seine",
  "sie", "sind", "so", "und", "vom", "von", "vor", "war", "warum", "was",
  "welche", "welcher", "wenn", "wer", "wie", "wird", "wir", "wo", "zu", "zum",
  "zur",
]);

function linkHeader(origin) {
  return [
    `<${origin}/.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"`,
    `<${origin}/.well-known/search>; rel="service-desc"; type="text/markdown"`,
    `<${origin}/.well-known/search>; rel="service-doc"; type="text/markdown"`,
    `<${origin}/.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/ai-catalog+json"`,
    `<${origin}/llms.txt>; rel="describedby"; type="text/plain"`,
  ].join(", ");
}

function escapeMarkdown(value = "") {
  return String(value).replace(/([\\`*_{}[\]()#+\-.!>|])/g, "\\$1");
}

function plainTitle(value = "") {
  return String(value).replace(/\s+/g, " ").trim();
}

// Analytics Engine event schema:
// index1=event; blob1=event, blob2=path, blob3=query, blob4=source,
// blob5=user-agent, blob6=locale; double1=result count, double2=status.
// Never log names, email addresses, messages, or IP addresses here.
function analyticsText(value = "", maxLength = 256) {
  return String(value).replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function writeEvent(
  env,
  {
    event,
    path = "",
    query = "",
    source = "",
    userAgent = "",
    locale = "",
    results = 0,
    status = 0,
  },
) {
  if (!env?.ANALYTICS || typeof env.ANALYTICS.writeDataPoint !== "function") {
    return;
  }

  try {
    env.ANALYTICS.writeDataPoint({
      indexes: [analyticsText(event, 96) || "event"],
      blobs: [
        analyticsText(event, 64),
        analyticsText(path, 256),
        analyticsText(query, 256),
        analyticsText(source, 64),
        analyticsText(userAgent, 256),
        analyticsText(locale, 16),
      ],
      doubles: [Number.isFinite(results) ? results : 0, Number.isFinite(status) ? status : 0],
    });
  } catch {
    // Analytics must never break a request.
  }
}

function tokenize(value = "") {
  return String(value)
    .toLowerCase()
    .match(/[\p{L}\p{N}][\p{L}\p{N}+#.-]*/gu)
    ?.map((token) => token.replace(/^[.-]+|[.-]+$/g, ""))
    .filter((token) => token.length >= 2 && !STOP_WORDS.has(token)) ?? [];
}

let searchIndexPromise;

async function getSearchIndex(env, origin) {
  if (!searchIndexPromise) {
    searchIndexPromise = (async () => {
      const response = await env.ASSETS.fetch(
        new Request(`${origin}${SEARCH_INDEX_PATH}`, { method: "GET" }),
      );
      if (!response.ok) {
        throw new Error(`Search index unavailable (${response.status})`);
      }
      return response.json();
    })().catch((error) => {
      searchIndexPromise = undefined;
      throw error;
    });
  }
  return searchIndexPromise;
}

function scoreEntry(entry, query, tokens) {
  const title = (entry.title || "").toLowerCase();
  const description = (entry.description || "").toLowerCase();
  const content = (entry.content || "").toLowerCase();
  const phrase = query.toLowerCase();
  let score = 0;

  if (title.includes(phrase)) score += 20;
  if (description.includes(phrase)) score += 8;
  if (content.includes(phrase)) score += 4;

  for (const token of new Set(tokens)) {
    if (title.includes(token)) score += 8;
    if (description.includes(token)) score += 4;
    const matches = content.split(token).length - 1;
    score += Math.min(matches, 6);
  }

  return score;
}

function snippetFor(entry, tokens) {
  const text = plainTitle(`${entry.description || ""} ${entry.content || ""}`);
  if (!text) return "";
  const lower = text.toLowerCase();
  let index = -1;
  for (const token of tokens) {
    const found = lower.indexOf(token);
    if (found !== -1 && (index === -1 || found < index)) index = found;
  }
  if (index === -1) index = 0;
  const start = Math.max(0, index - 100);
  const end = Math.min(text.length, start + 260);
  const snippet = text.slice(start, end).trim();
  return `${start > 0 ? "..." : ""}${snippet}${end < text.length ? "..." : ""}`;
}

function searchMarkdown(query, results) {
  if (!query) {
    return [
      "# Search results",
      "",
      `This endpoint searches ${SITE_TITLE} from a query string or natural-language question and returns Markdown by default.`,
      "",
      "## Usage",
      "",
      "```http",
      "GET /.well-known/search?q=how+to+generate+an+sbom+maven",
      "Accept: text/markdown",
      "```",
      "",
      "Send `Accept: application/json` to receive JSON instead.",
      "",
      "## Parameters",
      "",
      "- `q` (required): keywords or a question about SBOMs, CycloneDX, OWASP Dependency-Track, Spring Boot, CI/CD, Astro, or services.",
      "- `limit` (optional): maximum number of results, from 1 to 8.",
      "",
      "## No query supplied",
      "",
      "Provide a `q` parameter to search published tutorials, topic hubs, courses, and services on this site.",
      "",
    ].join("\n");
  }

  const lines = [
    "# Search results",
    "",
    `Query: "${query}"`,
    "",
    `Found ${results.length} matching page${results.length === 1 ? "" : "s"} on ${SITE_TITLE}.`,
    "",
  ];

  if (results.length === 0) {
    lines.push(
      "No page matched that query. Try broader keywords, or browse [the tutorials](/blog) and [topic hubs](/topics).",
      "",
    );
    return lines.join("\n");
  }

  for (const [index, result] of results.entries()) {
    lines.push(
      `## ${index + 1}. [${plainTitle(result.title)}](${result.url})`,
      "",
      `URL: ${result.url}`,
      "",
    );
    if (result.description) {
      lines.push(`${plainTitle(result.description)}`, "");
    }
    if (result.snippet) {
      lines.push(`> ${result.snippet}`, "");
    }
  }

  lines.push(
    "---",
    "",
    "Results are drawn from the site's indexed Markdown pages. Verify technical claims against the linked tutorial and its references before applying them.",
    "",
  );
  return lines.join("\n");
}

async function handleSearch(request, url, env) {
  const query = (url.searchParams.get("q") || "").trim();
  const accept = request.headers.get("Accept") || "";
  const wantsJson = accept.includes("application/json");
  const requestedLimit = Number.parseInt(
    url.searchParams.get("limit") || String(MAX_RESULTS),
    10,
  );
  const limit = Number.isFinite(requestedLimit)
    ? Math.min(Math.max(requestedLimit, 1), MAX_RESULTS)
    : MAX_RESULTS;

  const headers = new Headers({
    "Accept-Query": "text/plain, application/json",
    "Vary": "Accept, Accept-Query",
    "Cache-Control": query ? "public, max-age=300" : "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
    "Link": linkHeader(url.origin),
  });

  const isHead = request.method === "HEAD";
  if (!query || isHead) {
    if (!query) {
      // HEAD or GET without a query explains the endpoint contract.
      if (wantsJson) {
        headers.set("Content-Type", "application/json; charset=utf-8");
        return new Response(
          isHead
            ? null
            : JSON.stringify({
                name: "Search for Agents",
                description:
                  `Search ${SITE_TITLE} with keywords or a natural-language question. GET with ?q= and Accept: text/markdown or application/json.`,
                acceptQuery: ["text/plain", "application/json"],
                example: `${url.origin}${SEARCH_PATH}?q=sbom+cyclonedx+maven`,
              }),
          { status: 200, headers },
        );
      }
      headers.set("Content-Type", "text/markdown; charset=utf-8");
      return new Response(isHead ? null : searchMarkdown("", []), {
        status: 200,
        headers,
      });
    }
    // A HEAD request with a query still advertises the contract headers.
    headers.set(
      "Content-Type",
      wantsJson
        ? "application/json; charset=utf-8"
        : "text/markdown; charset=utf-8",
    );
    return new Response(null, { status: 200, headers });
  }

  let index;
  try {
    index = await getSearchIndex(env, url.origin);
  } catch (error) {
    headers.set("Content-Type", "text/markdown; charset=utf-8");
    return new Response(
      `# Search results\n\nSearch is temporarily unavailable: ${error.message}\n`,
      { status: 503, headers },
    );
  }

  const tokens = tokenize(query);
  const ranked = index
    .map((entry) => ({ entry, score: scoreEntry(entry, query, tokens) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry, score }) => ({
      title: entry.title,
      url: entry.url,
      description: entry.description,
      snippet: snippetFor(entry, tokens).slice(0, SEARCH_LOG_LIMIT),
      score,
    }));

  writeEvent(env, {
    event: "search",
    path: SEARCH_PATH,
    query,
    source: wantsJson ? "search-json" : "search-markdown",
    userAgent: request.headers.get("User-Agent") || "",
    results: ranked.length,
    status: 200,
  });

  if (wantsJson) {
    headers.set("Content-Type", "application/json; charset=utf-8");
    return new Response(
      JSON.stringify({ query, count: ranked.length, results: ranked }, null, 2),
      { status: 200, headers },
    );
  }

  headers.set("Content-Type", "text/markdown; charset=utf-8");
  return new Response(searchMarkdown(query, ranked), { status: 200, headers });
}

function withVary(headers) {
  const current = headers.get("Vary");
  if (!current) {
    headers.set("Vary", "Accept");
  } else if (!current.toLowerCase().split(/\s*,\s*/).includes("accept")) {
    headers.set("Vary", `${current}, Accept`);
  }
}

function finalize(
  response,
  { origin, vary = false, markdown = false, contentType } = {},
) {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Link", linkHeader(origin));
  if (vary) withVary(headers);
  if (markdown) headers.set("Content-Type", "text/markdown; charset=utf-8");
  if (contentType) headers.set("Content-Type", contentType);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function acceptsMarkdown(acceptHeader) {
  const accept = (acceptHeader || "").toLowerCase();
  if (!accept.includes("text/markdown")) return false;
  let mediaRanges = [];
  try {
    mediaRanges = accept.split(",").map((part) => {
      const [type, ...params] = part.trim().split(";");
      const qParam = params.find((param) => param.trim().startsWith("q="));
      const q = qParam ? Number.parseFloat(qParam.split("=")[1]) : 1;
      return { type: type.trim(), q: Number.isFinite(q) ? q : 0 };
    });
  } catch {
    return false;
  }
  const quality = (type) => {
    const exact = mediaRanges.find((range) => range.type === type);
    if (exact) return exact.q;
    const wildcard = mediaRanges.find(
      (range) => range.type.endsWith("/*") && type.startsWith(range.type.slice(0, -1)),
    );
    return wildcard ? wildcard.q : 0;
  };
  const markdownQ = quality("text/markdown");
  const htmlQ = quality("text/html");
  return markdownQ > 0 && markdownQ >= htmlQ;
}

function isPagePath(pathname) {
  if (pathname === "/") return true;
  if (pathname.startsWith("/.well-known/")) return false;
  if (pathname.startsWith("/api/")) return false;
  const lastSegment = pathname.split("/").pop() || "";
  return !lastSegment.includes(".");
}

function markdownPathFor(pathname) {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized === "/" ? "/index.md" : `${normalized}.md`;
}

async function fetchAsset(request, env, pathname) {
  const assetUrl = new URL(request.url);
  assetUrl.pathname = pathname;
  return env.ASSETS.fetch(new Request(assetUrl.toString(), request));
}

async function serveMarkdown(request, env, mdPath, origin) {
  const asset = await fetchAsset(request, env, mdPath);
  if (!asset.ok) return null;
  const body = await asset.text();
  const headers = new Headers(asset.headers);
  headers.set("Content-Type", "text/markdown; charset=utf-8");
  headers.set("Content-Location", mdPath);
  headers.set("X-Markdown-Tokens", String(Math.ceil(body.length / 4)));
  writeEvent(env, {
    event: "markdown",
    path: new URL(request.url).pathname,
    source: "negotiated",
    userAgent: request.headers.get("User-Agent") || "",
    results: 1,
    status: 200,
  });

  const response = new Response(request.method === "HEAD" ? null : body, {
    status: 200,
    headers,
  });
  return finalize(response, { origin, vary: true, markdown: false });
}

const BOOKING_PATH = "/book";
const BOOKING_SOURCES = new Set([
  "hero",
  "header",
  "offers",
  "consulting",
  "expertise",
  "courses",
]);

function handleBooking(request, url, env) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, {
      status: 405,
      headers: { Allow: "GET, HEAD", "Cache-Control": "no-store" },
    });
  }

  const requestedSource = url.searchParams.get("src") || "other";
  const source = BOOKING_SOURCES.has(requestedSource) ? requestedSource : "other";
  const locale = url.searchParams.get("lang") === "de" ? "de" : "en";
  const target = new URL(
    config.params.booking_destination || "https://calendly.com/robbani/free-30-minute-call",
  );

  target.searchParams.set("utm_source", "shahriarrobbani.com");
  target.searchParams.set("utm_medium", "cta");
  target.searchParams.set("utm_campaign", "free_30_min_call");
  target.searchParams.set("utm_content", source);

  writeEvent(env, {
    event: "booking_click",
    path: BOOKING_PATH,
    source,
    userAgent: request.headers.get("User-Agent") || "",
    locale,
    results: 1,
    status: 302,
  });

  return new Response(null, {
    status: 302,
    headers: {
      Location: target.toString(),
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

const CONTACT_PATH = "/api/contact";
const CONTACT_TOPICS = new Set([
  "consulting",
  "collaboration",
  "speaking",
  "questions",
]);

function contactJson(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

async function readContactPayload(request) {
  const contentType = (request.headers.get("Content-Type") || "").toLowerCase();
  if (contentType.includes("application/json")) {
    const data = await request.json();
    return data && typeof data === "object" ? data : {};
  }
  const form = await request.formData();
  return Object.fromEntries(form.entries());
}

async function handleContact(request, url, env) {
  if (request.method !== "POST") {
    return contactJson(
      { ok: false, error: "Method not allowed." },
      405,
      { Allow: "POST" },
    );
  }

  const origin = request.headers.get("Origin");
  if (origin) {
    try {
      if (new URL(origin).host !== url.host) {
        return contactJson({ ok: false, error: "Forbidden origin." }, 403);
      }
    } catch {
      return contactJson({ ok: false, error: "Forbidden origin." }, 403);
    }
  }

  let data;
  try {
    data = await readContactPayload(request);
  } catch {
    return contactJson({ ok: false, error: "Invalid request body." }, 400);
  }

  const value = (key) => String(data[key] ?? "").trim();
  const name = value("name");
  const email = value("email");
  const topic = value("topic");
  const message = value("message");
  const locale = value("locale") === "de" ? "de" : "en";

  // Honeypot field: silently discard submissions from simple bots.
  if (value("website")) {
    return contactJson({ ok: true });
  }

  if (
    !name ||
    name.length > 120 ||
    !email ||
    email.length > 200 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !CONTACT_TOPICS.has(topic) ||
    !message ||
    message.length > 5000
  ) {
    return contactJson(
      { ok: false, error: "Please check the required fields and try again." },
      400,
    );
  }

  const subject =
    `${env.CONTACT_SUBJECT || "New enquiry via shahriarrobbani.com"} [${topic}]`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    `Locale: ${locale}`,
    "",
    message,
  ].join("\n");
  const accept = request.headers.get("Accept") || "";
  const wantsHtml =
    accept.includes("text/html") && !accept.includes("application/json");

  const configuredFrom = env.CONTACT_FROM;
  const configuredTo = env.CONTACT_TO;

  try {
    if (
      env.CONTACT_EMAIL &&
      typeof env.CONTACT_EMAIL.send === "function" &&
      configuredFrom &&
      configuredTo
    ) {
      await env.CONTACT_EMAIL.send({
        from: configuredFrom,
        to: configuredTo,
        subject,
        text,
        replyTo: email,
      });
    } else if (
      env.RESEND_API_KEY &&
      configuredFrom &&
      configuredTo
    ) {
      const resendBase =
        env.RESEND_API_BASE_URL || "https://api.resend.com";
      const response = await fetch(`${resendBase.replace(/\/+$/, "")}/emails`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: configuredFrom,
          to: [configuredTo],
          reply_to: email,
          subject,
          text,
        }),
      });
      if (!response.ok) {
        return contactJson(
          { ok: false, error: "Contact delivery failed." },
          502,
        );
      }
    } else {
      return contactJson(
        { ok: false, error: "Contact delivery is not configured." },
        503,
      );
    }
  } catch {
    writeEvent(env, {
      event: "contact",
      path: url.pathname,
      source: wantsHtml ? "contact-html" : "contact-json",
      userAgent: request.headers.get("User-Agent") || "",
      locale,
      results: 0,
      status: 502,
    });
    return contactJson({ ok: false, error: "Contact delivery failed." }, 502);
  }

  writeEvent(env, {
    event: "contact",
    path: url.pathname,
    source: wantsHtml ? "contact-html" : "contact-json",
    userAgent: request.headers.get("User-Agent") || "",
    locale,
    results: 1,
    status: 200,
  });

  if (wantsHtml) {
    const target = locale === "de" ? "/de/contact" : "/contact";
    return new Response(null, {
      status: 303,
      headers: { Location: `${url.origin}${target}?sent=1` },
    });
  }

  return contactJson({ ok: true });
}

async function handleRequest(request, env) {
  const url = new URL(request.url);
  const { pathname } = url;

  if (url.hostname === `www.${CANONICAL_HOST}`) {
    return Response.redirect(
      `https://${CANONICAL_HOST}${url.pathname}${url.search}`,
      301,
    );
  }

  if (pathname === CONTACT_PATH || pathname === `/de${CONTACT_PATH}`) {
    return handleContact(request, url, env);
  }

  if (pathname === BOOKING_PATH || pathname === `${BOOKING_PATH}/`) {
    return handleBooking(request, url, env);
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    const response = await env.ASSETS.fetch(request);
    return finalize(response, { origin: url.origin });
  }

  if (pathname === SEARCH_PATH || pathname === `${SEARCH_PATH}/`) {
    return handleSearch(request, url, env);
  }

  if (pathname.endsWith(".md")) {
    const asset = await fetchAsset(request, env, pathname);
    if (asset.ok) {
      writeEvent(env, {
        event: "markdown",
        path: pathname,
        source: "direct-md",
        userAgent: request.headers.get("User-Agent") || "",
        results: 1,
        status: 200,
      });
      const response = finalize(asset, {
        origin: url.origin,
        vary: true,
        markdown: true,
      });
      return response;
    }
    return finalize(asset, { origin: url.origin, vary: true });
  }

  const wantsMarkdown = acceptsMarkdown(request.headers.get("Accept"));

  if (isPagePath(pathname) && wantsMarkdown) {
    const negotiated = await serveMarkdown(
      request,
      env,
      markdownPathFor(pathname),
      url.origin,
    );
    if (negotiated) return negotiated;
  }

  const response = await fetchAsset(request, env, pathname);
  const isHtml =
    (response.headers.get("Content-Type") || "").includes("text/html") ||
    isPagePath(pathname);
  if (response.status === 404 && isPagePath(pathname)) {
    writeEvent(env, {
      event: "not_found",
      path: pathname,
      source: "page",
      userAgent: request.headers.get("User-Agent") || "",
      results: 0,
      status: 404,
    });
  }
  const contentType =
    pathname === "/.well-known/api-catalog"
      ? "application/linkset+json; charset=utf-8"
      : pathname === "/.well-known/ai-catalog.json"
        ? "application/ai-catalog+json; charset=utf-8"
        : undefined;
  return finalize(response, { origin: url.origin, vary: isHtml, contentType });
}

export default {
  async fetch(request, env) {
    try {
      return await handleRequest(request, env);
    } catch (error) {
      return new Response(
        `# Service error\n\nThe request could not be completed: ${error.message}\n`,
        {
          status: 500,
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Cache-Control": "no-store",
          },
        },
      );
    }
  },
};
