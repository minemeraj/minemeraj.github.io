---
id: TASK-29
title: 'Epic: AI Pilot Guardrails and MCP Security Lab'
status: To Do
assignee: []
created_date: '2026-12-26 11:51'
updated_date: '2026-12-26 13:03'
labels:
  - epic
  - ai-pilot
  - mcp-security
  - human-in-the-loop
  - evidence
milestone: m-2
dependencies: []
documentation:
  - doc-4
  - doc-5
  - doc-15
priority: medium
type: feature
ordinal: 29000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build order #3. Supports the AI Pilot offer. Reuse roadmap Lab B (TASK-2), repository shahriarspace/spring-ai-mcp-security-lab; no fifth lab.

Lab B scope: read-only tool first; OAuth2/scopes/origin checks; write/send/delete tool blocked until human approval; audit log; tests for 401, 403, allowed tool call, disallowed Origin, and approval gate; pluggable EU-hosted/OpenAI-compatible endpoint; synthetic data only.

Existing roadmap work in this epic:
- TASK-2: Lab B build. Extend for read-only-first tooling, approval gate, audit evidence, and pluggable EU-hosted/OpenAI-compatible endpoint.
- TASK-7: Article B1 (EN/DE), securing a Spring Boot MCP server with OAuth2 and tool-level authorization.

New child task in this epic:
- Human-in-the-loop AI pilot for existing Spring Boot apps: read-only first, approval, audit (EN/DE).

Build depends on flagship #1 (TASK-4) and CRA kit #2 (TASK-3); TASK-2 is set to depend on both.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 TASK-2 completes the Lab B guardrails with CI-proven 401, 403, allowed read-only tool, disallowed Origin, approval-gate, and audit-log evidence, plus a pluggable EU-hosted/OpenAI-compatible endpoint configuration.
- [ ] #2 Write, send, and delete tools remain blocked until explicit human approval is proven by tests; fixtures are synthetic and no private credentials are committed.
- [ ] #3 TASK-7 (B1) and the new human-in-the-loop AI pilot article are published in EN/DE with links to the lab evidence and clear limits.
- [ ] #4 TASK-2 depends on the flagship and CRA kit tasks so the build order is visible in Backlog.
<!-- AC:END -->
