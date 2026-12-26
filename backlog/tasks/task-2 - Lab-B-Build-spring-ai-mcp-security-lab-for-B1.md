---
id: TASK-2
title: 'Lab B: Build spring-ai-mcp-security-lab for B1'
status: To Do
assignee: []
created_date: '2026-12-26 11:35'
labels:
  - lab
  - evidence
  - mcp-security
  - spring-ai
milestone: m-0
dependencies: []
documentation:
  - doc-4
  - doc-5
priority: high
type: feature
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the shared evidence lab for B1 from doc-4 (Niche Article Roadmap 2027).

Repository: `shahriarspace/spring-ai-mcp-security-lab` (new).

Required setup:
- Spring Boot WebMVC MCP server.
- Spring AI 2.1.x and `org.springaicommunity:mcp-server-security` 0.2.x.
- Local OAuth2 issuer issuing JWTs.
- Tests for 401, 403, allowed tool call, disallowed origin, and audit log.

Rules: pin versions; record CI evidence as commit hash, workflow run URL, and run date; keep credentials out; use a local tests-only issuer and synthetic data. State the community-module and transport limits in the article.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 New repository shahriarspace/spring-ai-mcp-security-lab contains the Spring Boot WebMVC MCP server with pinned Spring AI 2.1.x and mcp-server-security 0.2.x versions.
- [ ] #2 A local OAuth2 issuer issues JWTs for tests; no production identity design or private credentials are included.
- [ ] #3 CI-proven tests show: no token returns 401; token without scope returns 403; token with scope calls the allowed read-only tool; disallowed Origin is rejected; allowed tool call writes an audit record with subject and tool name.
- [ ] #4 CI evidence is recorded as commit hash, workflow run URL, and run date.
- [ ] #5 Lab limits (community module, WebMVC-only auth, JWT-only, no SSE, tests-only issuer) are documented for the article.
<!-- AC:END -->
