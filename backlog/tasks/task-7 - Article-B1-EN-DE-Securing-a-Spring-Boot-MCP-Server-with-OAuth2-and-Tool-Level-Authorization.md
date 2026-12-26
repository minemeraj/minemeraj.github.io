---
id: TASK-7
title: >-
  Article B1 (EN/DE): Securing a Spring Boot MCP Server with OAuth2 and
  Tool-Level Authorization
status: To Do
assignee: []
created_date: '2026-12-26 11:39'
updated_date: '2026-12-26 13:02'
labels:
  - article
  - en
  - de
  - mcp-security
  - spring-boot
milestone: m-2
dependencies:
  - TASK-2
documentation:
  - doc-4
  - doc-1
  - doc-15
priority: high
type: docs
ordinal: 7000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Roadmap: doc-4 (Niche Article Roadmap 2027), brief B1. AI Pilot build order #3 under epic TASK-29. Workflow: doc-1 (Article Workflow).

- Working slug: `spring-boot-mcp-server-oauth2-tool-authorization`
- German title: "Spring-Boot-MCP-Server mit OAuth2 und Tool-Autorisierung absichern"
- Search target: primary `mcp server security`; secondary
  `spring ai mcp security`, `mcp tool permissions`, `spring ai mcp oauth2`,
  `mcp server spring boot`
- Reader: a Spring Boot developer exposing one or two application capabilities
  through an MCP server and needing scoped authorization, origin checks, and
  audit evidence.
- Pain evidence: `mcp server` is the strongest AI infrastructure term in the
  Google Trends sample (8.4 US, 9.9 DE relative to the `code review` anchor).
  Spring AI's MCP server transport is authentication-agnostic by default, and
  the current security module is community-maintained and marked work in
  progress.
- Unique thesis: MCP security is not one filter. It is four controls together:
  authenticated transport, audience validation, per-tool authorization, and
  origin validation. Each has failure modes the others do not cover.
- Required artifact: Lab B using Spring AI 2.1.x and
  `org.springaicommunity:mcp-server-security` 0.2.x. A local OAuth2 issuer
  issues JWTs. Tests must prove:
  - Request without token returns 401.
  - Token without required scope returns 403.
  - Token with scope calls the allowed read-only tool.
  - Disallowed `Origin` is rejected.
  - Each tool call writes an audit record with subject and tool name.
- Scope and limits to state plainly:
  - The security module is community-driven and not officially endorsed by
    Spring AI or MCP.
  - At the time of source review, OAuth2 and API key auth are WebMVC-only;
    JWT is supported, opaque tokens are not; SSE is not supported.
  - Spring AI MCP transport does not validate `Origin` by default.
  - A local tests-only issuer is not a production identity design.
- Proposed H2 sections:
  1. "What the MCP transport does not secure"
  2. "Verify the module version and support boundary"
  3. "Configure OAuth2 issuer and audience validation"
  4. "Map scopes to tools with method security"
  5. "Enforce Origin, session, and audit evidence"
  6. "References"
- Overlap guard: the existing `spring-ai-mcp-server-client-example` covers
  starter setup and read-only tool design. This article starts at the security
  layer and does not repeat starter basics.
- Links: `/blog/spring-ai-mcp-server-client-example`,
  `/blog/llm-integration-existing-spring-boot-application`, `/consulting`.
- Kill criterion: if the pinned community module and a local issuer cannot pass
  the 401, 403, allowed-call, and Origin tests in CI, keep the article as draft.
- Effort: high. Build order #3 under epic TASK-29, after flagship #1 and CRA kit #2.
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
