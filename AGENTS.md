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

# Technical articles: ALWAYS use both writing skills

Before writing, rewriting, or expanding any technical article, especially Java,
Spring Boot, SBOM, vulnerability-management, AI-engineering, or consulting
articles, read and use both local skills:

1. `.agents/skills/technical-writing/SKILL.md` — technical accuracy, audience,
   structure, runnable code, verification, and review.
2. `.agents/skills/seo-aeo-blog-writer/SKILL.md` — search intent, answer-first
   structure, head metadata, internal links, FAQ coverage, and conversion path.

Use them in this order:

1. Gather and verify facts, versions, commands, outputs, and sources first.
   Test code and commands or mark the article as draft; never invent evidence.
2. Shape the technical content with `technical-writing`: complete runnable
   examples, prerequisites, expected output, limitations, and references.
3. Apply `seo-aeo-blog-writer` for the final page: title/meta description,
   direct-answer TL;DR, scannable H2/H3 structure, FAQ, internal links, and a
   restrained next step. Keep technical accuracy above template rules.
4. Keep honesty constraints: no fake statistics, clients, testimonials,
   certifications, benchmark results, or universal security claims. Do not add
   a CTA or FAQ just to satisfy a template if it would be misleading.
5. For this site's bilingual setup, update both the English and German article
   pairs under `src/content/blog/` and `src/content/blog-de/` with matching slug,
   categories, tags, dates, and localized SVG cover. Then run `pnpm check` and
   `SITE_URL=https://shahriarrabbani.de SITE_BASE_PATH=/ pnpm build`.

<!-- END:article-writing-rules -->
