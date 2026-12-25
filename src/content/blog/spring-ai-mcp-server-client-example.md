---
title: "Spring AI MCP Server Example: A Narrow, Read-Only Setup"
meta_title: "Spring AI MCP Server Example: Secure Read-Only Setup"
description: "A verified Spring AI MCP server example: one read-only order-status tool with Spring Boot starters, config, allowlists, audit logs, and human approval."
date: 2026-12-25T07:00:00Z
updated: 2026-12-25T07:00:00Z
image: "/images/tutorial-spring-ai-mcp.svg"
categories: ["AI Engineering", "Java & Spring Boot"]
author: "Shahriar Robbani"
tags: ["spring-ai", "mcp", "spring-boot", "ai-engineering", "security"]
keywords:
  - "spring ai mcp server example"
  - "spring ai mcp client"
  - "spring ai mcp security"
  - "spring ai mcp server webmvc"
draft: false
faqs:
  - question: "Do I need both the MCP server and client starters?"
    answer: "Only when one Spring Boot application should call tools hosted by another. The server starter exposes tools from the service that owns the capability. The calling AI application needs a client starter and a model starter."
  - question: "Which transport should I use for a first Spring AI MCP server?"
    answer: "Use STDIO for a local, single-user tool started by the client. Use Streamable HTTP when several clients or remote hosts must connect, and set spring.ai.mcp.server.protocol=STREAMABLE explicitly. The docs mark SSE as deprecated since Spring AI 2.0.0 and select it by default when the property is missing."
  - question: "Is a read-only MCP tool safe without authentication?"
    answer: "No. Read-only limits what a call can change, not who can call it. Spring AI docs state that HTTP server transports expose an unauthenticated endpoint by default, so add authentication, authorization, and network restrictions before connecting any client."
  - question: "How do I add human approval for state-changing MCP tools?"
    answer: "Keep them out of the first server. When you need them, use Spring AI 2.1's tool call confirmation to pause the tool-calling loop and let a person allow or deny the call, and enforce the same rule again in the backend. Confirmation reduces accidental actions; it does not replace authorization or rate limits."
  - question: "Is the Spring AI MCP setup in 2.1.1 compatible with older examples?"
    answer: "Not always. Spring AI 2.0 moved the Spring transport classes into Spring AI and deprecated SSE, and the 2026-07-28 protocol revision requires the MCP Java SDK 2.2.0 line plus MODERN on both sides. Check the upgrade notes and match the client and server protocol generation before copying an older example."
---

> **TL;DR:** A useful first Spring AI MCP server exposes one read-only tool behind an explicit allowlist, validates every argument, logs each call, and sits behind real authentication. Spring AI 2.1.1 provides server and client Boot starters plus annotations, but its HTTP server transports are unauthenticated by default. Start read-only, then add human approval before any state-changing tool.

An MCP server lets an AI assistant call capabilities your application already owns. This Spring AI MCP server example stays deliberately small: one read-only tool that returns the status of a single order. The host application uses a Spring AI MCP client to discover that tool and pass its result to the model.

Starter names, properties, and version constraints below were checked against the Spring AI 2.1.1 reference documentation and official Spring AI examples on 25 December 2026. No Java or Maven runtime was available while writing, so the code and configuration here are documentation-based, not compiled or executed, and they remain version-sensitive.

## What the Spring AI MCP server example does

An MCP server is a program that exposes tools, resources, or prompts to an AI application through the Model Context Protocol. An MCP client is the connector inside that application that calls the server.

Picture a support assistant built on Spring AI. An agent asks, "Where is order 1042?" The assistant should receive the order status and shipping date and nothing more. It should not run arbitrary SQL, browse customer records, or call a generic HTTP endpoint. Those capabilities are useful in other systems and dangerous as a first MCP tool.

The example therefore has one tool, `get_order_status`. The order service stays private. The MCP server owns the allowlist, validates the order ID, looks up the order with a read-only credential, and writes an audit event.

```mermaid
sequenceDiagram
    actor Agent
    participant Host as Spring AI host
    participant Client as MCP client
    participant Server as MCP server
    participant Orders as Order service

    Agent->>Host: "Where is order 1042?"
    Host->>Client: "Resolve available tools"
    Client->>Server: "tools/list"
    Server-->>Client: "Only get_order_status"
    Host->>Client: "Call get_order_status"
    Client->>Server: "tools/call with orderId 1042"
    Server->>Server: "Validate input and caller scope"
    Server->>Orders: "Read-only lookup"
    Orders-->>Server: "Status and shipping date"
    Server->>Server: "Record audit event"
    Server-->>Client: "Status and shipping date"
    Client-->>Host: "Minimal tool result"
    Host-->>Agent: "Order 1042 shipped on 23 December"
```

The model chooses whether to call the tool and which argument to send. It does not get to widen the tool's permissions. That separation is the main design decision in this article.

## Server and client responsibilities

The MCP specification separates three participants: the host, the client, and the server. In Spring AI, the host is your AI application. The client starter creates one client per configured connection, and the server starter turns annotated beans into an MCP server.

| Component | Runs in | Responsible for | Must not assume |
| --- | --- | --- | --- |
| Host application | AI application with `ChatClient` | Choosing which servers to connect, which tools reach the model, when a person must approve | That the model picks the right tool or arguments |
| MCP client | Inside the host, one per connection | Discovering tools, sending `tools/call`, applying timeouts, forwarding caller identity | That the protocol session is a per-user security boundary |
| MCP server | Spring Boot service beside the capability | Registering only allowlisted tools, validating arguments, calling the backend with least privilege, writing audit events | That tool hints or descriptions enforce security |
| Backend service | Domain system behind the server | Authorizing the read and returning only the data the caller may see | That callers send trustworthy filters or raw queries |

Spring AI supplies these starters:

- Server: `spring-ai-starter-mcp-server` for STDIO, `spring-ai-starter-mcp-server-webmvc`, and `spring-ai-starter-mcp-server-webflux`.
- Client: `spring-ai-starter-mcp-client` and `spring-ai-starter-mcp-client-webflux`. The reference documentation recommends the WebFlux client starter's Streamable HTTP transport for production deployments.

A tool implementation belongs on the server. The calling application only needs the client starter and a model. Mixing up those two sides leads to servers that register more tools than intended and clients that never apply them.

## Verified Spring AI MCP configuration

MCP is one option for connecting a model to existing code. For the wider picture, see [LLM integration for an existing Spring Boot application](/blog/llm-integration-existing-spring-boot-application).

Spring AI 2.1 is built on Spring Boot 4.2, while Spring AI 2.0 targets Spring Boot 4.1, according to the 2.1 upgrade notes. If your application still runs on Spring Boot 3.x, work through the [Spring Boot 4 migration checklist](/blog/spring-boot-4-migration-checklist) before upgrading the MCP starters. Confirm those versions before copying a snippet from an older tutorial or from a snapshot-based example.

Spring AI supports two MCP protocol generations. The modern 2026-07-28 revision is stateless and has no `initialize` handshake. Legacy covers 2025-11-25 and earlier and is still supported. They cannot talk to each other. The modern revision needs the MCP Java SDK 2.2.0 line or later, which Spring AI uses by default, and both sides must opt in with `protocol: MODERN`.

The example below uses the legacy generation over Streamable HTTP. The server sets `STREAMABLE`; the client keeps its default `LEGACY` protocol. If your platform standardizes on 2026-07-28, set `MODERN` on both the server and the client connection instead.

Add the starters, then let the Spring AI BOM manage versions:

```xml
<!-- Server service: Spring MVC endpoint -->
<dependency>
  <groupId>org.springframework.ai</groupId>
  <artifactId>spring-ai-starter-mcp-server-webmvc</artifactId>
</dependency>

<!-- Host application: WebFlux client transport, recommended for production -->
<dependency>
  <groupId>org.springframework.ai</groupId>
  <artifactId>spring-ai-starter-mcp-client-webflux</artifactId>
</dependency>
```

Both MCP starters and their properties are documented for Spring AI 2.1.1. Server-sent events (SSE) is deprecated since 2.0.0. A WebMVC or WebFlux server without `protocol` selects SSE, so set the protocol explicitly.

### Server configuration

```yaml
spring:
  ai:
    mcp:
      server:
        protocol: STREAMABLE
        name: orders-mcp-server
        version: 1.0.0
        type: SYNC
        capabilities:
          tool: true
          resource: false
          prompt: false
          completion: false
        streamable-http:
          mcp-endpoint: /mcp
          max-sessions: 100
          session-idle-timeout: 10m
```

`mcp-endpoint`, `max-sessions`, and `session-idle-timeout` are documented Streamable HTTP server properties. WebMVC and WebFlux MCP endpoints are not authenticated by Spring AI itself. Put a security layer in front of `/mcp`, and do not expose the endpoint directly to the internet.

### Client configuration

```yaml
spring:
  ai:
    mcp:
      client:
        request-timeout: 10s
        streamable-http:
          connections:
            orders:
              url: http://orders-mcp.internal:8080
              endpoint: /mcp
```

The client key `spring.ai.mcp.client.streamable-http.connections.<name>.url` and its `endpoint` suffix, which defaults to `/mcp`, are documented transport properties. Keep `request-timeout` below the caller's own timeout so a stuck tool cannot hold a request open indefinitely.

### Tool sketch

This fragment shows the annotation shape documented for Spring AI 2.1.1. It is a sketch: the domain types and reader are illustrative, and the method was not compiled or run here.

```java
@Component
class OrderStatusTools {

    private final OrderStatusReader orders;

    OrderStatusTools(OrderStatusReader orders) {
        this.orders = orders;
    }

    @McpTool(
        name = "get_order_status",
        description = "Return status and shipping date for one order the caller may read",
        annotations = @McpTool.McpAnnotations(
            readOnlyHint = true,
            destructiveHint = false,
            idempotentHint = true))
    OrderStatusView getOrderStatus(
            @McpToolParam(description = "Order ID, 1 to 12 digits", required = true)
            String orderId) {
        return orders.readForCurrentCaller(orderId);
    }
}
```

`@McpTool` methods are discovered automatically. The hint attributes describe the tool to clients; they are not an access control. In Spring AI's documentation, `destructiveHint` defaults to `true`, so marking a read-only tool with `readOnlyHint = true` and `destructiveHint = false` gives clients accurate information. The MCP specification also warns that tool descriptions and annotations from an untrusted server should not be believed.

## Designing a narrow, read-only tool

Treat every registered tool as an exposed API. Six controls carry most of the weight in this example:

1. **Allowlist the tool and its backing operation.** Register `get_order_status` and nothing else. Do not ship `run_sql`, `http_get`, or full order CRUD defaults. If the same application defines `ToolCallback` or `ToolCallbackProvider` beans, including `@Tool` methods wrapped in a `MethodToolCallbackProvider`, the server starter exposes those as tools too, unless `spring.ai.mcp.server.tool-callback-converter=false`.
2. **Validate arguments before any backend call.** Accept only an order ID matching a strict pattern such as `^[0-9]{1,12}$`. Reject other input before it reaches a repository or API client. Use parameterized queries or fixed API paths, never string-built SQL or URLs.
3. **Derive identity and scope on the server.** The model supplies the order ID. It must not supply the tenant, customer, or role. Read those from the authenticated caller or the server's own scoped credential.
4. **Return the minimum useful data.** Return status and shipping date instead of the full order row. Leave out addresses, payment details, internal notes, and stack traces. Spring AI converts a `RuntimeException` from an `@McpTool` method into an error result sent back to the model, so exception text must not contain secrets or internal queries.
5. **Write audit events separately from debug logs.** Record timestamp, authenticated principal, tool name, validated order ID, outcome, request or trace ID, and server version. Log denials and invalid input too. Never log tokens, prompts, full tool results, or credentials.
6. **Use least privilege end to end.** Give the server a read-only database role or API credential limited to the order-status view. Restrict outbound network access so a tool bug cannot become a general request forwarder.

| Design area | Weak choice | Safer choice in this example |
| --- | --- | --- |
| Tool surface | Generic query, fetch, or full order CRUD | One named read-only tool, `get_order_status` |
| Input | Free-text query, or tenant ID supplied by the model | Strict order-ID format; caller and tenant come from authenticated context |
| Data access | Shared administrative credential | Read-only role limited to the required view or API scopes |
| Output and errors | Full order row, SQL text, stack traces | Status and shipping date only, with generic errors |
| Audit | Debug log only | Separate event for every allowed and denied call |
| Secrets | Keys in prompts, tool arguments, or committed configuration | Secret store or environment injection; never in tool payloads |
| State changes | Exposed by default | Not exposed; later tools require approval and backend policy |

### Human approval for state changes

Do not add `cancel_order` or `refund_order` to the first release. When a real use case arrives, treat it as a new authorization decision. Keep it in a separate tool with its own scope, deny by default, and require a person to approve the exact call before it runs.

Spring AI 2.1 added tool call confirmation. The tool-calling loop pauses, the application shows the pending calls to a person, and then resumes with allow or deny decisions. For tools from MCP servers, name them through configuration:

```properties
spring.ai.tools.confirmation.tools=cancel_order,refund_order
```

Use the tool names the model sees, including any prefix your client adds. Confirmation reduces accidental or prompt-injected actions. It does not replace backend authorization, idempotency keys, amount limits, or a second approver for high-value changes.

## What MCP security still does not solve

There is no zero-risk MCP setup. An MCP tool exposes a capability, and a read-only tool can still leak data if the wrong caller, tenant, or scope reaches it. The MCP specification puts user consent, tool safety, and data privacy on implementers, and its security best-practices page covers confused-deputy, token passthrough, SSRF, local server compromise, and scope-minimization risks.

Four Spring AI details matter before production:

- **HTTP transports start open.** The server starter wires the endpoint but applies no authentication or authorization. By default `/mcp` accepts all requests, and `Origin` validation is not enabled. Even a localhost server can be reached by a browser page through cross-origin or DNS-rebinding techniques. Use Spring Security, a gateway, or the community MCP Security project as the boundary.
- **MCP Security is community-maintained.** The documented modules are `org.springaicommunity:mcp-server-security` and `mcp-client-security`, with OAuth 2.0 and API-key support. The docs list WebMVC-only server support, no SSE support, no WebFlux support, no opaque tokens, and sync-only client support. The project is outside Spring AI's support and security policies, so check its repository before adopting it.
- **A legacy client bean is shared.** Auto-configured `McpSyncClient` and `McpAsyncClient` beans are application-scoped singletons, and `initialize` plus `tools/list` run once with whatever identity is present at connect time. The docs state that the MCP session is not a per-user boundary. Use per-request credentials only if the server authorizes every call, or move to modern client scoping when you need per-user isolation.
- **Tool output is untrusted input to the model.** A compromised or buggy server can return text that steers the model, just as a user prompt can. Keep validation, authorization, and logging on your server, and show people which tools are active and what is being called.

MCP does not replace your operational baseline. The [Spring Boot production readiness checklist](/blog/spring-boot-production-readiness-checklist) covers probes, timeouts, secret handling, and release checks that this article leaves out.

Before connecting a real assistant, work through this short rollout list:

1. Prototype over STDIO locally, or bind Streamable HTTP to an internal interface behind an authenticated proxy.
2. Register one read-only tool and disable unused capabilities.
3. Test invalid IDs, cross-tenant IDs, missing authentication, and denied calls. Confirm each produces a safe result and an audit event.
4. Review logs and results for personal data and secrets before enabling any write path.
5. Add state-changing tools last, with explicit confirmation and backend enforcement.

If you need a second opinion on exposing internal services through MCP, Shahriar offers focused reviews through [consulting](/consulting).

## References

- [Spring AI: Model Context Protocol overview](https://docs.spring.io/spring-ai/reference/mcp/index.html)
- [Spring AI: MCP Client Boot Starter](https://docs.spring.io/spring-ai/reference/mcp/client/index.html)
- [Spring AI: MCP Client Transports](https://docs.spring.io/spring-ai/reference/mcp/client/transports.html)
- [Spring AI: MCP Server Boot Starter](https://docs.spring.io/spring-ai/reference/mcp/server/index.html)
- [Spring AI: Streamable-HTTP MCP Servers](https://docs.spring.io/spring-ai/reference/mcp/server/streamable-http.html)
- [Spring AI: MCP Server Annotations](https://docs.spring.io/spring-ai/reference/mcp/annotations/server.html)
- [Spring AI: Using MCP Tools](https://docs.spring.io/spring-ai/reference/tools/mcp.html)
- [Spring AI: Tool Call Confirmation](https://docs.spring.io/spring-ai/reference/tools/confirmation.html)
- [Spring AI: MCP Security (Community)](https://docs.spring.io/spring-ai/reference/mcp/security.html)
- [Spring AI: Upgrading to 2.1](https://docs.spring.io/spring-ai/reference/upgrading/spring-ai-2-1.html)
- [Spring AI: MCP Changes in 2.0](https://docs.spring.io/spring-ai/reference/upgrading/mcp-2-0.html)
- [Spring AI Examples: default MCP client starter](https://github.com/spring-projects/spring-ai-examples/tree/main/model-context-protocol/client-starter/starter-default-client)
- [Spring AI Examples: WebFlux weather server starter](https://github.com/spring-projects/spring-ai-examples/tree/main/model-context-protocol/weather/starter-webflux-server)
- [MCP specification 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28)
- [MCP specification: Tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)
- [MCP specification: Security Best Practices](https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices)
- [MCP documentation: Architecture overview](https://modelcontextprotocol.io/docs/learn/architecture)
