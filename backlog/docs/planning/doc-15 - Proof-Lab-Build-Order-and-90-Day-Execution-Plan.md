---
id: doc-15
title: Proof Lab Build Order and 90-Day Execution Plan
type: specification
created_date: '2026-12-26 12:56'
updated_date: '2026-12-26 15:28'
tags:
  - planning
  - execution
  - labs
  - articles
  - operations
---
# Proof Lab Build Order and 90-Day Execution Plan

Date: 2026-12-26
Status: Active execution plan
Related: `doc-4` (Niche Article Roadmap 2027), `doc-5` (Architecture and Design Decisions), `doc-1` (Article Workflow), `doc-2` (SEO and AEO Visibility Runbook), `doc-11` (AEO Visibility Baseline), `doc-13` / `doc-14` (Demand Research)

Backlog epics:

- `TASK-27` — Flagship Spring Boot Upgrade + CVE Fix Demo
- `TASK-28` — CRA Reporting-Readiness Evidence Kit
- `TASK-29` — AI Pilot Guardrails and MCP Security Lab
- `TASK-30` — AI Code Review Gate Lab

## 0. Marketing-first correction (2026-12-26)

Owner wants marketing validation before a large lab. Proof build order stays, but starts only after the marketing gate.

### Marketing gate (before Phase 1)

Goal: validate demand for the free 30-minute build-file check with 60 German companies in three batches of 20.

Rules:
- Public sources only: GitHub API or public company repos, company sites, official job-board APIs or owner-supplied pages.
- Never send messages, log in, or contact anyone. No guessed emails, bought lists, private persons, home addresses, or personal profiles.
- Business data only, with source link and date seen; delete on request. Mark unverified fields "unverified".
- Show each batch of 20 before continuing.
- Drafts for owner review only: LinkedIn note (max 300 chars), follow-up, one-page free-check outline. German, Sie-form, verified signals only.
- Cite spring.io as-of date for support facts; omit if unverified. No price, no zero-vulnerability promise.

Batch 1 is in `doc-16`. Owner reviews batch 1 before batch 2.

Exit: 60 companies researched or a recorded reason for fewer; owner approves sheet and drafts and decides contact list, public route, and timing vs flagship baseline. The agent does not send. No large lab build before that decision; default is research batches only.

## 1. Decision

Stop adding surface area to the site. Validate demand through marketing outreach before building a large lab. After the marketing gate, build proof for the offers that are already live, in this order:

1. **Flagship Spring Boot Upgrade + CVE Fix Demo** — proof for the main paid offer.
2. **CRA Reporting-Readiness Evidence Kit** — deepen the existing public CRA proof.
3. **AI Pilot Guardrails and MCP Security Lab** — create the first public AI artifact.
4. **AI Code Review Gate Lab** — support the AI review content only after the flagship proof exists.

One lab is active at a time. Each article follows the lab evidence that proves it. Site operations and owner decisions run in parallel, but they do not displace the lab order.

Success for the plan means:

- Every offer has at least one public, CI-backed artifact.
- Each artifact is linked from an EN/DE article pair and from relevant existing articles.
- The site keeps its current design, offers, claims discipline, and bilingual parity.
- No new lab, page, form, tracking, dependency, or site configuration is added just to support this plan.

## 2. Verified current state

State checked on 2026-12-26:

| Area | State |
|---|---|
| Production site | Live on Cloudflare; latest deploy Worker version `d6eb88fb-250d-4ba1-982e-0207b5c45ba3` |
| Deploy smoke | `/`, `/de`, `/consulting`, `/de/consulting`, `/impressum`, `/de/impressum`, `/sitemap-0.xml`, `/llms.txt` return 200 |
| Live copy | Primary EN and DE CTAs are present; sitemap contains 74 URLs |
| Impressum | Live page still contains the allowed placeholders; not launch-complete |
| Git | `setup-backlog-md` pushed to `origin` at `daa3e25`; `main` remains at `d980bec` and is an ancestor of the branch |
| Backlog | 4 epics, 34 tasks, 3 article drafts, 10 accepted decisions, 14 documents before this plan |
| Site constraint | Local machine has no Java/Maven/Gradle toolchain; real Java evidence must come from GitHub Actions |
| Support source | Spring Boot support dates must come from `https://spring.io/projects/spring-boot#support` with source link and as-of date; checked 2026-12-26 |

Spring Boot support context from spring.io as of 2026-12-26:

- 4.2.x: support through 2027-12.
- 4.1.x: support through 2027-07.
- 4.0.x: support through 2026-12.
- 3.5.x: support ended 2026-06.
- 2.7.x: support ended 2023-06.

Consequence: 3.5.x can be an upgrade waypoint, not the supported end state. 4.0.x is at the end of OSS support now. Verify the exact target patch version from spring.io and Maven Central when TASK-4 starts.

## 3. Analysis: what changes and why

### What is already strong

- The live site has clear offers, approved CTA wording, bilingual parity, working contact delivery, analytics, structured data, agent discovery files, and SEO/AEO runbooks.
- The existing CRA demo is real public proof: `shahriarspace/cra-vulnerability-demo` already records an isolated vulnerable dependency, scanning, SBOM generation, and CI.
- The roadmap research (`doc-4`, `doc-12`, `doc-13`, `doc-14`) already identifies the reader, query, artifact, overlap guard, and kill criterion for eight article pairs.

### The main gap

The main offer is **Spring Boot Upgrade & CVE Fix**, but the strongest public proof is the CRA demo. Lab D has not been built. Without it, the highest-value offer depends on a claim rather than a worked engineering artifact.

The CRA offer has the second gap: the existing demo proves scanning and SBOM generation, not the reporting-readiness kit around it. The kit is low effort and directly reusable.

The AI offer is already shown as a small block on the site. The site correctly says AI work is exploration until artifacts exist. Lab B is the first real AI artifact. It must stay narrow: read-only first, human approval before writes, audit evidence, synthetic data, and a pluggable EU-hosted/OpenAI-compatible endpoint.

### Planning corrections made in Backlog

- The old P1/P2/P3 milestone names conflicted with the new build order. Milestones now represent execution order; the original editorial priorities remain in `doc-4`.
- `TASK-4` is now the High-priority flagship lab, not a deferred P3 item.
- `TASK-3` now includes the full CRA reporting-readiness evidence kit.
- `TASK-2` now includes read-only-first tools, approval gate, audit evidence, and the pluggable endpoint.
- `TASK-27`–`TASK-30` are the four epics. New article work is tracked as native subtasks where CLI 1.49.3 allows it. Existing tasks stay linked through epic descriptions and dependencies because this CLI version has no reparent option.
- No fifth lab is planned. Lab D may become `spring-boot-upgrade-cve-lab` only after a documented scope review shows the planned Lab D repository is too narrow.

### Non-negotiable constraints

- No invented clients, testimonials, certifications, statistics, prices, guarantees, or support dates.
- No price on the site; copy says the price is fixed and agreed after the check.
- Keep EN/DE parity and German Sie-form.
- CRA work is technical readiness only: not legal advice and not CRA compliance certification.
- AI work uses synthetic data only; human approval before write, send, or delete; no production identity claim.
- Real scan numbers only; no zero-vulnerability guarantee.
- Update existing CRA, 2.7, and 4.x articles with links to new evidence instead of creating near-duplicates.
- Do not edit Backlog markdown directly; use the `backlog` CLI.

## 4. Operating model

### Weekly cadence

- One active lab task at a time.
- Each work session ends with one of: a CI run URL, a committed artifact, a draft section, or a recorded blocker.
- A task moves to In Progress only when work starts; its plan is recorded in the task before implementation.
- Acceptance criteria are checked only after the linked CI run or build check proves them.
- Update `doc-11` after each publish and at the 48–72 hour recheck.
- Do not publish an article before its lab evidence is public and linked.

### Gate rule

A phase is complete only when all four are true:

1. The lab artifacts are in the repository with pinned versions.
2. GitHub Actions evidence is recorded as commit hash, workflow run URL, and run date.
3. The required EN/DE article pair is published or explicitly held as draft with a kill-criterion note.
4. Existing related articles are updated with links, or the overlap review is recorded.

## 5. Phase 0 — Close out the current deploy and unblock operations

Target: 2026-12-26 to 2026-12-29.

### Owner and operations actions

| Task | Action | Done when |
|---|---|---|
| `TASK-13` | Owner supplies real Impressum values and completes legal review | No placeholder remains on `/impressum` or `/de/impressum`; legal review recorded |
| `TASK-18` | Complete post-deploy SEO/AEO check for Worker version `d6eb88fb-250d-4ba1-982e-0207b5c45ba3` | `doc-11` has a dated `Indexing check: 2026-12-26` section with smoke result, sitemap count, IndexNow status, and Google/Bing checks |
| `TASK-19` | Run 48–72 hour index recheck on 2026-12-28 to 2026-12-29 | Dated result in `doc-11`; next check set if needed |
| `TASK-14` | Confirm `/contact` stays the CTA target or supply a booking link | Decision recorded; no code change until confirmed |
| `TASK-17` | Align remaining CTA labels and living docs | `PRODUCT.md` and `DESIGN.md` match the agreed CTA wording and offers |
| Branch sync | Review and merge `setup-backlog-md` into `main` | `main` matches the deployed source and Backlog setup; no force-push |
| `TASK-26` | Confirm AI offer placement before AI content grows | Owner decision recorded before Phase 3 publication |

Do not promote the site until `TASK-13` is complete.

### Flagship kickoff in the same window

- Read `TASK-4` and record its implementation plan in Backlog before implementation.
- Confirm repository choice and target Spring Boot/Java versions from primary sources.
- Create the baseline branch and workflow so the first GitHub Actions run starts early.

## 6. Phase 1 — Flagship Spring Boot Upgrade + CVE Fix Demo

Milestone: Build order 1 — Flagship Spring Boot Upgrade + CVE Fix Demo
Epic: `TASK-27`
Tasks: `TASK-4` (lab), `TASK-12` (article C2), `TASK-27.1` (upgrade case study), `TASK-27.2` (optional lead magnet, deferred)

Target window: weeks 1–3 (2026-12-28 to 2027-01-17). Treat this as a planning window, not a deadline that overrides evidence quality.

### Work breakdown

1. **Repository and scope review**
   - Reuse the planned Lab D repository unless a documented scope review shows it is too narrow.
   - Record the decision in `TASK-4` and, if it changes architecture, `doc-5`.
   - No fifth lab.

2. **Create the Spring Boot 2.7 baseline**
   - Small representative service: web endpoint, persistence boundary, configuration, and a thin test suite.
   - Pin Spring Boot 2.7.x, Java 17, Maven, and plugin versions in the build file and CI workflow.
   - Add characterization tests that describe current behavior before any migration.
   - Commit the baseline and get GitHub Actions green.

3. **Create the real vulnerability before-state**
   - Select one real known vulnerable dependency or transitive finding; do not fabricate a CVE or result.
   - Run OSV-Scanner and record the raw result. Generate a CycloneDX SBOM.
   - Store both before-state artifacts and record the commit hash, workflow run URL, and run date.

4. **Upgrade in controlled steps**
   - Migrate through a Boot 3.x waypoint where needed, then to a currently supported Boot 4.x target.
   - Move Java 17 to Java 21; handle `javax` to `jakarta`; apply OpenRewrite recipes where they fit.
   - Fix compile and runtime failures with tests that prove behavior.
   - Do not claim 3.5.x as the end state unless support status changes on spring.io.

5. **Fix the finding and capture after-state**
   - Remediate the selected finding within the agreed scope.
   - Re-run OSV-Scanner and regenerate the CycloneDX SBOM.
   - Write a remaining-risks note: what was fixed, what remains, and what the evidence does not prove. A zero-finding run is a point-in-time result, not a security guarantee.

6. **Build C2 agent-attempt branches**
   - Baseline plus characterization tests.
   - Agent-assisted attempt with one useful change and one test-weakening change.
   - Human-reviewed branch that rejects the test-weakening change and uses deterministic migration steps.
   - Run all relevant branches in GitHub Actions and record the evidence.

7. **Package review artifacts**
   - Pull request checklist.
   - Test output.
   - OSV-Scanner before/after.
   - CycloneDX SBOM before/after.
   - Remaining-risks note.
   - CI evidence links with commit hash, workflow run URL, and run date.

8. **Publish and link content**
   - `TASK-12`: publication-ready EN/DE C2 article after the lab passes its kill criterion.
   - `TASK-27.1`: EN/DE upgrade evidence case study with the actual PR, tests, scanner output, SBOM output, and remaining risks.
   - Update `/blog/spring-boot-2-7-end-of-oss-support`, `/blog/spring-boot-4-migration-checklist`, and `/blog/openrewrite-ai-spring-boot-upgrade` with links to the new evidence where relevant.
   - `TASK-27.2` lead magnet stays deferred until `TASK-27.1` is published, unless the owner explicitly pulls it forward.

### Gate 1 checklist

- [ ] `TASK-4` acceptance criteria are met and checked with CI evidence.
- [ ] Baseline, upgrade, agent-attempt, and human-reviewed branches have recorded CI runs.
- [ ] OSV-Scanner and CycloneDX before/after artifacts exist and are linked.
- [ ] Remaining-risks note exists; no zero-vulnerability claim is made.
- [ ] `TASK-12` and `TASK-27.1` are published EN/DE, or held as draft with a recorded kill-criterion reason.
- [ ] Existing 2.7 and 4.x articles link to the evidence or the overlap decision is recorded.
- [ ] Owner decides whether `TASK-27.2` goes forward, waits, or is dropped.

## 7. Phase 2 — CRA Reporting-Readiness Evidence Kit

Milestone: Build order 2 — CRA Reporting-Readiness Evidence Kit
Epic: `TASK-28`
Tasks: `TASK-3` (Lab C extension), `TASK-10` (article D1), `TASK-28.1` (24-hour reporting tabletop runbook article)

Target window: weeks 4–5 (2027-01-18 to 2027-01-31).

### Work breakdown

1. **Audit the existing demo**
   - Confirm `shahriarspace/cra-vulnerability-demo` builds and its existing CI passes before changing it.
   - Record current SBOM, OSV-Scanner output, and existing workflows.
   - Keep the existing repository and existing tools. Do not add a new lab or a new dependency for the kit.

2. **Add validated CycloneDX VEX**
   - Choose one recorded finding with real evidence for the decision.
   - Create one CycloneDX VEX JSON document with valid `analysis.state`, `analysis.justification`, `detail`, `firstIssued`, and `lastUpdated`.
   - Validate with the maintained CycloneDX CLI.
   - Trace the VEX entry to the SBOM component and OSV-Scanner report.
   - Document whether Dependency-Track can import the VEX file in a reproducible way, or state the gap plainly.

3. **Add disclosure and reporting artifacts**
   - `security.txt` with real contact paths only; do not invent contact details.
   - Disclosure policy.
   - Triage workflow.
   - 24-hour reporting runbook with roles, timeline, evidence handling, and escalation criteria.
   - Tabletop exercise scenario and blank report.
   - Short roadmap.
   - Keep the boundary explicit: technical readiness only, not legal advice, not CRA certification, and not a guarantee that every legal deadline is met.

4. **Add CI validation**
   - Validate VEX and kit artifacts in GitHub Actions with pinned existing maintained tools.
   - Record commit hash, workflow run URL, and run date.

5. **Publish and link content**
   - `TASK-10`: EN/DE D1 article on validated CycloneDX VEX.
   - `TASK-28.1`: EN/DE CRA 24-hour reporting tabletop article using the real runbook, scenario, and blank report.
   - Update existing CRA articles with links to the kit instead of creating near-duplicates: `/blog/cra-sbom-vulnerability-intake-spring-boot`, `/blog/cra-vulnerability-readiness-demo`, and `/blog/from-sbom-to-vulnerability-response`.

### Gate 2 checklist

- [ ] `TASK-3` acceptance criteria are met; existing demo CI still passes; kit CI passes.
- [ ] VEX validates and traces back to SBOM and OSV evidence; Dependency-Track behavior is documented or the gap is stated.
- [ ] Runbook, tabletop scenario, blank report, disclosure policy, and security.txt exist with no invented contact details.
- [ ] `TASK-10` and `TASK-28.1` are published EN/DE, or held with recorded kill-criterion notes.
- [ ] Existing CRA articles link to the kit; no near-duplicate article is created.
- [ ] All copy states technical readiness only, with no legal advice or certification claim.

## 8. Phase 3 — AI Pilot Guardrails and MCP Security Lab

Milestone: Build order 3 — AI Pilot Guardrails and MCP Security Lab
Epic: `TASK-29`
Tasks: `TASK-2` (Lab B), `TASK-7` (article B1), `TASK-29.1` (human-in-the-loop AI pilot article)

Target window: weeks 6–8 (2027-02-01 to 2027-02-21).

Entry condition: Phase 1 and Phase 2 gates pass; `TASK-2` dependencies `TASK-4` and `TASK-3` are complete; `TASK-26` AI offer placement decision is recorded before publishing AI content.

### Work breakdown

1. **Build the narrow lab**
   - Repository: `shahriarspace/spring-ai-mcp-security-lab`.
   - Spring Boot WebMVC MCP server; pin Spring AI 2.1.x and `org.springaicommunity:mcp-server-security` 0.2.x.
   - Local OAuth2 issuer that issues JWTs for tests only.
   - Read-only tool first.

2. **Prove access controls in CI**
   - No token returns 401.
   - Token without required scope returns 403.
   - Token with scope calls the allowed read-only tool.
   - Disallowed `Origin` is rejected.
   - Allowed tool call writes an audit record with subject and tool name.

3. **Prove the approval gate**
   - Write, send, and delete tools stay blocked until explicit human approval.
   - Test the blocked path before approval and the allowed path after recorded approval.
   - Use synthetic fixtures only; commit no private credentials.

4. **Prove pluggable endpoint configuration**
   - Add a configuration path for an EU-hosted or OpenAI-compatible endpoint using synthetic data.
   - Document the supported configuration and its limits; do not claim a production identity design.

5. **Document limits**
   - Community-maintained security module, WebMVC-only authentication at time of source review, JWT-only support, no SSE, tests-only issuer, no production identity design.
   - State these limits in the repository, `TASK-7`, and `TASK-29.1`.

6. **Publish and link content**
   - `TASK-7`: EN/DE B1 article on securing a Spring Boot MCP server with OAuth2 and tool-level authorization.
   - `TASK-29.1`: EN/DE human-in-the-loop AI pilot article: read-only first, approval, audit, pluggable endpoint.
   - Link `/blog/spring-ai-mcp-server-client-example` and `/blog/llm-integration-existing-spring-boot-application`; do not repeat starter setup or general integration architecture.
   - Run `TASK-23` validation before expanding into a broad AI content series or new AI pages.

### Gate 3 checklist

- [ ] `TASK-2` acceptance criteria are met with CI evidence.
- [ ] 401, 403, allowed read-only call, disallowed Origin, approval gate, and audit-record tests are recorded.
- [ ] Synthetic-only fixtures and no committed credentials verified.
- [ ] Pluggable EU-hosted/OpenAI-compatible endpoint configuration is tested or explicitly documented as the failing limit that keeps the article in draft.
- [ ] `TASK-7` and `TASK-29.1` are published EN/DE, or held with recorded kill-criterion notes.
- [ ] `TASK-26` and `TASK-23` decisions are recorded; no AI pages or campaigns were added without approval.

## 9. Phase 4 — AI Code Review Gate Lab

Milestone: Build order 4 — AI Code Review Gate Lab
Epic: `TASK-30`
Tasks: `TASK-1` (Lab A), `TASK-5` (C1), `TASK-6` (A1), `TASK-8` (A4), `TASK-9` (A2), `TASK-11` (A3)

Target window: weeks 9–12 (2027-02-22 to 2027-03-21).

Entry condition: Gate 1 is complete; `TASK-1` and `TASK-8` dependencies on `TASK-4` are satisfied; Phases 2 and 3 are complete or explicitly re-scoped by the owner.

### Work breakdown

1. **Build Lab A**
   - Repository: `shahriarspace/spring-boot-ai-review-lab`.
   - Maven multi-module Spring Boot service; pinned 4.0.x and 4.2.x tags; branches for agent pull requests and security defects.
   - GitHub Actions with supported JDK versions.

2. **C1 — Spring Boot 4.0 to 4.2 runtime traps**
   - Reproduce at least three release-note changes on a real upgrade path: forwarded headers, AMQP/RabbitMQ starter, multipart limits, and REST test/client behavior as verified from official release notes.
   - Because 4.0.x OSS support ends 2026-12, decide at Gate 1 whether C1 still merits a separate article or should be folded into the existing `spring-boot-4-migration-checklist` update. Record the decision; do not let stale timing force a weak article.

3. **A1 — AI code review gate**
   - Baseline plus flawed agent-style PR with one defect CI catches and one defect CI misses.
   - Add the review packet template.
   - Keep the focus on the review workflow, not migration steps.

4. **A2 — AI-generated Spring Security configuration**
   - Insecure and corrected branches using Spring Security 7 on Spring Boot 4.x.
   - MockMvc tests for unauthenticated, forbidden, allowed, CSRF, and method-level outcomes.

5. **A3 — AGENTS.md context contract**
   - Run the same evaluated task with and without an `AGENTS.md`.
   - Record diff size, commands, test results, and reviewer findings.
   - Label it as one worked observation, not a benchmark.

6. **A4 — AI coding tool data-flow review for German teams**
   - Data-flow map, vendor evidence request list, and one-page go / conditional-go / no-go decision record.
   - Use only controls documented in official vendor documentation at publication time; keep vendor-neutral if no verified pattern exists.
   - Legal boundary: technical evaluation, not legal advice; EU hosting alone does not prove compliance.

7. **Publish and link content**
   - Publish all six existing roadmap articles in EN/DE only where their kill criteria pass.
   - Link back to the flagship evidence where relevant.
   - Update existing articles instead of creating a near-duplicate when a lab finding fits an existing page better.

### Gate 4 checklist

- [ ] `TASK-1` acceptance criteria are met with CI evidence.
- [ ] Each article passes its kill criterion and has the required artifact.
- [ ] C1 publish-or-fold decision is recorded.
- [ ] EN/DE parity, internal links, covers, metadata, and `pnpm check` pass.
- [ ] Claims match observed CI evidence and stated limits.
- [ ] Quarterly re-verification (`TASK-21`) is scheduled or completed around 2027-03-26.

## 10. 90-day target timeline

Assumption: one operator working alongside full-time employment; adjust windows after the first CI cycle. Do not skip gates to protect a date. The marketing gate in section 0 runs before the build windows below.

| Window | Build track | Operations and owner track | Exit |
|---|---|---|---|
| 2026-12-26 to 2026-12-29 | Flagship kickoff; baseline CI | `TASK-13`, `TASK-18`, `TASK-19` scheduling, `TASK-14`, branch sync | Ops closeout recorded; baseline running |
| Week 1: 2026-12-28 to 2027-01-03 | Flagship baseline, before-state scan/SBOM | `TASK-17`; `TASK-19` recheck | Baseline green; before evidence recorded |
| Week 2: 2027-01-04 to 2027-01-10 | Upgrade branches, C2 agent attempt, after-state evidence | Prepare C2/case study outlines from evidence | Lab evidence pack draft |
| Week 3: 2027-01-11 to 2027-01-17 | Publish C2 and case study; link existing articles | Gate 1 review; `TASK-27.2` go/no-go; C1 timing check | Gate 1 passes |
| Week 4: 2027-01-18 to 2027-01-24 | CRA kit: audit, VEX, CI validation | 30-day AEO review (`TASK-20`, target 2027-01-24) | Kit artifacts in CI |
| Week 5: 2027-01-25 to 2027-01-31 | Publish D1 and CRA runbook article; link CRA articles | Gate 2 review; `TASK-22` keyword/Trends recheck | Gate 2 passes |
| Week 6: 2027-02-01 to 2027-02-07 | Lab B setup, auth tests, approval-gate tests | `TASK-26` decision; `TASK-23` hypothesis selection | Core CI tests green |
| Week 7: 2027-02-08 to 2027-02-14 | Lab B audit/endpoint evidence; draft B1 and AI pilot articles | Review limits and claims | Evidence pack ready |
| Week 8: 2027-02-15 to 2027-02-21 | Publish B1 and human-in-the-loop article | Gate 3 review; no AI pages without decision | Gate 3 passes |
| Week 9: 2027-02-22 to 2027-02-28 | Lab A setup and C1 evidence branch | Confirm C1 publish-or-fold decision | Lab A baseline |
| Week 10: 2027-03-01 to 2027-03-07 | A1 and A2 evidence | Draft A1/A2 from CI | Evidence ready |
| Week 11: 2027-03-08 to 2027-03-14 | A3 and A4 evidence | Draft A3/A4 from CI | Evidence ready |
| Week 12: 2027-03-15 to 2027-03-21 | Publish six roadmap articles where gates pass; link updates | Gate 4 review; schedule `TASK-21` | Gate 4 passes |

## 11. Backlog map

| Order | Milestone | Epic | Lab | Existing/articles | New article subtasks |
|---|---|---|---|---|---|
| 1 | Build order 1 — Flagship Spring Boot Upgrade + CVE Fix Demo | `TASK-27` | `TASK-4` (Lab D) | `TASK-12` (C2) | `TASK-27.1` case study, `TASK-27.2` optional lead magnet |
| 2 | Build order 2 — CRA Reporting-Readiness Evidence Kit | `TASK-28` | `TASK-3` (Lab C) | `TASK-10` (D1) | `TASK-28.1` 24-hour reporting tabletop |
| 3 | Build order 3 — AI Pilot Guardrails and MCP Security Lab | `TASK-29` | `TASK-2` (Lab B) | `TASK-7` (B1) | `TASK-29.1` human-in-the-loop AI pilot |
| 4 | Build order 4 — AI Code Review Gate Lab | `TASK-30` | `TASK-1` (Lab A) | `TASK-5` C1, `TASK-6` A1, `TASK-8` A4, `TASK-9` A2, `TASK-11` A3 | None |
| Parallel | Site operations (`m-3`) | — | — | `TASK-17`–`TASK-25` | — |
| Parallel | Owner decisions (`m-4`) | — | — | `TASK-13`–`TASK-16`, `TASK-26` | — |

Dependencies already recorded in Backlog:

- `TASK-2` depends on `TASK-4` and `TASK-3`.
- `TASK-1` and `TASK-8` depend on `TASK-4`.
- `TASK-12` depends on `TASK-4`; B1 depends on `TASK-2`; D1 depends on `TASK-3`.
- New article subtasks depend on their lab task.

## 12. Decision register

| ID | Decision | Needed by | Default if owner does not decide |
|---|---|---|---|
| D1 | Real Impressum data and legal review (`TASK-13`) | Immediately | No default; do not invent; do not promote |
| D2 | Merge `setup-backlog-md` into `main` | Immediately after review | Keep branch review open; production remains deployed |
| D3 | Flagship repository: extend Lab D or create separate lab | Phase 1 start | Reuse Lab D unless scope review documents an exception |
| D4 | Flagship target Spring Boot/Java versions | Phase 1 start | Verify spring.io; target latest supported 4.x, with 3.x waypoint if required |
| D5 | Real vulnerable dependency/finding for flagship | Phase 1 build | Choose from observed OSV result; never invent |
| D6 | Booking link or `/contact` target (`TASK-14`) | Before CTA change | Keep `/contact` |
| D7 | Lead magnet go/no-go (`TASK-27.2`) | After Gate 1 | Defer until case study is live |
| D8 | AI offer placement (`TASK-26`) and hypothesis (`TASK-23`) | Before Phase 3 publication / before AI series | Keep current shared offers block; no new AI page |
| D9 | C1 separate article or fold into 4.x checklist | Gate 1, confirmed at Phase 4 | Fold if timing or evidence is weak |
| D10 | Courses live status (`TASK-15`) | Before promoting Courses | Keep secondary as-is |
| D11 | Real proof visuals or text-led design (`TASK-16`) | After Gate 1 | Keep text-led design |

## 13. Risk register

| Risk | Early signal | Mitigation | Trigger |
|---|---|---|---|
| Impressum placeholders live | Live page placeholders | Owner action and legal review; hold promotion | Immediate |
| Java evidence blocked by local toolchain | No local `java`/`mvn` | All compile/test evidence in GitHub Actions with pinned versions; commit and push small slices | Before any lab claim |
| Spring Boot version/support drift | spring.io row changes | Re-verify at each lab start and quarterly (`TASK-21`) | Any version claim |
| Flagship upgrade too broad | Branch count grows, no green CI | One baseline, one upgrade path, one real finding; hold lead magnet | If CI is red on baseline |
| CVE finding cannot be reproduced | OSV result differs from expectation | Use observed result; document remaining risks; never force zero findings | Before writing case study |
| CRA legal overclaim | Copy says "compliant", "certified", or gives legal advice | Technical-readiness wording only; cite official sources; kill weak claims | Every draft review |
| AI community module changes or fails tests | Pinned versions fail CI | Keep article as draft; record limits; no production identity claim | Gate 3 |
| Content duplication and scope creep | New article repeats existing post | Overlap guard; update existing CRA/2.7/4.x articles instead | Before every draft |
| Capacity collision with full-time work | Missed target window | Strict one-lab order; defer optional lead magnet, visuals, motion, micro-fixes | Weekly review |
| Indexing mistaken for discovery | Sitemap or IndexNow success | Record discovery separately from indexing; wait for 48–72 hour recheck | `TASK-18`/`TASK-19` |
| Branch/main drift | `main` behind deployed source | Merge after review; keep production deploy traceable to a commit | Phase 0 |
| Private data or credentials in labs | Secret scanner or review finding | Synthetic data only; no private credentials; review before publish | Every commit |

## 14. Measurement and review

- Use existing tools: Google Search Console, Bing Webmaster Tools, Cloudflare Web Analytics, Cloudflare AI Crawl Control, Analytics Engine (`doc-3`), and the fixed 20-prompt baseline in `doc-11`.
- Review article clusters 4–8 weeks after publication; split branded, tool, version, and commercial queries.
- Track lab repository visits, links to artifacts, contact outcomes, and replies to the build-file check. Do not invent traffic or conversion targets.
- Weekly Backlog review: one active lab, blockers, CI links, next action.
- 30-day AEO review: target 2027-01-24 (`TASK-20`).
- Quarterly re-verification: target 2027-03-26 (`TASK-21`).
- Keyword/Trends recheck: January/February 2027 (`TASK-22`).

## 15. First actions in order

1. Owner supplies real Impressum data and completes legal review (`TASK-13`).
2. Complete post-deploy SEO/AEO check against Worker version `d6eb88fb-250d-4ba1-982e-0207b5c45ba3` in `doc-11` (`TASK-18`); schedule `TASK-19`.
3. Review `doc-16` batch 1 sheet and `doc-17` drafts; approve, correct, or reject before batch 2.
4. Research batches 2 and 3 of 20 each; show each batch first.
5. Owner decides contact list, public business route, and timing vs flagship baseline. The agent does not send.
6. Merge `setup-backlog-md` into `main` after review.
7. After the marketing decision: open `TASK-4`, record the plan, decide Lab D vs exception repo from a documented scope review.
8. Pin versions from primary sources; push the Spring Boot 2.7 baseline with characterization tests; get GitHub Actions green.
9. Add one real vulnerable dependency; capture OSV-Scanner and CycloneDX before-state evidence.
10. Upgrade to Boot 4.x on Java 21; fix the finding; capture OSV-Scanner, CycloneDX, tests, remaining risks.
11. Build C2 agent-attempt and human-reviewed branches; record CI evidence and link `TASK-12` and `TASK-27.1`.
12. Publish C2 and the case study EN/DE; link existing 2.7, 4.x, OpenRewrite articles; decide `TASK-27.2` at Gate 1.
13. Start `TASK-3` only after Gate 1; keep lead magnet, visuals, and AI pages deferred unless approved.



