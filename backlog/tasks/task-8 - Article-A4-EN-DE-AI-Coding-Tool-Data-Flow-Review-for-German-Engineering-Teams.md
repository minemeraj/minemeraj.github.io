---
id: TASK-8
title: >-
  Article A4 (EN/DE): AI Coding Tool Data-Flow Review for German Engineering
  Teams
status: To Do
assignee: []
created_date: '2026-12-26 11:39'
updated_date: '2026-12-26 13:02'
labels:
  - article
  - en
  - de
  - ai-governance
  - de-market
milestone: m-5
dependencies:
  - TASK-4
documentation:
  - doc-4
  - doc-1
  - doc-15
priority: high
type: docs
ordinal: 8000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build order #4 under epic TASK-30. Start only after flagship demo TASK-4 completes. This article does not depend on Lab A artifacts, so the gate is direct.

Roadmap: doc-4 (Niche Article Roadmap 2027), brief A4, priority P1. Workflow: doc-1 (Article Workflow).

- Working slug: `ai-coding-tool-data-flow-review-germany`
- German title: "KI-Coding-Tools in deutschen Engineering-Teams: Datenflüsse prüfen und Entscheidungen belegen"
- Search target: primary `ki coding agent`; secondary
  `lokaler ki coding agent`, `copilot datenschutz`, `ai coding governance`,
  `ki governance unternehmen`
- Reader: a German CTO or engineering lead choosing or renewing a coding-agent
  tool when code sovereignty, works councils, and review cost are on the
  decision sheet.
- Pain evidence: CloudBees 2026 reports that 64% of German IT managers say
  sovereignty concerns limited AI coding tool choice, versus 41% in the UK.
  34% say review costs at least as much time as AI saves. GitLab Germany 2026
  reports manual compliance work and seven lost working hours per week.
- Unique thesis: a chat-AI data policy is not enough for coding agents. The
  review must follow code, prompts, repository indexes, logs, review comments,
  and agent memory across the tool chain.
- Required artifact:
  - A data-flow map that separates prompt content, code context, indexing,
    retention, telemetry, and model training.
  - A vendor evidence request list with concrete questions about retention,
    deletion, subprocessors, region, repository indexing, audit logs, and local
    deployment.
  - A one-page decision record template with a go, conditional-go, or no-go
    outcome.
  - A worked example using only controls documented in official vendor
    documentation at publication time. If no vendor pattern can be verified,
    keep the worked example vendor-neutral and say so.
- Metrics section: define review turnaround, rework, change failure rate, escaped
  defects, and model cost per merged change. Do not invent ROI percentages.
- Proposed H2 sections:
  1. "Why chat-AI policies miss coding agents"
  2. "Map code, context, and telemetry flows"
  3. "Vendor evidence that must exist before a pilot"
  4. "Measure review cost and delivery outcomes"
  5. "Decision record and operating guardrails"
  6. "References"
- Legal boundary: technical evaluation, not legal advice. EU hosting alone does
  not prove compliance.
- Overlap guard: the existing LLM integration article covers application LLM
  architecture. This article covers coding-tool adoption and code data flows.
- Links: `/blog/llm-integration-existing-spring-boot-application`,
  `/blog/spring-boot-production-readiness-checklist`, `/consulting`.
- Kill criterion: if the evidence list turns into generic security questions
  without coding-agent-specific data flows, do not publish.
- Effort: medium. Priority: first.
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
