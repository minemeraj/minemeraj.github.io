---
id: TASK-29.1
title: >-
  Article (EN/DE): Human-in-the-Loop AI Pilot for Existing Spring Boot Apps —
  Read-Only First, Approval, Audit
status: To Do
assignee: []
created_date: '2026-12-26 11:52'
updated_date: '2026-12-26 13:03'
labels:
  - article
  - en
  - de
  - ai-pilot
  - mcp-security
  - human-in-the-loop
milestone: m-2
dependencies:
  - TASK-2
documentation:
  - doc-4
  - doc-1
  - doc-5
  - doc-15
parent_task_id: TASK-29
priority: high
type: docs
ordinal: 34000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
AI Pilot Guardrails build order #3 under TASK-29. Work from Lab B / TASK-2 artifacts. Workflow: doc-1 (Article Workflow).

Article focus: how to add an AI pilot safely to an existing Spring Boot application: read-only tools first, OAuth2/scopes/origin checks, human approval before write/send/delete tools, audit logging, synthetic data, and a pluggable EU-hosted or OpenAI-compatible endpoint.

Use Lab B CI evidence for 401, 403, allowed read-only tool call, disallowed Origin, approval gate, and audit record with subject and tool name. State the limits of the community security module, test issuer, WebMVC-only auth, and supported transports. Do not claim a production identity design, invented business results, or legal guarantees.

Overlap guard:
- /blog/spring-ai-mcp-server-client-example covers starter setup and read-only tool design.
- /blog/llm-integration-existing-spring-boot-application covers integration architecture.
- TASK-7 (B1) covers OAuth2 and tool-level authorization.
- This article covers the human-in-the-loop pilot guardrails as a whole: read-only first, approval gate, audit, and pluggable endpoint.

Required links: /blog/spring-ai-mcp-server-client-example, /blog/llm-integration-existing-spring-boot-application, /consulting.

Kill criterion: if the approval gate or audit evidence cannot be shown in CI, keep the article as draft.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Required artifact links to TASK-2 CI evidence with commit hash, workflow run URL, and run date; it proves read-only first behavior, approval gate, audit logging, 401/403/origin tests, and the pluggable EU-hosted/OpenAI-compatible endpoint configuration.
- [ ] #2 Every version, command, behavior, and primary-source claim is verified and recorded; versions are pinned in a tested-with block.
- [ ] #3 English and German article pair is published with matching slug, categories, tags, dates, localized SVG cover, and German internal links under /de/....
- [ ] #4 Article passes doc-1 workflow: TL;DR first, 4-6 H2 sections with H3 only inside H2, exactly 5 genuine FAQs, description about 150-160 characters, at least one foundational internal link plus one restrained next step, and no H1 in Markdown.
- [ ] #5 Approval gate is shown blocking write/send/delete tools until explicit human approval; fixtures are synthetic and no private credentials or real business results are claimed.
- [ ] #6 Overlap guard and kill criterion are honored; related existing articles are updated with links where useful instead of creating near-duplicates.
- [ ] #7 pnpm check and production build pass; built EN/DE pages, internal links, JSON-LD, hreflang, sitemap, and llms.txt are verified.
- [ ] #8 Post-deploy visibility check follows doc-2 (SEO and AEO Visibility Runbook) and is recorded in doc-11 (AEO Visibility Baseline).
<!-- AC:END -->
