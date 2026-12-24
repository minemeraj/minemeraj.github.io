# Existing Article Audit Against Writing Skills

Date: 2026-12-24

## Scope and Method

Audited all 13 English articles in `src/content/blog/` and their 13 German
counterparts in `src/content/blog-de/` against:

- `.agents/skills/seo-aeo-blog-writer/SKILL.md`
- `.agents/skills/technical-writing/SKILL.md`

Checks used the Markdown source, frontmatter, and existing built site output.
No article was rewritten during this audit.

Important site adaptation: Astro renders the H1 from frontmatter `title`.
Article Markdown therefore must not add a second H1. A TL;DR block belongs at
the top of the Markdown body, directly after that rendered H1. FAQs are stored
in frontmatter `faqs` and rendered in the article layout.

## Verdict

**Technical substance: mostly solid.**
**Formal `seo-aeo-blog-writer` compliance: weak. Zero articles fully comply.**
**Formal `technical-writing` verification: incomplete. Zero articles provide full execution/version evidence.**

No existing article should be treated as a finished template for future
writing until the shared gaps are fixed. The strongest technical pieces are
the SBOM/Spring Boot how-to and comparison articles plus the CRA demo. The
weakest are the thin pieces that are under 800 words and have no FAQs,
internal links, or practical examples.

## Strict SEO/AEO Scorecard (English; German mirrors structure)

| Article | Words | H2 | FAQs | TL;DR | Internal links | Fenced code | Strict skill result |
| --- | ---: | ---: | ---: | --- | ---: | ---: | --- |
| `astro-technical-blog-seo-aeo.md` | 1345 | 13 | 5 | no | 7 | 6 | Fail: no TL;DR; too many H2; description 204 chars |
| `cra-vulnerability-readiness-demo.md` | 3096 | 25 | 0 | no | 1 | 0 (21 indented) | Fail: no TL;DR/FAQ; 25 H2; over 3000 words; indented code |
| `cyclonedx-vs-spdx.md` | 963 | 8 | 4 | no | 5 | 2 | Fail: no TL;DR; 4 FAQs; H2 count; description 177 chars |
| `dependency-track-vs-dependency-check.md` | 820 | 7 | 4 | no | 3 | 0 | Fail: no TL;DR; 4 FAQs; H2 count; near lower word bound |
| `from-sbom-to-vulnerability-response.md` | 428 | 6 | 0 | no | 0 | 2 | Fail: thin; no FAQ/TLDR; no internal links; possible stale demo commands |
| `generate-cyclonedx-sbom-spring-boot-maven.md` | 880 | 10 | 4 | no | 6 | 5 | Fail: no TL;DR; 4 FAQs; H2 count |
| `sbom-vs-vulnerability-scan.md` | 941 | 10 | 4 | no | 2 | 0 | Fail: no TL;DR; 4 FAQs; H2 count; description 179 chars |
| `spring-boot-actuator-health-checks.md` | 834 | 9 | 4 | no | 3 | 6 | Fail: no TL;DR; 4 FAQs; H2 count |
| `spring-boot-github-actions-sbom.md` | 828 | 10 | 4 | no | 4 | 1 | Fail: no TL;DR; 4 FAQs; H2 count; description 178 chars |
| `spring-boot-production-readiness-checklist.md` | 1170 | 13 | 4 | no | 4 | 5 | Fail: no TL;DR; 4 FAQs; H2 count |
| `upload-sbom-owasp-dependency-track.md` | 968 | 9 | 4 | no | 6 | 2 | Fail: no TL;DR; 4 FAQs; H2 count |
| `what-is-an-sbom.md` | 319 | 4 | 0 | no | 0 | 0 | Fail: thin; no FAQ/TLDR/links; no practical example |
| `why-i-built-this-site-with-astro.md` | 307 | 4 | 0 | no | 1 | 0 | Fail as long-form SEO article; okay only as short personal note |

### SEO/AEO findings across the set

- **TL;DR extraction block:** missing in 13/13 English and 13/13 German articles.
  German `generate-cyclonedx...` contains the sentence "Das ist die Kurzfassung"
  but no extractable TL;DR block; do not count that as compliant.
- **Exactly 5 FAQs:** only `astro-technical-blog-seo-aeo.md` has 5. Nine
  articles have 4; three have 0. German mirrors the same counts.
- **H2 4–6:** only `what-is-an-sbom.md`, `why-i-built-this-site-with-astro.md`,
  and `from-sbom-to-vulnerability-response.md` have 4–6 H2. Ten have 7–25 H2;
  the CRA article should fold its 25 H2 sections into 5–6 main sections with H3s.
- **Default length:** 3 articles are under 800 words (`from-sbom`, `what-is`,
  `why-built`). One is over 3000 (`cra-vulnerability-readiness-demo`, 3096 EN /
  3067 DE). The rest are 820–1345, below the default 1500 target but inside
  800–3000 hard bounds.
- **Internal links:** `from-sbom` and `what-is` have none; `why-built` has one.
  The other ten have 2–7 internal links and are much better connected.
- **Body-level next step/CTA:** largely absent. The layout adds author links and
  related posts, but the article body rarely has a clear next step or a
  restrained consulting CTA. Do not add aggressive sales CTAs to technical
  articles; add one relevant next step where it genuinely helps.
- **Meta descriptions:** 7/13 English and 10/13 German descriptions exceed 160
  characters (up to 236 German chars). Shorten to ~150–160 characters while
  keeping the primary keyword.
- **Primary keyword/search intent:** not documented per article. Titles and
  first paragraphs usually contain clear search phrases, but there is no
  explicit primary/secondary keyword record or SERP evidence for the set.
- **Comparison tables:** comparison articles are strong here: `cyclonedx-vs-spdx`
  (9 table rows), `dependency-track-vs-dependency-check` (9),
  `sbom-vs-vulnerability-scan` (8), `spring-boot-actuator-health-checks` (5).
- **H1 discipline:** Markdown has no H1; layout renders one H1 from frontmatter.
  Keep it that way when applying the skill.
- **German parity:** German articles mirror the English structure and counts.
  They inherit the same missing TL;DRs, 4-FAQ patterns, H2 counts, and short
  pieces. German descriptions are generally longer than English.

## Technical Writing Findings

### Strengths

- Explanations are concrete and avoid hype; they separate scanner findings
  from exploitability and business risk.
- Code examples exist where they matter: CycloneDX Maven plugin, Actuator
  probes, GH Actions workflow, SBOM upload API, Dependency-Track commands.
- Several articles pin versions or specific commands (for example CycloneDX
  Maven Plugin `2.9.3`, Java `21`, Spring Boot `4.2.1`, OSV-Scanner `2.8.0`,
  JDK `27` in the CRA article).
- Good comparison tables and good use of official references.
- `astro-technical-blog-seo-aeo.md` includes canonical, structured-data,
  llms.txt, and agent discovery details; it is the best-aligned piece for this
  site's SEO/AEO strategy.
- The CRA article has the strongest evidence chain: source code, live reports,
  exact before/after numbers, scope limits, and "this is not CRA certification"
  disclaimers.

### Gaps and accuracy risks

- **No execution evidence in articles.** None include a tested-on date, command
  output verification note, or tested commit/tool version matrix. `technical-writing`
  requires verifying that commands compile/run and that steps produce the
  claimed result. Run and verify before marking any article as reviewed.
- **CRA article code blocks are indented, not fenced.** It has 21 indented code
  snippets and 0 fenced language-tagged blocks. Convert them to fenced
  `bash`, `xml`, `json`, `java`, `yaml`, etc. for syntax highlighting and
  reliable copy/paste. It is also 96 words over the skill's 3000-word maximum.
- **Placeholder credentials:** `YOUR_API_KEY` appears in `upload-sbom...`,
  `from-sbom...`, and the CRA article. Prefer explicit environment-variable
  setup (for example `export DT_API_KEY="<your-key>"` and explain where to
  obtain it) and never include real credentials.
- **Version drift:** many articles do not state the exact Dependency-Track,
  OSV-Scanner, Spring Boot, or plugin version tested. Add a short `Tested with`
  line or table where commands and XML/YAML snippets depend on versions.
- **Potential stale article:** `from-sbom-to-vulnerability-response.md` is 428
  words and references an older demo workflow (`python3 scripts/check_sbom.py`).
  Verify these commands against the current
  `shahriarspace/cra-vulnerability-demo` repository; if stale, update or merge
  into the CRA article and leave a clearer short pointer instead of a thin
  duplicate.
- **Thin content:** `what-is-an-sbom.md` (319 words) and
  `why-i-built-this-site-with-astro.md` (307 words) are below the skill's
  minimum default. Expand with practical examples, version notes, and real
  FAQs, or explicitly mark them as short notes rather than SEO target pages.
- **Code tests not executed during this audit:** formatting, links, and
  structure were checked; every snippet was not compiled or run. Do not claim
  runtime verification until commands are run in the matching environment.

## Recommended Remediation Order

1. **CRA article:** convert indented code to fenced blocks, trim below 3000
   words, add TL;DR + 5 real FAQs, fold 25 H2 into ~6 H2 with H3 subsections,
   add 2–3 internal links (already has `/projects`), keep the verified evidence
   and disclaimers.
2. **Ten 800–1500 word technical articles:** add TL;DR blocks at the top,
   add a fifth genuine FAQ only where it adds real value (otherwise record the
   skill deviation rather than inventing filler), reduce H2s to 4–6 by grouping
   under H3s, shorten meta descriptions to ~150–160 chars, add a tested-with
   line and one relevant next step.
3. **Thin articles:** expand `from-sbom`, `what-is-an-sbom`, and `why-built`
   with concrete examples, links, FAQs, and TL;DRs; verify or retire stale CRA
   demo commands.
4. **German pairs:** apply every structural fix to both files together; check
   German TL;DR/FAQ/H2/meta length parity and final German `pnpm build`.
5. **Then re-run audit** with `pnpm check`, production build, and a compliance
   checklist per article.

## Next Step

Review and approve the remediation order before editing articles. Do not
rewrite technical claims silently; fix structure/SEO first, then verify code
and command accuracy against the repositories and tool versions.
