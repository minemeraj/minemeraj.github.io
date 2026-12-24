---
title: "Spring Boot Production Readiness Checklist"
meta_title: "Spring Boot Production Readiness Checklist"
description: "A practical Spring Boot pre-production checklist: configuration, Actuator probes, graceful shutdown, timeouts, logs, metrics, security and CI/CD."
date: 2026-12-16T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/tutorial-spring-boot-production.svg"
categories: ["Java & Spring Boot"]
author: "Shahriar Robbani"
tags: ["spring-boot", "spring-boot-actuator", "production", "ci-cd"]
keywords:
  - "spring boot production readiness checklist"
  - "spring boot production best practices"
  - "spring boot actuator health checks"
  - "spring boot graceful shutdown"
draft: false
faqs:
  - question: "What should every Spring Boot production service expose?"
    answer: "Expose a health endpoint for load balancers and orchestrators, and expose metrics to your monitoring system. In Kubernetes, enable liveness and readiness probes so the platform can distinguish a stuck process from one that is still starting. Keep other Actuator endpoints closed unless you need them."
  - question: "How do I enable graceful shutdown in Spring Boot?"
    answer: "Set server.shutdown=graceful and give Spring enough time with spring.lifecycle.timeout-per-shutdown-phase. Make sure the platform stops routing new traffic before the process exits, which readiness probes and load balancer draining normally handle."
  - question: "Is Spring Boot Actuator safe to expose in production?"
    answer: "Expose only the endpoints you need, restrict access to sensitive ones, and avoid publishing details such as environment variables, heap dumps, or full stack traces. Many teams expose health and metrics on a separate management port or behind a protected path."
  - question: "Does this checklist replace application security reviews?"
    answer: "No. It covers operational readiness. You still need authentication and authorization, dependency and vulnerability management, threat modeling where appropriate, and evidence that the release artifact was tested."
  - question: "Should I store an SBOM with each release?"
    answer: "Yes. Archive the SBOM as a release artifact or attachment for every shipped version. It records what that build contained and lets you check later advisories without rebuilding old source."
---

> **TL;DR:** A production-ready Spring Boot service externalizes configuration and secrets, exposes only needed Actuator endpoints, wires liveness and readiness correctly, shuts down gracefully, and sets explicit timeouts. It also emits safe logs and usable metrics, enforces a security baseline, builds once through CI/CD, and rehearses failure before launch.

A Spring Boot service is production-ready when it starts with explicit configuration, reports its health through Actuator, shuts down gracefully, emits useful logs and metrics, and is built by a repeatable pipeline that tests the exact artifact you deploy.

That is the short answer. The checklist below turns it into concrete settings and questions you can review before a release.

## Configuration, health and shutdown

### 1. Externalize configuration and secrets

Review `application.yml` or `application.properties` with production eyes:

- Defaults are safe for local development and fail clearly in production when required values are missing.
- Environment-specific values come from environment variables, mounted files, or a config service, not from a profile committed with production passwords.
- Secrets such as database passwords, API keys, and signing keys live in a secret store.
- Configuration properties are validated at startup instead of failing later on the first request.

Spring Boot relaxes environment variable names automatically. `APP_DATABASE_URL` maps to `app.database.url`. A small validated properties class makes missing configuration obvious:

```java
@ConfigurationProperties(prefix = "app.database")
@Validated
public record DatabaseProperties(
        @NotBlank String url,
        @NotBlank String username,
        @NotBlank String password) {}
```

Register it with `@EnableConfigurationProperties(DatabaseProperties.class)` or `@ConfigurationPropertiesScan`. The exact validation annotations you need depend on your stack, but the principle is stable: fail at startup, not in the middle of the first customer request.

### 2. Enable only the Actuator endpoints you need

Add `spring-boot-starter-actuator` if it is not already present. Then expose health and the metrics endpoint your monitoring stack uses. A sensible starting point for a service scraped by Prometheus looks like this:

```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,prometheus
  endpoint:
    health:
      probes:
        enabled: true
      show-details: when-authorized
```

If you use Micrometer with Prometheus, add `io.micrometer:micrometer-registry-prometheus`. Without a registry, the `prometheus` endpoint has nothing to serve.

Read the checklist's security notes before copying this into a public service. `/actuator` should not expose environment values, configuration properties, heap dumps, or thread dumps to the internet.

### 3. Wire liveness and readiness correctly

Platforms need two different questions answered:

- **Liveness:** is this process healthy enough to keep running, or should it be restarted?
- **Readiness:** should this instance receive traffic right now?

With probes enabled, Spring Boot exposes `/actuator/health/liveness` and `/actuator/health/readiness`. Kubernetes probe settings are small:

```yaml
livenessProbe:
  httpGet:
    path: /actuator/health/liveness
    port: 8080
  initialDelaySeconds: 30
  periodSeconds: 10
readinessProbe:
  httpGet:
    path: /actuator/health/readiness
    port: 8080
  initialDelaySeconds: 5
  periodSeconds: 5
```

Do not put slow or flaky third-party calls in the liveness path. A temporary outage in a downstream service should usually affect readiness or an alert, not cause an endless restart loop. The dedicated guide [Spring Boot Actuator Health Checks for Production](/blog/spring-boot-actuator-health-checks) explains custom indicators and probe design.

### 4. Configure graceful shutdown

When a container or virtual machine receives a termination signal, in-flight requests should finish or fail cleanly. Spring Boot supports graceful shutdown at the server level:

```yaml
server:
  shutdown: graceful
spring:
  lifecycle:
    timeout-per-shutdown-phase: 30s
```

Set the timeout to fit your slowest normal request, and make sure the platform drains traffic before the process is killed. A configuration value alone does not help if the orchestrator sends SIGKILL immediately.

Test it: start the app, send a request that takes a few seconds, trigger a shutdown, and confirm the request completes while new requests stop being routed to the instance.

### 5. Set explicit timeouts

Defaults are convenient in development and dangerous in production. Review:

- HTTP client connect and read timeouts.
- Database connection pool size and acquisition timeout.
- Connection and request timeouts at the embedded server or reverse proxy.
- Retry and circuit breaker policies for downstream calls.

A service that waits forever on a downstream dependency consumes threads, memory, and user patience. Prefer bounded waits with clear error responses and metrics.

## Observability and security

### 6. Make logs and errors useful without leaking data

At minimum:

- Log to standard output so the platform can collect it.
- Include enough context to trace a request, such as a correlation or trace identifier.
- Never log passwords, tokens, session identifiers, or full personal data.
- Return a stable error shape to clients without stack traces or internal class names.
- Separate application logs from audit events if your domain requires audit evidence.

For error responses, these properties are a useful baseline:

```yaml
server:
  error:
    include-message: never
    include-stacktrace: never
    include-binding-errors: never
```

If support needs more detail, put a correlation identifier in the response so an engineer can find the event in logs.

### 7. Expose metrics and add alerting

Metrics are only useful if someone acts on them. A good starting set includes:

- Request rate, error rate, and latency percentiles.
- Thread pool and connection pool saturation.
- JVM heap and garbage collection pauses.
- External dependency latency and failure counts.
- Queue depth or backlog where applicable.

Alert on symptoms users feel, not on every CPU spike. Keep dashboards linked from the runbook so on-call engineers do not have to search for them.

### 8. Secure the service surface

Spring Boot does not make endpoints safe by default. Check that:

- Authentication and authorization cover every non-public endpoint.
- Actuator access is restricted by network policy, a separate management port, or Spring Security.
- CORS is explicit rather than wide open unless the API is genuinely public.
- HTTP security headers fit your delivery setup.
- Dependencies are scanned and tracked. Generate an SBOM as part of the build and monitor it after release.

## Delivery and failure rehearsal

### 9. Build once and promote the same artifact

A release is easier to trust when CI builds it once and the same jar or container image moves through environments. In the pipeline:

1. Run `mvn -B clean verify` (or your wrapper equivalent).
2. Run tests and publish reports.
3. Generate and archive the CycloneDX SBOM.
4. Tag container images with an immutable identifier such as the commit SHA.
5. Deploy the artifact that was tested, not a fresh build from the same branch.

The companion workflow in [Spring Boot CI with GitHub Actions That Publishes an SBOM](/blog/spring-boot-github-actions-sbom) shows the GitHub Actions version.

### 10. Rehearse failure before launch

Before production traffic arrives, test these scenarios in a staging environment:

- The database is unreachable at startup and fails gracefully.
- A downstream service responds slowly or returns errors.
- An instance receives a shutdown signal during a request.
- Readiness fails and traffic stops routing to the instance.
- A new advisory affects a dependency in the SBOM, and someone can find every affected release.

A short game day on these scenarios teaches a team more than another dashboard.

## A compact pre-launch checklist

- [ ] Required configuration is validated at startup
- [ ] Secrets are externalized
- [ ] Health, liveness, and readiness work and are restricted appropriately
- [ ] Graceful shutdown is configured and tested
- [ ] Timeouts exist for inbound and outbound calls
- [ ] Logs avoid secrets and include trace context
- [ ] Metrics reach monitoring and alerts have owners
- [ ] Authentication and authorization are reviewed
- [ ] The tested artifact is the deployed artifact
- [ ] An SBOM is generated, archived, and monitored
- [ ] A rollback path has been exercised

## Keep reading

- [Spring Boot Actuator Health Checks for Production](/blog/spring-boot-actuator-health-checks)
- [Spring Boot CI with GitHub Actions That Publishes an SBOM](/blog/spring-boot-github-actions-sbom)
- [Spring Boot in Production topic hub](/topics/spring-boot)
- [Spring Boot in Production course](/courses)

For focused help applying this workflow, see [consulting](/consulting).

## References

- [Spring Boot Actuator documentation](https://docs.spring.io/spring-boot/reference/actuator/index.html)
- [Spring Boot production-ready features](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html)
- [Micrometer documentation](https://docs.micrometer.io/micrometer/reference/)
