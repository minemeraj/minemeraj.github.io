---
id: doc-4
title: Niche Article Roadmap 2027
type: specification
created_date: '2026-12-26 11:30'
updated_date: '2026-12-26 11:30'
tags:
  - roadmap
  - articles
  - content
  - research
---
# Niche Article Roadmap 2027

Date: 2026-12-25
Purpose: plan eight English and German article pairs based on
`doc-13` / `doc-14` (Software Engineering Search Demand and Pain Research) and
`doc-12` (Keyword and Query Research; `backlog doc view doc-12`).

The goal is not more tutorials. The goal is narrow, evidence-backed articles
that solve one specific engineering or buying problem and are hard to copy
without doing the same work.

## Editorial bar

Every article in this roadmap must pass these rules before publishing.

1. **One reader, one scenario, one decision.**
   The reader is named, the stack is pinned, and the constraint is explicit. No
   article targets "software engineers" or "AI users" in general.
2. **A concrete artifact proves the article.**
   Each article links to a tested repository, commit, CI run, review template,
   data-flow map, SBOM/VEX file, or decision record.
3. **Code must run.**
   Java and Maven examples must compile and pass tests in GitHub Actions.
   Versions, commands, expected failures, and limits must be recorded from the
   run. No untested code is published.
4. **Primary sources only.**
   Spring docs, Spring release notes, MCP specification, Spring AI docs,
   CycloneDX specification, BSI, EU CRA text, and official tool docs are
   authority. Vendor surveys provide pain context, not technical truth.
5. **No generic article shapes.**
   No "what is X", "top 10 tools", "introduction to Y", or broad future-of-AI
   posts. Titles include the stack, version, or constraint.
6. **Explicit overlap guard.**
   Every article states which existing article it extends and what it does not
   repeat.
7. **Limits are part of the product.**
   Each article includes a section on what the method, tool, or evidence does
   not prove.
8. **German is not a literal translation.**
   German titles and sections use German engineering language and Sie-form.
   Commands, code, and product names stay unchanged.
9. **Kill criteria are real.**
   If the lab, version, or primary source does not support the claim, the
   article stays in draft or is dropped. It is not softened into general advice.

## Clusters and priority

| Priority | ID | Cluster | Working title | Primary query | Main artifact | Effort |
|---|---|---|---|---|---|---|
| P1 | C1 | Spring Boot upgrades | Spring Boot 4.0 to 4.2 Migration: Runtime Traps in Proxies, AMQP Starters, and Multipart Limits | `spring boot 4.2 migration` | Upgraded Maven service with CI tests and failure evidence | Medium |
| P1 | A1 | AI code review | AI Code Review Gate for Spring Boot Pull Requests: A Worked Maven Example | `ai code review best practices` | Sample agent pull request plus review packet template | High |
| P1 | B1 | MCP security | Securing a Spring Boot MCP Server with OAuth2 and Tool-Level Authorization | `mcp server security` | MCP server lab with issuer, scopes, tests, audit log | High |
| P1 | A4 | German AI governance | AI Coding Tool Data-Flow Review for German Engineering Teams | `ki coding agent` / `copilot datenschutz` | Data-flow map, vendor evidence request list, decision record | Medium |
| P2 | A2 | AI code review | Reviewing AI-Generated Spring Security Configuration in Spring Boot | `spring security code review` | Insecure and corrected config with MockMvc tests | Medium |
| P2 | D1 | CRA evidence | CycloneDX VEX for Spring Boot: Recording and Validating Not-Affected Decisions | `cyclonedx vex` | VEX artifact validated against the CycloneDX schema | Medium |
| P2 | A3 | Agent context | AGENTS.md for a Spring Boot Maven Repository: A Tested Context Contract | `agents.md` | Context file plus one worked before/after agent task | Medium |
| P3 | C2 | Legacy modernization | Characterization Tests Before AI-Assisted Spring Boot 2.7 Modernization | `legacy modernization with ai` | Legacy lab with tests, agent diff, and rejected test change | High |

Ordering logic:

- C1 is time-sensitive because Spring Boot 4.0 OSS support ends on 2026-12-31
  according to `api.spring.io`.
- A1, B1, and A4 match the strongest overlap of 2026 pain data and search
  demand.
- A2, A3, and D1 deepen existing clusters and create internal link paths.
- C2 has high value but needs a stable legacy lab, so it comes after the core
  review and MCP articles.

## Shared evidence labs

Do not create one repository per article. Use four labs and tag or branch each
article state.

| Lab | Repository | Covers | Required setup |
|---|---|---|---|
| Lab A | `shahriarspace/spring-boot-ai-review-lab` (new) | C1, A1, A2, A3 | Maven multi-module Spring Boot service; tags for 4.0.x and 4.2.x; branches for agent pull requests and security defects; GitHub Actions with JDK 17, 21, and 25 where supported |
| Lab B | `shahriarspace/spring-ai-mcp-security-lab` (new) | B1 | Spring Boot WebMVC MCP server; Spring AI 2.1.x; `org.springaicommunity:mcp-server-security` 0.2.x; local OAuth2 issuer; tests for 401, 403, allowed tool call, disallowed origin, audit log |
| Lab C | `shahriarspace/cra-vulnerability-demo` (existing) | D1 | Reuse the existing SBOM and OSV-Scanner demo; add VEX JSON, CycloneDX CLI validation, and release evidence notes |
| Lab D | `shahriarspace/spring-boot-27-modernization-lab` (new) | C2 | Spring Boot 2.7 branch with thin tests; characterization tests; CI baseline; upgrade branch |

Rules for all labs:

- Pin Java, Maven, Spring Boot, Spring AI, MCP security module, and tool
  versions in the article's "tested with" block.
- Store evidence as a commit hash, workflow run URL, and run date. Do not claim
  behavior that was not observed in CI.
- Use GitHub Actions and existing tools. Do not build custom scanners, auth
  servers, or validators when a maintained project exists.
- Keep private credentials out of the lab. Use local test issuers and synthetic
  data.
- Update an existing article instead of creating a near duplicate when the new
  evidence fits there better.

## Article briefs

### P1: C1 — Spring Boot 4.0 to 4.2 Migration: Runtime Traps in Proxies, AMQP Starters, and Multipart Limits

- Working slug: `spring-boot-4-0-to-4-2-migration-traps`
- German title: "Spring Boot 4.0 auf 4.2 migrieren: Laufzeitfallen bei Proxies, AMQP-Startern und Multipart-Limits"
- Search target: primary `spring boot 4.2 migration`; secondary
  `spring boot 4.1 migration`, `spring boot 4.0 end of life`,
  `spring boot forwarded headers`, `spring boot rabbitmq amqp starter`
- Reader: a team already on Spring Boot 4.0 or 4.1 with a reverse proxy,
  RabbitMQ or AMQP, and file uploads. The upgrade compiles, but behavior changes
  at runtime.
- Pain evidence: the upgrade is time-bound, and Spring Boot 4.2 release notes
  list real breaking changes that a normal compile or unit test suite can miss.
- Unique thesis: a 4.0 to 4.2 upgrade is not a version-number bump. Four
  runtime surfaces need explicit tests before rollout: forwarded headers, AMQP
  starters, multipart limits, and REST test/client behavior.
- Required artifact: Lab A tags `boot-4.0.x` and `boot-4.2.x`. The service uses
  a proxy header path, RabbitMQ starter, and multipart endpoint. CI shows the
  old configuration failing after the upgrade and the corrected configuration
  passing.
- Verify from official release notes at draft time:
  - Spring Boot 4.1 release notes: removed 4.0 deprecations, `-DskipTests` and
    AOT behavior, jOOQ Java 21 requirement, Derby and layertools changes.
  - Spring Boot 4.2 release notes: forwarded header properties under
    `server.request.header.forwarded`, deprecated `RestTemplate` support in
    favor of `RestClient`, RabbitMQ starter rename from
    `spring-boot-starter-amqp` to `spring-boot-starter-rabbitmq`, WebFlux
    multipart defaults, buildpack builder change, embedded LDAP SSL bundle
    requirement.
  - Confirm column names, defaults, and exact property keys in the pinned
    source release.
- Proposed H2 sections:
  1. "What changes after Spring Boot 4.0"
  2. "Forwarded headers and proxy defaults"
  3. "RabbitMQ and the AMQP starter split"
  4. "Multipart limits and deprecated REST test clients"
  5. "Upgrade sequence, tests, and rollback evidence"
  6. "References"
- Artifact checks: CI matrix on supported Java versions, a test that fails on
  the old proxy configuration, a test that proves the selected AMQP starter,
  and a multipart test at the new limit.
- Overlap guard: the existing `spring-boot-4-migration-checklist` covers 3.5 to
  4.x. This article starts at 4.0 and covers only runtime changes from 4.1 and
  4.2.
- Links: `/blog/spring-boot-4-migration-checklist`,
  `/blog/spring-boot-production-readiness-checklist`, `/consulting`.
- Kill criterion: if Lab A cannot reproduce at least three release-note changes
  on a real upgrade path, fold the findings into the existing migration article
  instead.
- Effort: medium. Priority: first.

### P1: A1 — AI Code Review Gate for Spring Boot Pull Requests: A Worked Maven Example

- Working slug: `ai-code-review-gate-spring-boot`
- German title: "KI-Code-Review-Gate für Spring-Boot-Pull-Requests: ein durchgerechnetes Maven-Beispiel"
- Search target: primary `ai code review best practices`; secondary
  `ai code review`, `code review agent`, `spring boot code review`,
  `ai code review bottleneck`
- Reader: a tech lead or Java engineer reviewing pull requests produced by a
  coding agent in a Spring Boot 4.x Maven repository.
- Pain evidence: Stack Overflow 2026 reports plausible-but-wrong code (69.3%)
  and hard-to-review code (54.2%) as top AI disruptions. GitLab 2026 reports
  that 85% say the bottleneck moved to review and validation. Sonar 2026 finds
  that only 48% always verify AI code.
- Unique thesis: the review gate should start with risk surface and evidence,
  not line-by-line style comments. CI catches mechanical defects. Humans must
  review what tests cannot prove: authorization, transaction boundaries,
  operational defaults, and test weakening.
- Required artifact: Lab A with a baseline branch and a deliberately flawed
  agent-style PR. The PR must contain one defect that CI catches and one defect
  that passes CI but fails human review. The article shows both.
- Proposed defects to build and verify:
  - A test change that weakens or removes a regression assertion.
  - A configuration or serialization regression that fails a test.
  - A security or transaction-boundary change that existing tests do not catch.
- Required review packet:
  - Change intent and linked issue.
  - Diff size and changed modules.
  - Test delta: added, removed, skipped, or weakened tests.
  - Dependency and build changes.
  - Security-relevant config changes.
  - Runtime evidence: test output, logs, or migration checks.
- Proposed H2 sections:
  1. "Why AI code review fails at line level"
  2. "Build a review packet from the pull request"
  3. "Worked example: what CI caught"
  4. "Worked example: what CI missed"
  5. "Merge, split, or reject"
  6. "References"
- Diagram: Mermaid flowchart from agent PR to CI gate, review packet, human
  risk review, and merge or reject.
- Overlap guard: this is about review workflow, not migration steps. Link to C1
  and the migration guide for version details.
- Links: `/blog/spring-boot-4-migration-checklist`,
  `/blog/spring-boot-production-readiness-checklist`, `/consulting`.
- Cross-link: future A2 for the security-specific deep dive.
- Kill criterion: if the sample PR does not produce both a CI-caught defect and
  a CI-missed defect, do not publish a generic checklist.
- Effort: high. Priority: first.

### P1: B1 — Securing a Spring Boot MCP Server with OAuth2 and Tool-Level Authorization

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
- Effort: high. Priority: first.

### P1: A4 — AI Coding Tool Data-Flow Review for German Engineering Teams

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

### P2: A2 — Reviewing AI-Generated Spring Security Configuration in Spring Boot

- Working slug: `review-ai-generated-spring-security-config`
- German title: "KI-generierte Spring-Security-Konfiguration in Spring Boot prüfen"
- Search target: primary `spring security code review`; secondary
  `spring security permitall`, `spring security csrf disable`,
  `ai generated code security review`
- Reader: a Spring Boot developer reviewing an agent-written security
  configuration change that compiles and may even pass shallow tests.
- Pain evidence: Stack Overflow 2026 reports 23.5% of respondents lost time to
  AI security or privacy issues. Sonar 2026 reports 17% of developers say AI
  increased security vulnerabilities as a technical-debt impact. DORA 2025
  links higher AI adoption to higher delivery instability.
- Unique thesis: security review needs endpoint-to-rule evidence. An AI-written
  chain is not safe because it looks idiomatic. It is safe only when each
  exposed route has a tested authorization outcome.
- Required artifact: Lab A security branch with an insecure change and a
  corrected change. Use Spring Security 7 with Spring Boot 4.x. MockMvc tests
  must show:
  - Unauthenticated request is rejected.
  - Authenticated user without role is forbidden.
  - Authenticated user with role is allowed.
  - CSRF behavior on state-changing endpoint matches the chosen session or
    token model.
  - Method-level rule is enforced on the service, not only at the route.
- Defect classes to verify before writing: overly broad `permitAll`, disabled
  CSRF without a stateless token model, matcher order mismatch, method security
  not enabled, test slice bypassing the filter chain.
- Scope: servlet Spring MVC application. Do not mix WebFlux and servlet rules
  without separate evidence.
- Proposed H2 sections:
  1. "Why AI security config passes review"
  2. "Map every endpoint to an authorization rule"
  3. "CSRF, session, and method-security traps"
  4. "Prove outcomes with MockMvc"
  5. "Red flags and review questions"
  6. "References"
- Overlap guard: A1 links here for security surfaces. This article is a security
  deep dive, not another general review checklist.
- Links: future A1, `/blog/spring-boot-production-readiness-checklist`,
  `/consulting`.
- Kill criterion: if the vulnerable configuration cannot be made to pass the
  shallow tests and fail the proper security tests, the thesis is not proven.
- Effort: medium. Priority: second.

### P2: D1 — CycloneDX VEX for Spring Boot: Recording and Validating Not-Affected Decisions

- Working slug: `cyclonedx-vex-spring-boot`
- German title: "CycloneDX VEX für Spring Boot: Not-affected-Entscheidungen belegen und validieren"
- Search target: primary `cyclonedx vex`; secondary `vex sbom`,
  `vulnerability triage evidence`, `osv scanner vex`
- Reader: a team that already produces a CycloneDX SBOM and an OSV-Scanner
  report, and now needs machine-readable triage decisions for release evidence.
- Pain evidence: the existing CRA cluster covers SBOM generation, scanning,
  `security.txt`, and a 24-hour runbook. Teams still lack a way to record why a
  finding is not affected without leaving a spreadsheet or a scanner ignore
  rule. OSV-Scanner does not natively emit or consume VEX, and CycloneDX VEX has
  its own states and justification values.
- Unique thesis: VEX is an evidence format, not a scanner suppression button.
  Each `not_affected` entry needs a justification, a detail, a timestamp, and
  a link to the component or vulnerability.
- Required artifact:
  - Extend `cra-vulnerability-demo` with one CycloneDX VEX JSON document for a
    recorded finding.
  - Use a valid `analysis.state`, `analysis.justification`, `detail`,
    `firstIssued`, and `lastUpdated`; include at least one `in_triage` or
    `resolved` example only if supported by evidence.
  - Validate with the maintained CycloneDX CLI, using the correct input version
    if needed.
  - Document whether and how Dependency-Track consumes the VEX file. If that
    import is not reproducible, keep the validated VEX file as the artifact and
    state the gap.
- Proposed H2 sections:
  1. "SBOM and scan are inputs, not decisions"
  2. "When a finding is not affected"
  3. "Build the CycloneDX VEX record"
  4. "Validate and attach it to release evidence"
  5. "What VEX does not prove"
  6. "References"
- Verify before drafting: CycloneDX VEX schema and enum values, CycloneDX CLI
  validation command, Dependency-Track VEX behavior, and current OSV-Scanner
  capabilities.
- Overlap guard: `cra-sbom-vulnerability-intake-spring-boot` covers intake,
  scanning, triage, and reporting. This article covers only machine-readable
  VEX evidence for a triage decision.
- Links: `/blog/cra-sbom-vulnerability-intake-spring-boot`,
  `/blog/cra-vulnerability-readiness-demo`,
  `/blog/from-sbom-to-vulnerability-response`, `/consulting`.
- Kill criterion: if the VEX document does not validate and the finding cannot
  be traced back to the SBOM and scan report, do not publish.
- Effort: medium. Priority: second.

### P2: A3 — AGENTS.md for a Spring Boot Maven Repository: A Tested Context Contract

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

### P3: C2 — Characterization Tests Before AI-Assisted Spring Boot 2.7 Modernization

- Working slug: `ai-spring-boot-2-7-modernization-characterization-tests`
- German title: "Characterization-Tests vor der KI-gestützten Modernisierung von Spring Boot 2.7"
- Search target: primary `legacy modernization with ai`; secondary
  `spring boot 2.7 migration`, `ai legacy code refactoring`,
  `legacy modernization agents`
- Reader: a team maintaining a Spring Boot 2.7 service that cannot jump to
  Spring Boot 4.x in one change and wants to use coding agents without losing
  behavior.
- Pain evidence: Sonar 2026 ranks managing technical debt as the top toil task
  (41%), debugging legacy code second (32%), and understanding existing systems
  third (23%). Stack Overflow 2026 reports 69.3% cite plausible-but-wrong AI
  code as a time loss. Search demand for legacy modernization is more commercial
  than informational.
- Unique thesis: AI is useful after the behavior baseline exists. The first job
  is characterization tests, not a rewrite. Agents can propose changes and tests,
  but a reviewer must reject any diff that changes the baseline tests or masks
  a failure.
- Required artifact: Lab D with a Spring Boot 2.7 service, a small test suite,
  and three branches:
  - Baseline with added characterization tests.
  - Agent-assisted upgrade attempt containing one useful change and one
    test-weakening change.
  - Human-reviewed version where the test change is rejected and deterministic
    migration steps use OpenRewrite where applicable.
- Proposed H2 sections:
  1. "Why an agent should not rewrite the service first"
  2. "Build a behavior baseline"
  3. "Split agent tasks into safe and unsafe"
  4. "Worked example: a rejected test-weakening change"
  5. "Upgrade path from 2.7 through 3.x to 4.x"
  6. "References"
- Overlap guard: `spring-boot-2-7-end-of-oss-support` covers support dates and
  the upgrade path. `openrewrite-ai-spring-boot-upgrade` covers deterministic
  recipes. This article covers characterization tests and agent change control.
- Links: `/blog/spring-boot-2-7-end-of-oss-support`,
  `/blog/openrewrite-ai-spring-boot-upgrade`,
  `/blog/spring-boot-4-migration-checklist`, `/consulting`.
- Kill criterion: if the Spring Boot 2.7 lab cannot build reproducibly in CI or
  the characterization tests cannot detect a behavior change, keep it as draft.
- Effort: high. Priority: third.

## Backlog candidates

Add only after the eight planned pairs are published or if a planned article is
killed.

- **Java 21 to 25 on Spring Boot 4.2:** Maven Toolchains, runtime tests, and
  dependency or framework findings. Primary query: `java migration from 21 to 25`.
- **Reviewing AI-Generated Flyway Migrations in Spring Boot:** lock behavior,
  backfills, rollback limits, and Testcontainers evidence. Primary query:
  `flyway migration review`.
- **SBOM diff between Spring Boot releases:** what changed between two release
  SBOMs, why transitive changes matter, and how to attach the diff to evidence.
  Primary query: `cyclonedx sbom diff`.

## Publishing order and quality gates

1. Build the lab and record the CI evidence.
2. Verify primary sources and pin versions.
3. Draft the English article with the technical-writing workflow.
4. Run the SEO/AEO pass, cover Mermaid, tables, FAQs, internal links, and
   description limits.
5. Run the avoid-AI-writing pass.
6. Produce the German pair with matching structure, localized search terms, and
   `/de/...` links.
7. Add cover SVG and German variant.
8. Run `pnpm check`, production build, internal link check, and browser render
   check for Mermaid.
9. Update existing articles with links to the new piece where useful.
10. Publish only after the artifact link and CI evidence are live.

## Measurement

- Track each cluster through Google Search Console and Bing Webmaster Tools.
- Review queries after 4 to 8 weeks. Split branded, tool, version, and
  commercial queries.
- Check whether readers visit the lab repository, review template, or consulting
  page. Traffic alone is not success.
- Re-verify version-sensitive articles every quarter: Spring Boot, Spring AI,
  MCP security module, CycloneDX, and OSV-Scanner. Add an `updated` date only
  after a real review.

## Related research

- `doc-13` / `doc-14` (Software Engineering Search Demand and Pain Research)
- `doc-12` (Keyword and Query Research; `backlog doc view doc-12`)
- `doc-1` (Article Workflow; `backlog doc view doc-1`)
