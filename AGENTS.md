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

Full repeatable workflow: `doc-1` (run `backlog doc view doc-1 --plain`).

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

<!-- BEGIN:seo-aeo-visibility-rules -->

# SEO and AEO visibility: check discovery, crawl, and indexing

Discovery is not indexing. A sitemap entry, IndexNow `200`/`202`, or a successful
deploy does not prove that a page appears in Google, Bing, or AI answers.

Use this order:

1. Read `doc-2` (`backlog doc view doc-2 --plain`) before checking visibility.
2. After every production deploy with new or changed pages, run the technical
   smoke check. Verify sitemap count, `200` on no-slash URLs, slash-to-no-slash
   redirect, canonical URL, `robots.txt`, `llms.txt`, and sitemap files.
3. Run the existing `.github/workflows/seo-maintenance.yml` IndexNow workflow,
   or submit the current sitemap URLs with one IndexNow POST. Confirm the sitemap
   count in Google Search Console and Bing Webmaster Tools.
4. Open the browser and check Google Search Console URL Inspection, Bing
   Webmaster Tools URL Inspection, `site:shahriarrobbani.com`,
   `site:shahriarrobbani.com/blog`, the brand query, and 2 to 3 target queries.
   Request indexing for only 1 to 3 priority URLs.
5. Check again 48 to 72 hours after publish and weekly while the site is new.
   If a page is still not indexed after 72 hours, follow the failure playbook.
6. Record factual results under `## Indexing check: YYYY-MM-DD` in
   `doc-11` (`backlog doc update doc-11 --content ...`; never edit the markdown
   file directly). Include sitemap counts, IndexNow status, Google and Bing
   index states, live search presence, fixes, and next check date.

Do not:

- Claim a page is indexed when Search Console or Bing says it is only
  discovered or unknown.
- Claim a ranking from a branded query alone.
- Hand-edit generated files in `dist/`, sitemaps, or search indexes.
- Build a custom index checker or crawler. Use Search Console, Bing Webmaster
  Tools, the existing SEO maintenance workflow, IndexNow, and the browser.
- Change canonical URLs back to trailing slashes. The live setup is no trailing
  slash with `assets.html_handling: "drop-trailing-slash"` in `wrangler.jsonc`.

<!-- END:seo-aeo-visibility-rules -->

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

<!-- BEGIN:main-only-deploy-rules -->

# Deployment: main branch only

`main` is the only long-lived branch and the only branch allowed to deploy.
Do not deploy from feature branches or detached commits.

1. Work on a short-lived branch only if needed, then merge it into `main`.
2. Push `main` before deploying. GitHub Pages deploys only from `main`; the workflow skips other refs.
3. Run Cloudflare deploys from a clean `main` checkout synced with `origin/main`:
   `pnpm run deploy:cf-workers` (the deploy script refuses non-`main` branches and dirty trees).
4. After every deploy, verify both live hosts: `https://shahriarrobbani.com` and `https://minemeraj.github.io/`.
5. Never leave a deployable commit only on a side branch.

<!-- END:main-only-deploy-rules -->

<!-- BEGIN:backlog-cli-only-rules -->

# Backlog.md: CLI only, never touch its Markdown files manually

Never open, read, grep, create, edit, or overwrite files under `backlog/`
with normal file tools or shell redirection. Always use the `backlog` CLI:

- Discover: `backlog doc list --plain`, `backlog task list --plain`, `backlog search "..." --plain`
- Read: `backlog doc view <id> --plain`, `backlog task view <id> --plain`
- Update: `backlog task ...`, `backlog doc create|update ...`, `backlog milestone ...`
- Use `--json` only when a script needs stable fields.

Never use `read`, `grep`, `cat`, `Get-Content`, `edit`, `write`, `Set-Content`,
`git show`, `git checkout`, or redirection on Backlog markdown files.
Manual reads waste tokens; the CLI returns only the needed fields and keeps
ids, links, ordinals, and timestamps consistent.
Git stage/commit of CLI-generated changes is allowed.

<!-- END:backlog-cli-only-rules -->

<!-- BACKLOG.MD GUIDELINES START -->
<!-- backlog.md-instructions-version: 1.49.3 -->
<CRITICAL_INSTRUCTION>

## Backlog.md Workflow

This project uses Backlog.md for task and project management.

**For every user request in this project, run `backlog instructions overview` before answering or taking action.**

Use the overview to decide whether to search, read, create, or update Backlog tasks.

Before task lifecycle actions, read the matching detailed guide:
- `backlog instructions task-creation` before creating or splitting tasks
- `backlog instructions task-execution` before planning, changing status or assignee, adding a plan or implementation notes, or implementing task work
- `backlog instructions task-finalization` before checking acceptance criteria, writing final summaries, or moving tasks to terminal statuses

Use `backlog <command> --help` before running unfamiliar commands. Help shows options, fields, and examples.

Do not edit Backlog task, draft, document, decision, or milestone markdown files directly. Use the `backlog` CLI so metadata, relationships, and history stay consistent.

</CRITICAL_INSTRUCTION>
<!-- BACKLOG.MD GUIDELINES END -->
