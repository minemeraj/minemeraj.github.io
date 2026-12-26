---
id: doc-7
title: Article Audit and Remediation Report
type: other
created_date: '2026-12-26 11:30'
updated_date: '2026-12-26 11:30'
tags:
  - audit
  - articles
  - history
---
# Article Audit and Remediation Report

Date: 2026-12-24 (remediation completed 2026-12-25)

## Scope

All 13 English articles in `src/content/blog/` and 13 German mirrors in
`src/content/blog-de/` were audited against:

- `.agents/skills/seo-aeo-blog-writer/SKILL.md`
- `.agents/skills/technical-writing/SKILL.md`
- `.agents/skills/avoid-ai-writing/SKILL.md`

Workflow reference: `doc-1` (Article Workflow). Site adaptation: Astro renders
the H1 from frontmatter `title`; article Markdown must not contain H1. TL;DR is
the first block of Markdown content; FAQs live in frontmatter `faqs` and render
visibly after the body.

## Before Remediation

- TL;DR blocks: 0/13 English, 0/13 German.
- Exactly 5 FAQs: 1/13 each language.
- 4–6 H2 headings: 3/13 each language.
- Word count 800–3000: 4/13 each language outside bounds (three under 800, CRA
  slightly over 3000).
- Weak internal linking: 2 articles had none, 1 had only one.
- Meta descriptions over 160 chars: 7/13 English, 10/13 German.
- CRA article had 21 indented code blocks, 21 H2 headings, no FAQs or TL;DR.
- `from-sbom-to-vulnerability-response` was thin and referenced a possibly
  stale demo command; `what-is-an-sbom` and `why-i-built-this-site-with-astro`
  were under 800 words.

## Remediation Applied

- Added answer-first `> **TL;DR:**` block to all 26 articles.
- Added/translated 5 genuine FAQs per article in frontmatter; rendered FAQPage
  JSON-LD now contains 5 questions per article page.
- Reorganized all articles to 4–6 H2 headings with H3 headings nested under H2.
- Rewrote/expanded thin articles:
  - `what-is-an-sbom`: plain-language definition, included fields, example JSON,
    workflow questions, limits, getting-started steps, references.
  - `from-sbom-to-vulnerability-response`: updated current demo commands
    (CycloneDX, Java CVE Reporter, OSV-Scanner, optional Dependency-Track),
    verification workflow, scope limits and next steps.
  - `why-i-built-this-site-with-astro`: Markdown content collections, static
    rendering, bilingual route architecture, build/discovery pipeline and
    explicit trade-offs.
- Updated CRA article: fenced code blocks (12 language-tagged blocks), 6 H2s
  with 21 H3s, TL;DR, 5 FAQs, trimmed to 2984 EN / 2884 DE words, internal
  link to `/projects`, current commands and limits.
- Added one genuine fifth FAQ to all articles that had 4; retained existing
  technical answers.
- Shortened all meta descriptions to <=160 characters in EN and DE.
- Added restrained next-step link to `/consulting` (DE `/de/consulting`) before
  references in every article.
- Added internal links to foundational pages where missing.
- Ran `avoid-ai-writing` style check: no banned filler/AI-tell terms found;
  prose kept direct and evidence-based. No facts, code or commands invented.
- Updated `updated` date to `2026-12-24T09:00:00Z` where missing/changed.

## Final Structural Metrics

All 26 articles pass:

| Check | Result |
| --- | --- |
| TL;DR first block | 26/26 |
| Exactly 5 FAQs | 26/26 |
| 4–6 H2 headings | 26/26 |
| H3 only inside H2 | 26/26 |
| No H1 in Markdown | 26/26 |
| Body words 800–3000 (excluding fenced code) | 26/26 |
| Description <= 160 chars | 26/26 |
| Internal link + consulting next step | 26/26 |
| DE internal links stay under `/de/` | 13/13 |
| No stale brand/placeholder tokens in article Markdown | 26/26 |

English body word counts: 812–2984. German: 829–2884.
All 26 article HTML pages verified with exactly one H1, visible TL;DR, visible
FAQ section, 5-question FAQPage JSON-LD, and BlogPosting JSON-LD.
CRA pages render 12 syntax-highlighted code blocks in both languages.

## Verification Performed

- `pnpm check`: 0 errors, 0 warnings, 0 hints.
- Production build with `SITE_URL=https://shahriarrobbani.com SITE_BASE_PATH=/`:
  passed.
- 26 article pages generated (13 EN + 13 DE); sitemap 58 URLs (29 DE); no
  missing internal links; no stale brand/placeholder leaks in `dist/`.
- All checklist validations executed with Node against final content.

## Remaining Honest Limits

- This remediation verified structure, links, build, JSON-LD and prose style.
  It did not execute every external command, compile every Java/XML/YAML snippet
  in a fresh environment, or update every external source link online.
- Version pins remain where they were already present (e.g., CycloneDX Maven
  Plugin 2.9.3, Java 21, Spring Boot 4.2.1, OSV-Scanner 2.8.0, JDK 27).
  Before treating an article as fully field-tested, run its commands in the
  matching environment and record the result.
- Search rankings and AI citations are not guaranteed by article structure or
  AI-writing cleanup. Live domain cutover, Worker deployment, search console
  verification and external authority remain separate operational tasks.

## Added After This Audit (2026-12-25)

Six new EN/DE article pairs were added from `doc-12` (Keyword and Query Research):

- `spring-boot-4-migration-checklist`
- `spring-boot-2-7-end-of-oss-support`
- `openrewrite-ai-spring-boot-upgrade`
- `cra-sbom-vulnerability-intake-spring-boot`
- `llm-integration-existing-spring-boot-application`
- `spring-ai-mcp-server-client-example`

These add Mermaid diagrams (`remarkMermaid` + client Mermaid renderer), local
cover SVGs, and the `AI Engineering` category guide. The checklist in this
report still describes the original remediation scope; the newer articles were
validated separately with the same structural rules.

## Next Step

Use `doc-1` (Article Workflow) for new articles. Before publishing any future
article, run the same structural checklist and `pnpm check` + production build.
