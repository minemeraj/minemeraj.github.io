---
name: spring-boot-production
description: Review a Spring Boot service for production readiness, including Actuator health probes, graceful shutdown, configuration, timeouts, logging, metrics, and CI/CD. Use before launching or hardening a Spring Boot service.
license: CC-BY-4.0
metadata:
  author: Shahriar Robbani
  displayName: Spring Boot Production Readiness
  homepage: https://shahriarrabbani.de/topics/spring-boot
  tags: "spring-boot, actuator, production, ci-cd"
---

# Spring Boot Production Readiness

Use this skill to review a Spring Boot service before production traffic. Check the operating contract, not only application features.

## Review checklist

1. **Configuration and secrets**
   - Required values are validated at startup; production fails clearly when something is missing.
   - Secrets come from a secret store or environment injection, never committed profiles.
   - Defaults are safe for local development.
2. **Actuator exposure**
   - Expose only health and the metrics endpoint the monitoring stack uses.
   - Keep `/actuator` away from anonymous public access: network policy, separate management port, or Spring Security.
   - Hide health details from unauthenticated callers (`show-details: when-authorized` or `never`).
   - Never publish environment, heap dump, thread dump, or config properties publicly.
3. **Health probes**
   - Enable `management.endpoint.health.probes.enabled=true`.
   - Use `/actuator/health/liveness` for restart decisions and `/actuator/health/readiness` for traffic-routing decisions.
   - Do not put shared downstream dependencies in liveness; a database hiccup should not restart every instance.
   - Keep custom health checks short, bounded, and cheap.
4. **Graceful shutdown**
   - Set `server.shutdown=graceful` and a realistic `spring.lifecycle.timeout-per-shutdown-phase`.
   - Confirm the platform drains traffic before killing the process.
5. **Timeouts and failure handling**
   - Set HTTP client connect/read timeouts, connection pool limits, and server timeouts.
   - Bound waits on downstream calls; avoid unbounded retries.
   - Return stable error bodies without stack traces or internal class names.
6. **Logs, errors, and metrics**
   - Log to standard output, include trace/correlation context, and never log secrets or personal data.
   - Set `server.error.include-stacktrace=never`, `include-message=never` for public APIs unless reviewed.
   - Export request rate, error rate, latency, pool saturation, JVM memory/GC, and dependency health to monitoring.
   - Alerts must have an owner and a runbook.
7. **Release pipeline**
   - Run `mvn -B clean verify` (or Gradle equivalent) in CI.
   - Generate and archive a CycloneDX SBOM next to the jar or container image.
   - Build once and promote the tested artifact; tag images with immutable identifiers such as the commit SHA.
   - Rehearse rollback and dependency failure scenarios before launch.

## Guardrails

- Do not claim a service is secure because health checks pass.
- Verify property names against the Spring Boot version in use; defaults and modules vary.
- Do not invent benchmark results or incident history.
- Distinguish operational readiness from application security, which also needs authentication, authorization, and dependency monitoring.

## References

- Spring Boot Actuator endpoints: https://docs.spring.io/spring-boot/reference/actuator/endpoints.html
- Kubernetes probes: https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/
- Checklist: https://shahriarrabbani.de/blog/spring-boot-production-readiness-checklist
- Health checks guide: https://shahriarrabbani.de/blog/spring-boot-actuator-health-checks
