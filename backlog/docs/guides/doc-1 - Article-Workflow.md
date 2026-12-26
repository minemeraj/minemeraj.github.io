---
id: doc-1
title: Article Workflow
type: guide
created_date: '2026-12-26 11:30'
updated_date: '2026-12-26 11:30'
tags:
  - articles
  - workflow
  - guide
---
# Technical Article Workflow

Repeatable workflow for writing and updating English + German articles on this
site. Follow it before publishing a new article or substantially editing one.

## Skills to Use

1. `.agents/skills/technical-writing/SKILL.md` — technical accuracy, audience,
   structure, prerequisites, runnable code, expected output, versions, review.
2. `.agents/skills/seo-aeo-blog-writer/SKILL.md` — search intent, answer-first
   structure, title/meta, TL;DR, headings, FAQ, internal links, next step.
3. `.agents/skills/avoid-ai-writing/SKILL.md` — final prose pass for AI-writing
   tells. Optional `content-humanizer` only when the voice still sounds flat;
   never let it add unverified specifics or hype.

## Inputs

- Topic and specific reader problem.
- Primary keyword and 1–3 secondary keywords.
- Target audience and assumed knowledge.
- Source code, repository, commands, or other primary evidence.
- Internal link targets: relevant topic hub, project/article, and next step.
- Target language pair: English + German.

If required evidence is missing, stop and collect it. Do not invent results,
versions, clients, benchmarks, quotes, or CTA claims.

## Article Structure

This site uses Astro frontmatter for the visible H1 and FAQ section.

- Frontmatter:
  - `title` — one clear H1 title; primary keyword natural.
  - `meta_title` — concise search title.
  - `description` — approximately 150–160 characters; primary keyword included.
  - `date`, `updated`, `image`, `author`, `categories`, `tags`, `keywords`, `draft`.
  - `faqs` — exactly 5 real questions with direct answers when they add value.
    Do not invent filler questions just to hit a number; if fewer are justified,
    document the deviation in the review.
- Body:
  - Starts with `> **TL;DR:** ...` (2–3 direct sentences) because the layout
    renders the H1 before Markdown content.
  - Introduction: states the problem or direct answer in first 2 lines; primary
    keyword appears naturally in the first 100 words.
  - 4–6 top-level `##` sections. Use `###` only inside a `##` section.
  - One clean definition/direct-answer section.
  - Comparison articles include a Markdown comparison table.
  - Practical how-to articles include numbered steps and complete, fenced code
    examples with language tags, prerequisites, expected output, and limits.
  - At least two sections use bullet or numbered lists.
  - Diagrams use a fenced `mermaid` block. Keep node labels short, quote labels
    that contain spaces or punctuation, and avoid HTML in labels. Mermaid is
    rendered client-side from `pre.mermaid`; code fences stay out of Shiki.
  - Every claim that can be checked links to an authoritative source.
  - Internal links: at least one foundational page (topic/project/article) and
    one relevant next step (for example consulting or another article).
  - No duplicate headings, no placeholder prose, no TODO, no fake specificity.

## Steps

1. **Research and verify**
   - Read relevant repo code, docs, release notes, and primary sources.
   - Record versions, commands, outputs, and known limitations.
   - Run code/commands in the matching environment where possible; if not run,
     mark the article as draft or state verification scope honestly.
2. **Outline**
   - Build 4–6 H2 sections with H3 subheads only where needed.
   - Map the primary keyword to title, first 100 words, one H2, and meta.
   - Identify internal link targets.
3. **Draft — `technical-writing`**
   - Lead each section with the answer or action.
   - Use active voice, short sentences, exact terms, fenced code, expected output.
   - Add a tested-with/version note where versions affect behavior.
   - Keep scanner findings, exploitability, risk, and remediation decisions separate.
4. **SEO/AEO pass — `seo-aeo-blog-writer`**
   - Add TL;DR.
   - Confirm H2 count 4–6; use H3 under H2 only.
   - Confirm exactly 5 FAQs if appropriate; keep answers direct.
   - Add internal links and a restrained next step/CTA.
   - Shorten description to ~150–160 characters.
5. **Human prose pass — `avoid-ai-writing`**
   - Remove filler, generic transitions, hedging, hollow conclusions, hype.
   - Rerun the pattern audit after edits.
   - Do not change code, commands, versions, citations, or technical claims.
   - Optional `content-humanizer` only if voice/rhythm still lacks specificity.
6. **German pair**
   - Update `src/content/blog-de/<slug>.md` alongside English.
   - Keep same slug, date, updated, categories, tags, image basename, and FAQ
     intent; translate title, description, TLDR, body, FAQ, headings, CTA.
   - Use German technical conventions; keep commands/code unchanged.
   - Keep internal links under `/de/...`.
7. **Cover and site metadata**
   - Add/update cover SVG source and German variant via `pnpm run generate-images`.
   - Keep localized `image` path (`/images/...` vs `/images/de/...`).
8. **Verify before publish**
   - `pnpm check`.
   - `SITE_URL=https://shahriarrobbani.com SITE_BASE_PATH=/ pnpm build`.
   - Check internal links and article URLs, JSON-LD, `hreflang`, sitemap, `llms.txt`.
   - Check customer-facing claims, code fences, versions, and word count.
   - Run a final skill audit:
     - TL;DR present
     - 4–6 H2s
     - 5 FAQs (or documented exception)
     - internal links
     - description length
     - no stale facts or placeholder text
9. **Publish**
   - Commit/push only when checks pass.
   - Verify deployment and live URL.
10. **Visibility check**
   - Follow `doc-2` (SEO and AEO Visibility Runbook; `backlog doc view doc-2`).
   - Check technical smoke items, resubmit sitemaps, run IndexNow, inspect Google
     Search Console and Bing Webmaster Tools, and record results in
     `doc-11` (AEO Visibility Baseline; `backlog doc view doc-11`).
   - Do not call a page indexed until Search Console or Bing confirms it.
   - Recheck 48 to 72 hours after publish.

## Hard Rules

- Accuracy beats SEO template compliance. Never add a fake FAQ, metric, quote,
  client, certification, benchmark, or claim to satisfy a template.
- Do not put an H1 in Markdown body; the Astro layout owns the H1.
- Code and commands stay unchanged across languages unless a locale-specific
  command is required; test them.
- Never publish secrets or private customer data.
- Google does not penalize AI text by itself; quality, usefulness, accuracy,
  first-hand evidence, and authority drive rankings. AI-pattern cleanup improves
  trust and readability but does not guarantee rankings.
