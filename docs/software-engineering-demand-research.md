# Software Engineering Search Demand and Pain Research

Date: 2026-12-25
Scope: broader software engineering demand signals, survey-backed pain points, and content/offer fit for Shahriar Robbani. This extends `docs/keyword-research.md`, which covers the Spring Boot upgrade, CRA/SBOM, and AI integration niche in more depth.

## Method and sources

Signals used:

- **Google Suggest** via the public Google autocomplete endpoint, EN-US and DE-DE.
  73 seed queries, all returning suggestions. Raw data:
  `docs/software-engineering-search-suggest.json`.
- **Google Trends Explore**, past 12 months, weekly resolution, US and Germany.
  Each comparison includes the anchor term `code review` so rows for the same
  region can be compared. Raw values:
  `docs/software-engineering-search-trends.json`.
- **Stack Overflow Developer Survey 2026** data pages.
- **JetBrains State of Developer Ecosystem 2026** report and Kairos essay.
- **DORA State of AI-assisted Software Development 2025** and DORA's 2026
  follow-up on AI tensions.
- **GitHub Octoverse 2026**.
- **Sonar State of Code Developer Survey 2026**.
- **GitLab and Harris Poll Germany DevSecOps study 2026** (n = 251).
- **CloudBees State of Code Abundance 2026, Europe Edition** (n = 450 IT and
  software delivery managers; 150 each in Germany, France, and the UK).

Limits:

- Google autocomplete shows what people type, not search volume. A completion
  can exist for a low-volume query.
- Google Trends values are relative indices normalized inside each five-term
  comparison. They are not monthly search volumes.
- Ambiguous terms pollute some signals. `code review` includes learning and job
  queries. `cloud kosten` includes consumer cloud storage queries. `rag` and
  `spring ai` are heavily polluted outside technology contexts.
- Most industry surveys are self-selected or vendor-sponsored. Treat them as
  directional evidence, not precise measurements of the whole profession.
- This research is a demand and pain map, not a full keyword export. Validate
  final targets with Google Search Console, Bing Webmaster Tools, or a paid
  keyword tool before heavy investment.

## Executive findings

1. **The largest 2026 pain is not writing code. It is verifying, reviewing, and
   owning AI-assisted work.**
   Stack Overflow 2026 reports plausible-but-wrong code as the top AI disruption
   (69.3%), followed by hard-to-review generated code (54.2%) and missing context
   (49.3%). Sonar 2026 reports that 96% of developers do not fully trust AI code,
   but only 48% always verify it. DORA 2025 finds that AI adoption is associated
   with higher delivery throughput and higher delivery instability.
2. **Context and documentation fragmentation is a close second.**
   Stack Overflow 2026 finds that 75% of developers spend five or more hours per
   week looking for information. The main barriers are incomplete information
   (63.2%), knowledge trapped in people's heads (60.9%), outdated information
   (56.5%), and information spread across tools (53.4%).
3. **Search demand is concentrated in broad developer topics and AI tooling, not
   in abstract pain terms.**
   In Google Trends, with `code review` as the anchor, `code review` and `devops`
   dominate most practice terms. `technical debt` (0.7 US), `legacy modernization`
   (0.1 US), and `software modernisierung` (0 DE) have very low search interest
   despite high survey pain.
4. **`code review` and AI review queries are the best bridge between pain and
   search demand.**
   Autocomplete includes `ai code review tools`, `ai code review best practices`,
   `ai code review bottleneck`, `code review agent`, `code review prompt`,
   `code review skill claude`, `code review claude code`, and
   `code review in the age of ai`. German has `ki für code review` and
   `beste ki für code review`.
5. **MCP is a real developer search cluster, far larger than `spring ai mcp` or
   `llm integration` alone.**
   Google Trends anchor values: `mcp server` is 8.4 in the US and 9.9 in Germany,
   compared with `llm integration` at 0.8 and 0.6. `spring ai mcp` is a much
   smaller niche. The search opportunity is MCP server security, permissions,
   deployment, and practical examples.
6. **Legacy modernization and technical debt are buyer pains with weak generic
   search terms.**
   Sonar 2026 ranks managing technical debt as the top source of toil (41%),
   ahead of debugging legacy or poorly documented code (32%) and finding
   information about existing systems (23%). Searches are more commercial and
   concrete: `legacy modernization services`, `legacy modernization with ai`,
   `legacy modernization agents`, and `legacy systeme modernisieren`.
7. **Germany adds a sovereignty and compliance dimension.**
   CloudBees reports that 64% of German IT managers say data sovereignty
   concerns limited their choice of AI coding tools, versus 41% in the UK. GitLab
   and Harris Poll report that German DevSecOps teams lose seven working hours per
   week to silos, outdated documentation, poor knowledge exchange, and fragmented
   processes or tools.
8. **The practical content rule: target the intersection of high pain and
   existing search language.**
   Do not write "what is technical debt" because surveys show pain. Write about
   concrete workflows buyers already search for: reviewing AI-generated Spring
   Boot changes, securing an MCP server, modernizing a legacy Java service,
   governing AI coding tools, or upgrading to the next Spring Boot and Java line.

## What people search

### Search clusters from Google autocomplete

| Cluster | Representative EN queries | Representative DE queries | Intent | Fit |
|---|---|---|---|---|
| Careers, learning, head terms | `software engineering jobs`, `software engineering salary`, `software engineering course`, `software testing jobs`, `devops engineer salary` | `softwareentwicklung jobs`, `software engineering studium`, `softwareentwicklung gehalt`, `devops engineer gehalt` | Learning and career | High traffic, poor consulting fit |
| AI coding tools and agents | `ai coding agents`, `ai coding agent benchmarks`, `ai coding agents comparison`, `ai coding agent leaderboard`, `ai coding harness`, `ai coding agent skills` | `ki coding agent`, `bester ki coding agent`, `lokaler ki coding agent`, `ki agentic coding`, `ki programmierung lernen` | Tool selection and learning | High interest, crowded and fast-moving |
| Code review and AI review | `code review`, `ai code review tools`, `ai code review best practices`, `ai code review bottleneck`, `code review agent`, `code review prompt`, `code review skill claude`, `code review claude code`, `code review in the age of ai` | `code review`, `ki für code review`, `beste ki für code review`, `code review skill claude`, `code review claude`, `code review prompt` | Workflow and quality | Strong fit with review, architecture, and AI governance offers |
| MCP and LLM integration | `mcp server`, `llm integration patterns`, `llm integration with spring boot`, `llm integration architecture`, `llm integration services` | `mcp server`, `llm integration`, `llm integration with spring boot`, `llm integration architektur` | Implementation and architecture | Good fit with AI integration assessment |
| Legacy modernization and technical debt | `legacy modernization services`, `legacy modernization with ai`, `legacy modernization agents`, `legacy modernization company`, `technical debt reduction`, `technical debt ai`, `technical debt management` | `software modernisierung`, `legacy systeme modernisieren`, `legacy systeme ablösen`, `technische schulden messen` | Problem and commercial research | Good fit, but generic terms are low volume |
| Security, supply chain, CRA | `supply chain security problems`, `sbom formats`, `sbom tools`, `sbom security`, `cyber resilience act requirements`, `cyber resilience act reporting obligations`, `cyber resilience act timeline`, `vulnerability management lifecycle` | `lieferkettensicherheit nis2`, `sbom formate`, `sbom cyclonedx`, `cyber resilience act anforderungen`, `cyber resilience act reporting`, `schwachstellenmanagement cra`, `schwachstellenmanagement prozess` | Compliance and implementation | Strong fit with CRA/SBOM and vulnerability assessment |
| Architecture and platform | `software architecture patterns`, `software architecture document`, `software architecture the hard parts`, `microservices vs monolith`, `microservices in spring boot`, `platform engineering vs devops`, `developer productivity metrics` | `microservices vs monolith`, `microservices in spring boot`, `platform engineering`, `software architektur`, `developer experience` | Design and improvement | Moderate fit with architecture review |
| Cloud cost | `cloud cost optimization tools`, `cloud cost optimization strategies`, `cloud cost optimization consultant`, `finops framework` | `cloud kosten`, `finops`, `cloud kosten vergleich` | Cost reduction | Commercial intent, outside current core offer |

### Google Trends anchor comparisons

Past 12 months, mean of weekly Google Trends indices. `code review` is included
in every row as an anchor, so values within the same region are roughly
comparable. Values are not search volumes.

United States:

| Term | Mean index |
|---|---:|
| `code review` (anchor) | 35.5 |
| `devops` | 11.8 |
| `ai coding` | 11.3 |
| `software security` | 9.6 |
| `mcp server` | 8.4 |
| `software testing` | 6.4 |
| `ai code review` | 5.3 |
| `platform engineering` | 3.2 |
| `software architecture` | 2.5 |
| `vulnerability management` | 1.7 |
| `llm integration` | 0.8 |
| `technical debt` | 0.7 |
| `sbom` | 0.6 |
| `developer productivity` | 0.5 |
| `cloud cost optimization` | 0.2 |
| `legacy modernization` | 0.1 |
| `cyber resilience act` | 0 |

Germany:

| Term | Mean index |
|---|---:|
| `code review` (anchor) | 29.4 |
| `kubernetes` | 14.8 |
| `devops` | 10.5 |
| `mcp server` | 9.9 |
| `cloud kosten` | 3.2 |
| `software testing` | 3.2 |
| `sbom` | 1.6 |
| `cyber resilience act` | 1.4 |
| `llm integration` | 0.6 |
| `software sicherheit` | 0.4 |
| `ki programmierung` | 0.1 |
| `software modernisierung` | 0 |
| `technische schulden` | 0 |
| `ki coding agent` | 0 |
| `ki code review` | 0 |
| `spring ai mcp` | 0 |

Reading:

- `code review` is a large search term. Part of that demand is learning, job
  preparation, and tool queries, not only team workflow pain. It still shows that
  review is a familiar search concept.
- `devops`, `kubernetes`, and `software testing` are broader than most niche
  consulting terms. Content on these topics needs a narrow, differentiated angle
  to avoid competing with tutorials and job content.
- `mcp server` is much larger than `llm integration` or `spring ai mcp`.
  Developer attention has moved toward concrete agent and tool integration.
- `technical debt`, `legacy modernization`, and `software modernisierung` are
  low-volume search terms in Google Trends. The pain is real, but people search
  for concrete technologies, services, or migration paths instead.
- German `ki programmierung` and `ki coding agent` are low relative to
  `code review` and `devops`, while `mcp server` is stronger. German AI coding
  content should use concrete workflow terms, not only "KI Programmierung".

## Biggest pains

### 1. Verification and review burden from AI-generated code

This is the clearest 2026 pain across developer and leadership surveys.

Evidence:

- Stack Overflow 2026 (n = 13,648): AI mistakes that cost the most time were
  plausible but wrong code (69.3%), hard-to-review generated code (54.2%),
  missing context (49.3%), and hallucinated package or config (45.1%). Security
  and privacy issues were cited by 23.5%.
- Stack Overflow 2026: 48% trust AI only when they can easily verify the output.
  Only 6.6% trust it for important work decisions.
- Sonar 2026 (n = 1,149): 96% do not fully trust AI-generated code, yet only 48%
  always check it before committing. 38% say reviewing AI-generated code takes
  more effort than reviewing human-written code.
- Sonar 2026: 88% report at least one negative impact of AI on technical debt.
  53% cite code that looked correct but was unreliable; 40% cite unnecessary or
  duplicative code. 35% use AI coding tools through personal accounts.
- JetBrains 2026: half of developers who use AI regularly spend more than a
  quarter of coding time reviewing AI output. Only 43% would delegate code
  review, while 80% would delegate boilerplate. 46% say their sense of code
  ownership decreased over the past year.
- GitHub Octoverse 2026: by September 2026, more than 40% of pull requests
  started with an agent's first draft, up from 17% in March. Review is becoming
  the main human interface to AI-generated change.
- DORA 2025: 90% use AI at work and more than 80% report productivity gains, but
  30% report little or no trust in AI code. Higher AI adoption is associated with
  both higher throughput and higher delivery instability.
- DORA's 2026 qualitative follow-up describes a "verification tax": time saved in
  creation is often reallocated to auditing and verification. Reviewers absorb
  larger changelists and more cognitive load.
- CloudBees 2026: 34% of European IT managers say reviewing AI code costs at
  least as much time as AI saves in writing it. Only 38% budget for review time
  and 31% for correction effort.
- GitLab AI Accountability Report 2026 (n = 1,528): 85% agree AI has shifted the
  bottleneck from writing code to reviewing and validating it. 43% cannot
  reliably distinguish AI-generated code from human-written code in their own
  codebase.
- Stack Overflow 2026 organization data: AI use is mostly optional and
  individual-led for 29.7% of respondents; only 24% report approved tools and
  guidance.

Why it matters for the site:

- It matches the site's existing strength in production readiness, architecture
  review, and Java/Spring Boot.
- It creates a natural assessment offer: review AI-assisted delivery, not just
  AI integration.
- The search cluster is strong: `code review`, `ai code review`, `ai code review
  bottleneck`, `code review agent`, and `ki für code review`.

### 2. Context, documentation, and knowledge fragmentation

Developers spend a large part of the week finding information, and AI makes the
cost more visible because agents need the same context.

Evidence:

- Stack Overflow 2026 (n = 12,006): 75% spend five or more hours per week looking
  for information; 11% spend 20 or more hours.
- Stack Overflow 2026 (n = 12,374): information is incomplete (63.2%), context
  lives in people's heads (60.9%), information is outdated (56.5%), information
  is spread across too many tools (53.4%), and 30.8% do not know where to look.
- Stack Overflow 2026: 85.2% name project goals or requirements as important
  context; 73.3% name code, repositories, or technical documentation.
- GitLab and Harris Poll Germany 2026 (n = 251): only 16% of working time goes to
  writing new code. Meetings and admin take 18%, security work 13%, improving
  existing code 12%, testing and QA 12%, and understanding and maintaining code
  10%. Respondents estimate seven working hours lost per week to silos, outdated
  documentation, missing knowledge exchange, unclear processes, and tool
  fragmentation.
- JetBrains 2026: context and review friction are central themes as agents take
  on more tasks. Only 23% do not plan to try new AI tools in the next year, so
  tool sprawl and context switching remain live problems.

Why it matters for the site:

- Context is the root cause behind both bad AI output and slow onboarding.
- Practical content on repository context, architecture notes, and agent
  instructions fits architecture review and legacy modernization work.
- Avoid generic "documentation is important" content. Show a concrete artifact,
  such as an `AGENTS.md` file, a decision record, or a context map for a Spring
  Boot service.

### 3. Legacy code, technical debt, and upgrade dead-ends

Survey evidence shows technical debt is a top source of toil. Search data shows
people do not search for the abstract pain as often as they search for concrete
migration paths.

Evidence:

- Sonar 2026: managing technical debt is the top toil task (41%), followed by
  debugging legacy or poorly documented code (32%), finding information or
  understanding existing systems (23%), correcting AI-generated code (21%), and
  managing broken or outdated dependencies (17%).
- Sonar 2026: 47% say AI has a positive impact on technical debt, 47% on
  end-user experience, and 34% on vulnerability rates. The perceived benefit is
  much lower than for developer productivity (89%) or time-to-market (70%).
- Spring ecosystem timing: Spring Boot 2.7 OSS support ended on 2023-06-30,
  Spring Boot 3.5 OSS support ended on 2026-06-30, and Spring Boot 4.0 OSS
  support ends on 2026-12-31, according to `api.spring.io` as of 2026-12-25.
- Google autocomplete still shows upgrade intent: `spring boot migration from 3.5
  to 4`, `spring boot migration guide 4`, `spring boot migration 4.0 to 4.1`,
  `java migration from 17 to 21`, `java migration from 17 to 25`,
  `java migration from 21 to 25`, and `java migration recipes`.

Why it matters for the site:

- The six existing Spring Boot/CRA/AI articles already cover the core upgrade
  demand. The next gap is incremental and AI-assisted modernization.
- Generic `legacy modernization` terms are weak for organic search. Commercial
  terms such as `legacy modernization services` and `legacy modernization with
  ai` are more useful, but need a service page or a concrete case-style article
  with honest scope.
- Technical debt content should lead with a specific workflow: assessment,
  dependency inventory, upgrade sequence, test gap, or decision record.

### 4. Security, privacy, sovereignty, and compliance load

Security is both an AI adoption barrier and a delivery burden. Germany feels the
sovereignty and regulatory side more strongly than the UK or US samples in the
available data.

Evidence:

- Stack Overflow 2026: security and privacy issues are the AI mistake type cited
  by 23.5% of respondents as costing time. 13% intentionally avoid AI because of
  privacy or security concerns.
- JetBrains 2026: data privacy and security is the biggest concern for companies
  that are reluctant to try autonomous coding agents. Among organizations with
  more than 1,000 employees, the share citing it rises to 57%.
- GitLab and Harris Poll Germany 2026: the biggest concerns about AI and agentic
  systems are security risks (40%), quality controls and legal compliance (38%),
  and data protection and data security (33%). 76% still handle compliance
  manually. Teams spend an average of 11 hours per month on compliance and 10
  hours on fixing security issues after release, across eight audits per year.
- CloudBees 2026: 64% of German IT managers say sovereignty concerns limited
  their AI coding tool choices, versus 41% in the UK. 56% name data exfiltration
  as a central governance topic; 49% name regulatory compliance.
- GitLab AI Accountability Report 2026 (n = 1,528): 80% believe their company
  introduced AI tools faster than guidelines for control were developed. 73% are
  concerned about long-term maintainability of AI-generated code. 82% see a risk
  of new technical debt that their company is not prepared for. 92% report some
  form of governance challenge with AI-generated code. 34% of organizations that
  experienced an incident in the past year could not determine within 24 hours
  whether AI-generated code contributed.

Why it matters for the site:

- This is the strongest German differentiation: combine AI coding review and
  governance with data sovereignty and CRA/SBOM evidence.
- It maps to existing CRA readiness, SBOM, vulnerability management, and AI
  integration assessment offers.
- Avoid legal advice or absolute compliance claims. Keep the angle technical:
  what to log, review, restrict, retain, and evidence.

### 5. AI ROI and governance measurement gap

Leadership sees tool spend and anecdotal speedups. Teams see review time,
correction effort, and incidents. The measurement gap is becoming a budget
problem.

Evidence:

- JetBrains 2026: 51% of tech managers say their organizations track token usage,
  but only 30% find it insightful. 39% find net time gain insightful, but only
  28% track it. 38% do not track AI impact.
- CloudBees 2026: 69% expect proving AI ROI to become a board-level requirement
  by the end of 2027. Only 43% are confident they can prove ROI within a month.
  51% do not account for failed builds, production incidents, incident response,
  or rollbacks when calculating AI coding costs.
- CloudBees 2026: 34% say review, testing, or correction costs at least the time
  saved in code writing. 52% say correcting bad code has become more expensive
  since AI tools were introduced.
- DORA 2025 recommends measuring system outcomes, not output volume. Its data
  links AI adoption to higher throughput and higher instability.

Why it matters for the site:

- Search demand around `ai roi` is low and noisy, but buyer pain is high. This is
  better for a consulting offer or a leader-oriented assessment page than for
  high-volume article traffic.
- A useful lead magnet would be a small measurement framework: review turnaround,
  escaped defects, change failure rate, rework, and incident cost. Do not invent
  benchmark numbers.

### 6. Delivery friction, unclear priorities, and burnout

This is a broad organizational pain. It explains why tool adoption alone does not
fix delivery.

Evidence:

- Stack Overflow 2026: the top factors making work harder are unclear priorities
  or requirements (16.6%), inefficient processes or coordination (14.6%), and not
  enough time, staffing, or resources (14.1%).
- Stack Overflow 2026: only 22.2% are happy at work, while 32.6% are unhappy and
  45.1% are complacent. Among complacent respondents, 21.1% cite burnout or tech
  fatigue.
- Stack Overflow 2026: 69% say AI was not involved in the top two difficulty
  factors. AI is not the root cause of all delivery friction.
- JetBrains 2026: only 18% of developers say job market conditions in their area
  are favorable. 59% intentionally avoid AI for some reason; 17.1% cite concern
  about losing skills or training a replacement.

Why it matters for the site:

- This pain is real but too broad for a single consulting offer.
- It supports an architecture or delivery assessment that clarifies priorities,
  interfaces, and decision ownership. It should not become generic productivity
  advice.
- Career anxiety creates search traffic around jobs, salaries, and learning.
  That traffic does not convert into engineering consulting.

### 7. Cloud cost and platform complexity

Cloud cost pressure is visible in search and German survey data, but it is not
yet a core offer for the site.

Evidence:

- Google autocomplete shows commercial intent: `cloud cost optimization tools`,
  `cloud cost optimization strategies`, `cloud cost optimization services`,
  `cloud cost optimization consultant`, and `finops framework`.
- Bitkom Cloud Report 2026 reports that 64% of German cloud-using companies saw
  operating costs rise in 2025, and 54% expected further increases in 2026.
- Google Trends anchor values for `cloud cost optimization` are low in the US
  (0.2), and `cloud kosten` is noisy in Germany (3.2, includes consumer cloud
  storage queries).

Why it matters for the site:

- FinOps content has clear commercial intent, but it is outside the current
  Spring Boot, supply chain security, and AI engineering positioning.
- Only pursue it if cloud cost optimization becomes a real offer or a strong
  sub-theme inside architecture reviews.

## German market specifics

Germany is not just a translated version of the US demand map.

- **Search language differs.** German developers search for `code review`,
  `mcp server`, `kubernetes`, `devops`, `sbom`, and `cyber resilience act`.
  German translations of broad concepts often have lower or more ambiguous
  volume. `software modernisierung` and `technische schulden` are tiny in Google
  Trends. `softwareentwicklung mit ki` and `ki programmierung` exist, but are
  also small relative to mainstream developer terms.
- **Compliance and sovereignty are stronger buying triggers.** GitLab and Harris
  Poll show manual compliance work, security remediation after release, and
  audit load. CloudBees shows that sovereignty concerns constrain AI tool choice
  more in Germany than in the UK.
- **CRA and SBOM have a real German cluster.** `cyber resilience act deutsch`,
  `cyber resilience act anforderungen`, `cyber resilience act reporting
  obligations`, `sbom formate`, `sbom cyclonedx`, and `schwachstellenmanagement
  cra` appear in autocomplete. Relative volume is smaller than mainstream dev
  terms, but intent is specific and regulatory.
- **AI coding content needs worker-level language.** German autocomplete mixes
  English terms (`ki coding agent`, `code review skill claude`) with German
  (`ki für code review`, `bester ki coding agent`, `lokaler ki coding agent`).
  Use both where natural. Keep product and protocol names unchanged.
- **Local and sovereign options matter.** `lokaler ki coding agent` appears in
  autocomplete, and CloudBees data shows 64% of German IT managers were
  constrained by sovereignty concerns. Content about local models, EU hosting,
  data boundaries, and tool approval is relevant. Do not imply that EU hosting
  alone guarantees legal compliance.

## Search demand versus pain

The main strategic mistake would be to pick topics from survey pain alone, or
from keyword volume alone.

| Theme | Pain strength | Search demand | Commercial fit | Verdict |
|---|---|---|---|---|
| AI verification and code review | Very high | High for `code review`; medium for AI review terms | Strong | Top priority |
| Context and documentation | High | Medium; fragmented across terms | Moderate | Strong supporting content |
| Legacy modernization and technical debt | High | Low generic demand; better commercial terms | Strong | Lead with concrete migration or assessment |
| AI security, sovereignty, governance | High | Medium; strong in German B2B context | Strong | Priority for German content and assessments |
| AI ROI measurement | High for leaders | Low direct search | Strong | Assessment or lead magnet, not traffic article |
| CRA, SBOM, vulnerability management | High in EU | Medium in Germany; low in US | Strong | Continue existing cluster |
| MCP and LLM integration | High developer interest | `mcp server` medium; `llm integration` low | Strong | Continue with security and production angles |
| Spring Boot migration | High timing pressure | Medium for specific versions | Strong | Continue with incremental versions |
| Cloud cost and FinOps | Medium | Low to medium | Outside core | Only if offer changes |
| Careers and job market | High for individuals | Very high | None | Do not target as primary |

## Recommended next content and offer moves

### 1. AI code review gate for Java and Spring Boot teams

- Working angle: how to review AI-generated Spring Boot changes without slowing
  delivery or weakening tests.
- Target language: `ai code review`, `ai code review best practices`,
  `ai code review bottleneck`, `code review agent`, `spring boot code review`,
  `ki für code review`.
- Must include: review checklist, small batches, author-side automation, test
  evidence, security checks, and a clear human approval boundary.
- Offer fit: architecture review, AI integration assessment, or a new
  AI-assisted delivery readiness review.
- Why: highest pain and strongest search overlap.

### 2. AI coding governance and data sovereignty for German teams

- Working angle: what a German engineering team should decide before approving
  AI coding tools: data boundaries, tool allowlist, logging, review, IP, and ROI
  metrics.
- Target language: `ki coding agent`, `lokaler ki coding agent`,
  `ai coding governance`, `copilot datenschutz`, `ki governance Unternehmen`,
  `ai code review`.
- Must include: clear technical boundaries, a lightweight decision template, and
  no legal guarantee. Distinguish EU hosting from legal compliance.
- Offer fit: AI integration assessment, architecture review.
- Why: German-specific buying trigger and less saturated than generic AI coding
  tool lists.

### 3. MCP server security and production checklist

- Working angle: how to expose one application capability through MCP without
  giving an agent broad access.
- Target language: `mcp server security`, `mcp server example`,
  `spring ai mcp security`, `mcp tool permissions`, `mcp server github`.
- Must include: read-only first, tool allowlist, input validation, authentication,
  audit logs, human approval for state changes, and threat boundaries.
- Offer fit: AI integration assessment.
- Why: `mcp server` is the strongest AI infrastructure search term in the
  dataset, and the existing MCP article can link into a deeper security piece.

### 4. Repository context for coding agents

- Working angle: how to give coding agents the context they need in a Java or
  Spring Boot repository, using maintained project conventions such as
  `AGENTS.md`, architecture notes, build commands, and test expectations.
- Target language: `ai coding agent skills`, `ai coding harness`,
  `code review skill`, `agents.md`, `ai coding context`.
- Must include: a concrete repository layout, what to include, what to exclude,
  maintenance rules, and a small example. Do not invent a new context framework.
- Offer fit: architecture review, legacy modernization.
- Why: links the second-largest pain (context) with a growing search cluster.

### 5. AI-assisted legacy modernization without uncontrolled rewrites

- Working angle: where agents help on a legacy Java or Spring application and
  where they create risk. Use dependency inventory, characterization tests,
  small refactors, and review gates.
- Target language: `legacy modernization with ai`, `legacy modernization agents`,
  `legacy modernization services`, `software modernisierung`, `technical debt ai`.
- Must include: scope boundaries, baseline tests, evidence, rollback, and an
  honest list of tasks that still need human judgment.
- Offer fit: architecture review, Spring Boot upgrade, technical assessment.
- Why: high pain and commercial intent, but generic content is weak. It needs a
  concrete method and public example.

### 6. Spring Boot 4.0 to 4.1 and 4.2 plus Java 21 to 25

- Working angle: what changes after the initial 3.5 to 4.0 migration, including
  Java baseline planning, dependency updates, testcontainers, Flyway, and
  incremental upgrade cadence.
- Target language: `spring boot migration 4.0 to 4.1`,
  `spring boot 4 migration guide 4`, `java migration from 21 to 25`,
  `spring boot migration skill`.
- Must include: verified release notes and a version support box. Update the
  existing Spring Boot 4 article rather than duplicating it if the overlap is too
  high.
- Offer fit: Spring Boot upgrade.
- Why: existing authority and time-bound demand.

### 7. CRA reporting and vulnerability-management evidence

- Working angle: what a Spring Boot team should record before, during, and after
  a vulnerability report, beyond the initial SBOM setup.
- Target language: `cyber resilience act reporting obligations`,
  `cra vulnerability reporting timeline`, `schwachstellenmanagement cra`,
  `schwachstellenmanagement prozess`, `cybersecurity reporting evidence`.
- Must include: intake, triage, severity, decision log, evidence retention, and
  tabletop exercise. Keep legal boundaries explicit.
- Offer fit: Software Vulnerability Readiness Assessment.
- Why: lower mass search volume, high German regulatory intent, existing cluster.

## What not to chase

- Broad career and learning queries (`software engineering jobs`, `software
  engineering salary`, `software testing jobs`, `devops engineer salary`,
  `ki programmierung lernen`). High volume, poor fit.
- Generic `what is technical debt`, `what is legacy modernization`, or `what is
  AI governance` definitions unless there is a strong original framework.
- Generic AI coding tool rankings (`best ai coding agent`, `ai coding agent
  leaderboard`, `beste ki für code review`). Fast-changing, crowded, and hard to
  keep accurate without continuous testing.
- `rag` or `spring ai` as standalone primary keywords. Both are severely polluted
  in autocomplete. Qualify them with `spring ai mcp`, `spring ai rag`, or
  `llm integration with spring boot`.
- `cloud cost optimization` unless the offer expands. Demand and commercial
  intent exist, but the topic dilutes the current positioning.

## Validation plan

- Connect the new article cluster to Google Search Console and Bing Webmaster
  Tools. Check impressions, query variants, and click-through after 4 to 8 weeks.
- Use `site:` searches and SERP inspection before writing each article. The tool
  comparison and generic AI review SERPs will be crowded.
- Recheck Google Trends in Q1 2027 for `mcp server`, `ai code review`, and
  `code review` to separate durable demand from release spikes.
- Validate German terms with native SERP inspection. Autocomplete exists for
  `software modernisierung`, but Google Trends shows very low relative volume.
- Test one landing-page or assessment hypothesis before building a large content
  series: for example, an AI-assisted delivery review or an AI coding governance
  checklist.

## Sources

### Search data

- Google Suggest raw data: `docs/software-engineering-search-suggest.json`
- Google Trends raw data: `docs/software-engineering-search-trends.json`
- Existing niche research: `docs/keyword-research.md`

### Surveys and reports

- Stack Overflow Developer Survey 2026, AI data:
  https://survey.stackoverflow.co/2026/ai/data
- Stack Overflow Developer Survey 2026, knowledge:
  https://survey.stackoverflow.co/2026/knowledge
- Stack Overflow Developer Survey 2026, work:
  https://survey.stackoverflow.co/2026/work/data
- Stack Overflow Developer Survey 2026, AI disruption:
  https://survey.stackoverflow.co/2026/technology/data/disruption
- Stack Overflow blog on the 2026 survey:
  https://stackoverflow.blog/2026/10/06/tales-from-the-2026-developer-survey-results/
- JetBrains State of Developer Ecosystem 2026:
  https://blog.jetbrains.com/research/2026/11/state-of-developer-ecosystem-2026/
- JetBrains State of Developer Ecosystem 2026 report:
  https://devecosystem.jetbrains.com/
- JetBrains Kairos, The Big Handover:
  https://kairos.jetbrains.com/narratives/the-big-handover
- DORA, State of AI-assisted Software Development 2025:
  https://dora.dev/research/2025/dora-report/
- Google Cloud, 2025 DORA report announcement:
  https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report
- DORA, Balancing AI tensions:
  https://dora.dev/insights/balancing-ai-tensions
- GitHub Octoverse 2026:
  https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents
- Sonar State of Code Developer Survey 2026:
  https://www.sonarsource.com/state-of-code-developer-survey-report.pdf
- Sonar press release on the verification gap:
  https://www.sonarsource.com/company/press-releases/sonar-data-reveals-critical-verification-gap-in-ai-coding/
- GitLab and Harris Poll Germany DevSecOps study 2026:
  https://about.gitlab.com/de-de/blog/devsecops-report-germany/
- GitLab AI Accountability Report 2026 press release:
  https://about.gitlab.com/press/releases/2026-06-23-gitlab-research-reveals-organizations-are-generating-ai-code-faster-than-they-can-control-it/
- CloudBees, State of Code Abundance 2026, Europe Edition:
  https://www.cloudbees.com/newsroom/ki-in-der-softwareentwicklung-mehr-tempo-kosten-verlagern-sich-auf-review-und-korrektur
- Bitkom Cloud Report 2026:
  https://www.bitkom.org/sites/main/files/2026-09/bitkom-study-report-cloud-report-2026-en.pdf
- Spring Boot support generations API:
  https://api.spring.io/projects/spring-boot/generations
