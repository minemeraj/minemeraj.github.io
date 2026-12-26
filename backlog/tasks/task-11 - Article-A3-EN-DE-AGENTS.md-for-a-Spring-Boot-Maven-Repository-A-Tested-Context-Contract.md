---
id: TASK-11
title: >-
  Article A3 (EN/DE): AGENTS.md for a Spring Boot Maven Repository: A Tested
  Context Contract
status: To Do
assignee: []
created_date: '2026-12-26 11:39'
updated_date: '2026-12-26 13:02'
labels:
  - article
  - en
  - de
  - agent-context
milestone: m-5
dependencies:
  - TASK-1
  - TASK-6
documentation:
  - doc-4
  - doc-1
  - doc-15
priority: medium
type: docs
ordinal: 11000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Roadmap: doc-4 (Niche Article Roadmap 2027), brief A3, priority P2. Workflow: doc-1 (Article Workflow).

- Working slug: `agents-md-spring-boot-maven`
- German title: "AGENTS.md für ein Spring-Boot-Maven-Repository: ein getesteter Kontextvertrag"
- Search target: primary `agents.md`; secondary `ai coding context`,
  `ai coding agent skills`, `ai coding harness`, `agents.md example java`
- Reader: a team introducing a coding agent to an existing multi-module Maven
  Spring Boot repository where module boundaries, test commands, and version
  rules are not obvious.
- Pain evidence: Stack Overflow 2026 reports that 63.2% struggle with incomplete
  information and 60.9% say context lives in people's heads. Missing context is
  the third most cited AI disruption (49.3%). AGENTS.md files are a common
  convention, but most public examples are generic or for other ecosystems.
- Unique thesis: a useful AGENTS.md is a tested repository contract, not a
  prompt. It states build commands, module ownership, version rules, test
  evidence, forbidden changes, and where to look for decisions.
- Required artifact: Lab A with and without an `AGENTS.md`. Run the same task
  twice with the same agent and prompt, once on each branch. Record:
  - Files changed and diff size.
  - Commands run and test results.
  - Reviewer findings against the A1 review packet.
  - Which agent behavior was traceable to a specific instruction in the file.
  Clearly label this as one worked observation, not a benchmark.
- File content to include:
  - Repository map and module boundaries.
  - Build and test commands for one module and the full project.
  - Java and Spring Boot version rules.
  - Test evidence requirements and forbidden test weakening.
  - Security and persistence boundaries.
  - Where architecture decisions and migrations live.
  - What not to put: secrets, generated output, stale status notes.
- Proposed H2 sections:
  1. "What AGENTS.md can and cannot fix"
  2. "Inventory repository context"
  3. "Write the contract for a Maven multi-module build"
  4. "Worked task with and without the file"
  5. "Maintain it with review gates"
  6. "References"
- Overlap guard: the LLM integration article covers runtime AI architecture.
  This article covers repository context for coding agents.
- Links: future A1, `/blog/spring-boot-4-migration-checklist`,
  `/blog/spring-boot-production-readiness-checklist`, `/consulting`.
- Kill criterion: if the before/after task shows no observable difference or
  the result is only stylistic, drop the experiment angle and do not publish a
  generic prompt-tips post.
- Effort: medium. Priority: second.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Required artifact exists and is linked with commit hash, workflow run URL, and run date where CI evidence applies; it proves the brief's claims.
- [ ] #2 Every version, command, behavior, and primary-source claim is verified and recorded; versions are pinned in a tested-with block.
- [ ] #3 English and German article pair is published with matching slug, categories, tags, dates, localized SVG cover, and German internal links under /de/....
- [ ] #4 Article passes doc-1 workflow: TL;DR first, 4-6 H2 sections with H3 only inside H2, exactly 5 genuine FAQs, description about 150-160 characters, at least one foundational internal link plus one restrained next step, and no H1 in Markdown.
- [ ] #5 Claims stay within observed evidence and stated limits; no invented clients, benchmarks, certifications, zero-risk claims, or legal guarantees.
- [ ] #6 Overlap guard and kill criterion in the brief are honored; related existing articles are updated with links where useful.
- [ ] #7 pnpm check and production build pass; built EN/DE pages, internal links, JSON-LD, hreflang, sitemap, and llms.txt are verified.
- [ ] #8 Post-deploy visibility check follows doc-2 (SEO and AEO Visibility Runbook) and is recorded in doc-11 (AEO Visibility Baseline).
<!-- AC:END -->
