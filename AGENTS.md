<!-- BEGIN:astro-agent-rules -->

# Astro: ALWAYS read docs before coding

Before any Astro work, connect to the "Astro docs" MCP server configured in `.mcp.json` to find and read the relevant documentation. Your training data is outdated — the docs are the source of truth.

<!-- END:astro-agent-rules -->

<!-- BEGIN:astro-template-guidance-rules -->

# Astro Template Architecture: ALWAYS read template guidance

Before modifying the template structure, styles, pages, or configuration, trigger the `astro-template-guidance` skill to read the relevant architectural documentation. This ensures you follow the project's established conventions instead of inventing your own.

<!-- END:astro-template-guidance-rules -->

<!-- BEGIN:self-improvement-rules -->

# Self-improvement: capture durable lessons

After a tool failure, user correction, or repeated workflow issue, use the
`self-improvement` skill and record a short redacted entry under `.learnings/`.
Do not modify skills or repository rules without evidence and scoped approval.
No daemon or automatic hook is configured yet.

<!-- END:self-improvement-rules -->

<!-- BEGIN:article-writing-rules -->

# Technical articles: ALWAYS use writing skills

Before writing, rewriting, or expanding any technical article, especially Java,
Spring Boot, SBOM, vulnerability-management, AI-engineering, or consulting
articles, read `.agents/skills/seo-aeo-blog-writer/SKILL.md` and use this order:

1. `.agents/skills/technical-writing/SKILL.md` — technical accuracy, audience,
   structure, runnable code, verification, and review.
2. `.agents/skills/seo-aeo-blog-writer/SKILL.md` — search intent, answer-first
   structure, head metadata, internal links, FAQ coverage, and conversion path.
3. `.agents/skills/avoid-ai-writing/SKILL.md` — final prose pass for AI-writing
   tells. Optional `content-humanizer` only when voice/rhythm is still weak.

Full repeatable workflow: `docs/article-workflow.md`.

Use them in this order:

1. Gather and verify facts, versions, commands, outputs, and sources first.
   Test code and commands or mark the article as draft; never invent evidence.
2. Shape the technical content with `technical-writing`: complete runnable
   examples, prerequisites, expected output, limitations, and references.
3. Apply `seo-aeo-blog-writer` for the final page: title/meta description,
   direct-answer TL;DR, 4–6 H2 sections, H3 only inside H2, 5 genuine FAQs,
   internal links, and a restrained next step. Astro layout owns the H1; never
   add an H1 inside Markdown. Keep technical accuracy above template rules.
4. Run `avoid-ai-writing` as the last prose pass. Remove filler, hedging, hype,
   and generic conclusions. Never change code, commands, facts, versions, or
   citations in this pass.
5. Keep honesty constraints: no fake statistics, clients, testimonials,
   certifications, benchmark results, or universal security claims. Do not add
   a CTA or FAQ just to satisfy a template if it would be misleading.
6. For this site's bilingual setup, update both the English and German article
   pairs under `src/content/blog/` and `src/content/blog-de/` with matching slug,
   categories, tags, dates, and localized SVG cover. Then run `pnpm check` and
   `SITE_URL=https://shahriarrobbani.com SITE_BASE_PATH=/ pnpm build`.

<!-- END:article-writing-rules -->

<!-- BEGIN:no-reinvention-rules -->

# Prefer existing tools: do not reinvent the wheel

Before writing custom code, search for an existing maintained library,
framework integration, platform feature, CLI, or GitHub Action. Do not build a
custom implementation just because writing it is possible.

Required order:

1. **Use platform built-ins first.** Check Astro integrations, Cloudflare Worker
   bindings and built-in APIs, official SDKs, and existing repository systems.
   Example: Cloudflare Analytics Engine uses its built-in `writeDataPoint()`
   binding; Logpush and AI Search are platform features, not code to rebuild.
2. **Search existing maintained tools next.** Check npm, GitHub, and GitHub
   Marketplace for a compatible package or Action. Verify last release date,
   maintenance activity, license, open issues, security, and install/build cost
   before adopting it.
3. **Reuse before adding.** Search the repository for an existing helper,
   endpoint, index, or workflow first. Extend or remove the existing system
   instead of creating a second one.
4. **Prefer small integrations over custom infrastructure.** Use a maintained
   GitHub Action, official CLI, RSS library, search library, or hosted platform
   feature when it fits. Prefer a plain `curl`/`fetch` call over a new service
   when the whole job is one HTTP request.
5. **Do not add a dependency for a trivial call.** A tiny platform binding or
   single HTTP request is acceptable custom glue. A custom search engine,
   analytics stack, feed writer, theme compiler, crawler, or deployment system
   is not.
6. **If custom code is still required, keep it minimal.** Document why existing
   options were rejected, and do not copy/paste a second implementation of
   something already in the repo.

Examples for this project:

- Use `@astrojs/rss` and `@astrojs/sitemap` instead of hand-written XML.
- Prefer Cloudflare Web Analytics, AI Crawl Control, Logpush, and AI Search
  before building custom analytics or search infrastructure.
- Use an existing IndexNow GitHub Action or a one-request script in the deploy
  workflow instead of a custom scheduled submission service.
- Prefer Pagefind or the existing generated search index over another search
  engine implementation.
- Use Tailwind CSS `@theme` tokens directly instead of a custom theme compiler.
- Run an existing language-aware typo or text linter instead of writing one.
<!-- END:no-reinvention-rules -->
