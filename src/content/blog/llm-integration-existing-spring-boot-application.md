---
title: "LLM Integration in an Existing Spring Boot Application: Architecture Before the Demo"
meta_title: "LLM Integration in Spring Boot: Architecture First"
description: "Architecture checklist for LLM integration in an existing Spring Boot app: gateway, RAG vs tool calling, approvals, data boundaries, audit."
date: 2026-12-25T07:00:00Z
updated: 2026-12-25T07:00:00Z
image: "/images/tutorial-llm-existing-app.svg"
categories: ["AI Engineering"]
author: "Shahriar Robbani"
tags: ["spring-boot", "llm", "ai-engineering", "rag", "architecture"]
keywords:
  - "llm integration existing application"
  - "llm integration with spring boot"
  - "spring ai architecture"
  - "rag vs tool calling"
  - "llm gateway spring boot"
draft: false
faqs:
  - question: "How long does LLM integration in an existing Spring Boot application take?"
    answer: "A narrow read-only pilot can fit into two to three weeks for one workflow and one small team. Production readiness depends on data-protection review, approval design, evaluation quality, and operations ownership, so treat the pilot window as a scoping unit rather than a delivery guarantee."
  - question: "Should LLM calls go through the browser or the Spring Boot backend?"
    answer: "Route them through the backend. The backend protects provider credentials, enforces user and tenant permissions, applies retry and fallback policy, and records an audit trail. A direct browser call exposes the key and removes those controls."
  - question: "Do I need RAG or tool calling for my first Spring Boot AI feature?"
    answer: "Use RAG when users need answers grounded in a document set. Use read-only tool calling when answers depend on current application data such as account or ticket status. Many pilots start with one of the two, or with plain prompting and structured output, and add more only when the evaluation set shows a gap."
  - question: "Does EU hosting make an LLM integration compliant with the GDPR or the EU AI Act?"
    answer: "No. EU hosting may reduce some transfer and exposure risks, but it does not replace a lawful basis, a processor agreement under Article 28, a transfer assessment where needed, retention and deletion rules, or a review of the AI Act risk classification. Treat compliance as a legal and organizational assessment, not a hosting feature."
  - question: "Which Spring AI version should a Spring Boot 4 team use?"
    answer: "As of 25 December 2026, Spring AI 2.1.1 is the current release on Maven Central, and the Spring AI 2.1 documentation requires Java 17 or later and Spring Boot 4.2.x. Pin the BOM version, read the upgrade notes, and keep model and prompt versions under change control."
---

> **TL;DR:** LLM integration in an existing Spring Boot application belongs in the backend, behind your own orchestration and policy checks. Start read-only, route every model call through a gateway with explicit timeout and retry budgets, and require human approval before any write, send, or delete action. EU hosting can reduce exposure, but it does not replace a data-protection review.

## Why architecture comes before the demo

A demo that sends a prompt from a controller to a model provider takes minutes. LLM integration in an existing application takes longer because the hard questions sit around the model: which data may leave the system, who may trigger an action, what happens on a timeout, and how you prove later what the model saw and produced. Spring AI can call a model in a few lines; the architecture around that call decides whether a pilot survives review.

This guide is an architecture checklist for LLM integration with Spring Boot in an existing application with users, roles, transactional data, and a production runbook. Spring AI 2.1 is the reference; sources were checked on 25 December 2026. Snippets are illustrative, adapted from the reference, and were not compiled or executed.

Spring AI 2.1.x requires Java 17 or later and Spring Boot 4.2.x, per the [project setup documentation](https://docs.spring.io/spring-ai/reference/get-started/project-setup.html). Teams on Spring Boot 3.x should plan the upgrade first; the [Spring Boot 4 migration checklist](/blog/spring-boot-4-migration-checklist) covers that work.

## Reference architecture for an existing Spring Boot app

Keep the existing application as the only trust boundary. The client talks to your backend, which decides what reaches the model and what reaches your data.

```mermaid
flowchart TD
    C["Client in the existing application"] --> B["Backend orchestration: ChatClient and advisors"]
    B --> P{"Policy and approval gate"}
    P -->|"model call allowed"| G["Model gateway: timeouts, retry budget, fallback"]
    P -->|"data access allowed"| R["Retrieval and tools: RAG advisor, allowlisted tools, MCP"]
    P -->|"write, send, delete"| H["Human approval queue"]
    H -->|"approved"| R
    H -->|"denied"| B
    G --> L["LLM provider: EU-hosted where required"]
    L --> B
    R -->|"scoped query or approved command"| D[("Application data: database, search index, documents")]
    D --> R
    R --> B
    B --> A["Audit and evaluation record: prompt version, model, sources, decision"]
    A --> E["Evaluation suite and cost and latency review"]
    B --> O["Micrometer metrics and traces"]
```

The request path follows four rules:

1. Backend orchestration builds the prompt from versioned templates and calls the model through `ChatClient`. Provider keys stay server-side.
2. The policy gate checks role, tenant, data class, and action. Read-only work proceeds; writes, sends, and deletes wait for a person.
3. The model gateway owns credentials, timeouts, retry budgets, circuit breaking, and approved fallbacks.
4. Retrieval and tools reach data through scoped interfaces: RAG advisors inject documents; tools call allowlisted services with validated arguments. Audit records capture prompt version, model, sources, approvals, tokens, and latency.

Spring AI covers three parts. [`ChatClient`](https://docs.spring.io/spring-ai/reference/api/chatclient.html) provides the fluent model API and advisor chain. [RAG advisors](https://docs.spring.io/spring-ai/reference/api/retrieval-augmented-generation.html) inject retrieved documents. [Tool calling](https://docs.spring.io/spring-ai/reference/api/tools.html) runs through `ToolCallingAdvisor`, and the application executes every call; the model never gets direct access to the APIs behind your tools.

Tool sources can be internal services or MCP servers. The [MCP specification 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28) defines JSON-RPC communication between hosts, clients, and servers exposing tools, resources, and prompts, and requires explicit user consent before a host invokes a tool. Treat each MCP server as a supply-chain dependency; [Spring AI MCP server and client example](/blog/spring-ai-mcp-server-client-example) shows a concrete setup.

## Architecture checklist for LLM integration

Settle five areas before writing production code. Each can stop a pilot review late.

### Put a model gateway between the app and the provider

Route model traffic through one internal interface: a Spring bean around `ChatClient`, a separate service, or a managed gateway. Microsoft's [gateway guidance](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/generative-ai-gateway-multiple-models) covers reliability, security, observability, and quotas; its [GenAI gateway playbook](https://learn.microsoft.com/en-us/ai/playbook/solutions/generative-ai/genai-gateway) adds authentication, rate limiting, and privacy controls.

- Keep provider credentials server-side, scoped per environment, and rotated.
- Set a timeout per attempt and a total deadline per request.
- Cap retries with backoff and jitter, honor `Retry-After` on HTTP 429, and never retry non-idempotent actions blindly.
- Use a circuit breaker and explicit fallbacks: a cheaper model, a cached answer, or an error. Do not fail over between model versions.
- Enforce token and request limits per user, tenant, and feature ([OWASP LLM06:2026](https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/)).

Spring AI retry settings depend on the provider. [`spring.ai.retry`](https://docs.spring.io/spring-ai/reference/resilience/retry.html) applies only to integrations using Spring's retry support and defaults to 10 retries after the first call. OpenAI uses `spring.ai.openai.max-retries` (default 3); Anthropic uses `spring.ai.anthropic.max-retries` (SDK default 2). Set these budgets explicitly; defaults can multiply latency and cost.

### Choose RAG, tool calling, or neither

RAG puts retrieved document passages in the prompt. Tool calling lets the model request a named application function, and your code decides whether to run it. RAG adds context; tool calling can also trigger an action, but only because your application executes it.

| Need | Best fit | Why and what to watch |
| --- | --- | --- |
| Answers from documents | RAG | Grounded passages with source IDs; watch permission filters, stale content, and prompt injection |
| Live data such as account or ticket status | Read-only tool calling | Current values and auditable calls; watch tool permissions, argument validation, and rate limits |
| Narrative knowledge plus live data | RAG plus read-only tools | Context plus current facts; more paths to evaluate |
| Classification, extraction, or summarization | Prompt with structured output | Often no retrieval or tools needed; watch schema validation and quality measurement |
| Behavior prompting cannot reach | Fine-tuning | Changes behavior, not data access; watch lifecycle cost and evaluation overhead |

In Spring AI, `QuestionAnswerAdvisor` appends a similarity-search result to the prompt; `RetrievalAugmentationAdvisor` adds modular flows with query rewriting, filtering, and post-processing. Both expose the documents used in `ChatResponse` metadata for citations. Keep the default refusal on empty context unless evaluation shows a reason to change it.

### Enforce permissions and human approval before side effects

Assume the model can be manipulated. OWASP's [LLM01:2026](https://genai.owasp.org/llm2026/llm012026-prompt-injection/) finds no reliable prompt-injection prevention today and recommends architectural defenses; [LLM03:2026](https://genai.owasp.org/llm2026/llm032026-excessive-agency/) names excessive functionality, permissions, and autonomy as root causes.

- Start read-only. The first release exposes no create, update, delete, send, or execute tools.
- Enforce authorization for the authenticated user, tenant, and role in application code and downstream systems. Do not ask the model whether an action is allowed; OWASP calls this complete mediation.
- Keep tools narrow, with fixed schemas and allowlists, run them with least-privilege credentials, and log every call. Never expose a generic SQL, HTTP, shell, or file tool.
- Require human approval before any write, send, delete, or externally visible action. Show the exact action and arguments, not a model-written summary.

Spring AI 2.1 supports approval directly. A tool marked `@Tool(requiresConfirmation = true)` pauses the tool-calling loop before any call in that reply runs; pending calls return to your application, which collects allow or deny decisions and resumes with the results. `ToolCallConfirmationPolicy` can require confirmation by tool name for MCP tools you do not own. Input guardrails such as [`SafeGuardAdvisor`](https://docs.spring.io/spring-ai/reference/resilience/guardrails.html) are simple substring filters, not a primary control.

### Draw the data boundary and cite sources

Classify data before it reaches a prompt: prompts, retrieved documents, tool results, and conversation memory can hold personal, confidential, or regulated data. Decide which data classes may reach which deployment, what is logged, how long it is kept, and how deletion reaches conversations, evaluation sets, and vector indexes.

Where personal data is involved, prefer EU-hosted deployments with contractual terms in your processing agreement. EU hosting alone is not a legal guarantee: under the GDPR, controllers must use processors that provide sufficient guarantees and bind them to documented instructions ([Article 28](https://eur-lex.europa.eu/eli/reg/2016/679)), and transfers outside the EEA need a valid Chapter V basis ([Article 44](https://eur-lex.europa.eu/eli/reg/2016/679)). Hosting does not settle the lawful basis, controller and processor roles, sub-processor approvals, retention, or whether a data protection impact assessment is needed. The [EU AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) adds a risk-based framework on a staged timeline. This is not legal advice and gives no compliance guarantee; have counsel and your DPO review the pilot.

Require citations when an answer depends on retrieved documents. Render document IDs, titles, versions, and links beside the answer, and verify that cited IDs exist in the retrieved set. A citation proves retrieval, not that the sentence follows from the source, so route high-stakes or unsupported answers to a human.

### Make prompts, evaluation, audit, cost, and latency explicit

Version prompts, model versions, and tool schemas in source control, and attach a version identifier to every interaction. Microsoft's [baseline chat reference architecture](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/architecture/baseline-microsoft-foundry-chat) applies the same rule to agents.

Log an audit entry per interaction: prompt and model version, feature, tenant and user ID, retrieved document IDs, tool names and arguments, approval decision and approver, tokens, latency, and outcome. Keep raw prompts and completions out of general logs unless a documented, access-controlled need exists. [Spring AI observability](https://docs.spring.io/spring-ai/reference/observability/index.html) records Micrometer observations and `gen_ai.client.token.usage`, and omits prompt, completion, and tool content by default.

Build an evaluation set before the pilot: a few dozen real questions with known answers, expected sources, plus missing-data, cross-tenant, prompt-injection, and provider-error cases. Run it on every prompt, model, or retrieval change. Spring AI's [evaluation support](https://docs.spring.io/spring-ai/reference/evaluation/index.html) includes an `Evaluator` interface, relevancy and factual-accuracy evaluators, and LLM-as-a-judge. Pair scores with human review; a judge model can also be wrong.

Set cost and latency targets per feature before choosing a model. Track tokens by feature, tenant, and model, and measure retries, fallbacks, tool calls, and approval waiting time separately. Cap output tokens and context size, and recalculate unit cost with pilot traffic before scaling. The [Spring Boot production readiness checklist](/blog/spring-boot-production-readiness-checklist) covers operations.

## Run a two to three week pilot

A narrow pilot answers one question: can this workflow meet a measurable quality bar within the boundaries above? The steps fit two to three weeks for two to four engineers, with security, legal, and product available for short reviews.

1. Pick one read-only workflow with a named user group, an existing baseline, and a measurable outcome. Good candidates answer policy questions from controlled documents, summarize a case with source links, or draft a reply for human editing.
2. Write a one-page data map and confirm the platform baseline: data classes, sources, retention, provider location, review owner, Java 17+, and Spring Boot 4.2.x. Stop if personal data cannot be sent lawfully to that deployment; budget for an upgrade if the platform is older.
3. Build a walking skeleton: one endpoint, one backend `ChatClient`, one versioned prompt, one gateway interface, structured logs, and token and latency metrics.
4. Add retrieval or read-only tools only where needed. Prefer existing permission-aware search; add a vector store only if evaluation shows simpler retrieval fails.
5. Implement the policy gate and approval path before any side effect. Disable write, send, and delete tools for the whole pilot if possible.
6. Test failure modes: provider timeout, HTTP 429, empty retrieval, oversized input, malformed tool arguments, cross-tenant requests, and prompt injection in retrieved text or tool output. Check that the system fails closed and no approval can be bypassed.
7. Freeze an evaluation set with expected answers and sources, then record a baseline before tuning prompts. Score quality, groundedness, citation correctness, refusal behavior, and latency on every change.
8. Set token, request, and spend budgets with alerts, and put retries, fallbacks, and approval time on the same dashboard as model latency.
9. Hold a mid-pilot review with security, legal or the data protection officer, and operations. Close with a go, iterate, or stop decision, an architecture decision record, a runbook, and named owners.

Two short snippets show the configuration points this checklist requires. Both are illustrative, adapted from Spring AI 2.1 documentation, and were not compiled or run for this article.

```xml
<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>org.springframework.ai</groupId>
      <artifactId>spring-ai-bom</artifactId>
      <version>2.1.1</version>
      <type>pom</type>
      <scope>import</scope>
    </dependency>
  </dependencies>
</dependencyManagement>

<dependencies>
  <dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-starter-model-openai</artifactId>
  </dependency>
  <dependency>
    <groupId>org.springframework.ai</groupId>
    <artifactId>spring-ai-vector-store-advisor</artifactId>
  </dependency>
</dependencies>
```

```properties
# Example budget: short retry window, no blind retry storm.
spring.ai.retry.max-attempts=2
spring.ai.retry.backoff.initial-interval=1s
spring.ai.retry.backoff.multiplier=2
spring.ai.retry.backoff.max-interval=8s
spring.ai.openai.max-retries=1

# Keep prompt and completion content out of telemetry by default.
spring.ai.chat.client.observations.log-prompt=false
spring.ai.chat.client.observations.log-completion=false
```

```java
class AccountTools {

    @Tool(description = "Read the current account status for a customer")
    String accountStatus(String customerId) {
        return accountService.status(customerId);
    }

    @Tool(description = "Send a payment reminder email to the customer",
          requiresConfirmation = true)
    String sendReminder(String customerId) {
        return mailService.sendReminder(customerId);
    }
}
```

The properties follow the provider rules above: `spring.ai.retry.*` covers only integrations using Spring's retry support, while OpenAI uses its own `max-retries` key. The tool example shows the split the policy gate enforces: the read-only lookup runs, and the send action pauses for a person.

## What to avoid

- Do not call a model provider from the browser or expose MCP tools to the client.
- Do not send whole tables or document collections as context.
- Do not add write, send, or delete tools because they shorten the demo.
- Do not treat retrieved text or tool output as trusted instructions.
- Do not log full prompts, completions, or tool results by default.
- Do not hide retries until the deadline expires, or fail over silently to another model version.
- Do not present EU hosting or a vendor certification as proof of legal compliance.

For a review of the architecture or the pilot exit criteria, see [consulting](/consulting).

## References

Sources were checked on 25 December 2026. Spring AI documentation reflects version 2.1.1.

1. [Spring AI: ChatClient](https://docs.spring.io/spring-ai/reference/api/chatclient.html)
2. [Spring AI: Retrieval Augmented Generation](https://docs.spring.io/spring-ai/reference/api/retrieval-augmented-generation.html)
3. [Spring AI: Tool Calling](https://docs.spring.io/spring-ai/reference/api/tools.html)
4. [Spring AI: Tool Call Confirmation](https://docs.spring.io/spring-ai/reference/tools/confirmation.html)
5. [Spring AI: Retry](https://docs.spring.io/spring-ai/reference/resilience/retry.html)
6. [Spring AI: Guardrails](https://docs.spring.io/spring-ai/reference/resilience/guardrails.html)
7. [Spring AI: Observability](https://docs.spring.io/spring-ai/reference/observability/index.html)
8. [Spring AI: Evaluation and Testing](https://docs.spring.io/spring-ai/reference/evaluation/index.html)
9. [Spring AI: Project Setup](https://docs.spring.io/spring-ai/reference/get-started/project-setup.html)
10. [MCP Specification 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28)
11. [Microsoft: Gateway in front of model deployments](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/generative-ai-gateway-multiple-models)
12. [Microsoft: GenAI gateway solution](https://learn.microsoft.com/en-us/ai/playbook/solutions/generative-ai/genai-gateway)
13. [Microsoft: Baseline Foundry chat architecture](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/architecture/baseline-microsoft-foundry-chat)
14. [OWASP LLM01:2026 Prompt Injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)
15. [OWASP LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/)
16. [OWASP LLM06:2026 Unbounded Consumption](https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/)
17. [GDPR, Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679)
18. [European Commission: AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
19. [Maven Central: spring-ai-bom metadata](https://repo.maven.apache.org/maven2/org/springframework/ai/spring-ai-bom/maven-metadata.xml)
