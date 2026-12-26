---
id: TASK-2
title: >-
  Lab B: Build spring-ai-mcp-security-lab for B1 and human-in-the-loop AI pilot
  guardrails
status: To Do
assignee: []
created_date: '2026-12-26 11:35'
updated_date: '2026-12-26 13:01'
labels:
  - lab
  - evidence
  - mcp-security
  - spring-ai
  - ai-pilot
  - human-in-the-loop
milestone: m-2
dependencies:
  - TASK-4
  - TASK-3
documentation:
  - doc-4
  - doc-5
  - doc-15
priority: high
type: feature
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
AI Pilot Guardrails build order #3 under epic TASK-29. Build/reuse shahriarspace/spring-ai-mcp-security-lab from doc-4; no fifth lab. Depends on flagship #1 (TASK-4) and CRA kit #2 (TASK-3).

Required setup:
- Spring Boot WebMVC MCP server; Spring AI 2.1.x and org.springaicommunity:mcp-server-security 0.2.x; local OAuth2 issuer issuing JWTs for tests.
- Read-only tool first; write, send, and delete tools blocked until explicit human approval.
- OAuth2/scopes/origin checks and audit log; CI tests for 401, 403, allowed read-only tool call, disallowed Origin, approval gate, and audit record with subject and tool name.
- Pluggable EU-hosted/OpenAI-compatible endpoint configuration; synthetic data only; no private credentials.

Rules: pin versions; record evidence as commit hash, workflow run URL, and run date; use existing tools; state community-module, WebMVC-only auth, JWT-only, no SSE, and tests-only issuer limits. Do not claim a production identity design.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 New repository shahriarspace/spring-ai-mcp-security-lab contains the Spring Boot WebMVC MCP server with pinned Spring AI 2.1.x and mcp-server-security 0.2.x versions.
- [ ] #2 A local OAuth2 issuer issues JWTs for tests; no production identity design or private credentials are included; fixtures are synthetic.
- [ ] #3 CI-proven tests show: no token returns 401; token without scope returns 403; token with scope calls the allowed read-only tool; disallowed Origin is rejected; allowed tool call writes an audit record with subject and tool name.
- [ ] #4 Write, send, and delete tools are blocked until explicit human approval; an approval-gate test proves the block before approval and the allowed path after recorded approval.
- [ ] #5 A pluggable EU-hosted or OpenAI-compatible endpoint configuration is present and tested with synthetic data; no vendor-specific credentials are committed.
- [ ] #6 CI evidence is recorded as commit hash, workflow run URL, and run date; limits are documented for TASK-7 (B1) and TASK-29.1 (human-in-the-loop article).
<!-- AC:END -->
