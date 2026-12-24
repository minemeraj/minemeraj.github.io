---
title: "Spring Boot Actuator Health Checks for Production"
meta_title: "Spring Boot Actuator Health Checks Guide"
description: "Enable liveness and readiness probes, expose Actuator health safely, and learn what health indicators do and do not tell you in a Spring Boot service."
date: 2026-12-15T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/tutorial-actuator-health.svg"
categories: ["Java & Spring Boot", "Software Supply Chain Security"]
author: "Shahriar Robbani"
tags: ["spring-boot", "spring-boot-actuator", "health-checks", "production"]
keywords:
  - "spring boot actuator health checks"
  - "spring boot actuator health check endpoint"
  - "spring boot liveness readiness probe"
  - "spring boot custom health indicator"
draft: false
faqs:
  - question: "What is the Spring Boot Actuator health endpoint?"
    answer: "It is an HTTP endpoint exposed by Spring Boot Actuator, usually at /actuator/health, that aggregates the status of registered health indicators. With probes enabled, /actuator/health/liveness and /actuator/health/readiness provide separate answers for restart and traffic-routing decisions."
  - question: "What is the difference between liveness and readiness?"
    answer: "Liveness answers whether the process should be restarted. Readiness answers whether the instance should receive traffic. A temporary downstream outage should normally make an instance not ready, while a deadlocked process should fail liveness."
  - question: "Should I include database checks in the liveness probe?"
    answer: "Usually no. If every instance fails liveness when the database is down, the orchestrator restarts all instances without fixing the database. Put shared dependency problems in readiness, alerting, or a dedicated indicator that matches your operational design."
  - question: "How do I hide health details in production?"
    answer: "Set management.endpoint.health.show-details=when-authorized and secure the endpoint. For public or unauthenticated probe callers, return only the aggregate status rather than component names and error details."
  - question: "Can readiness fail while liveness stays healthy?"
    answer: "Yes. A temporary dependency problem should normally fail readiness so the instance stops receiving traffic while liveness stays healthy. If liveness fails too, the orchestrator restarts healthy processes without fixing the dependency."
---

> **TL;DR:** Spring Boot Actuator health checks expose a standard endpoint for liveness and readiness decisions. Liveness asks whether a process should be restarted; readiness asks whether an instance should receive traffic. Expose only the endpoints you need, restrict detail access, and test probes before production.

Spring Boot Actuator health checks give your platform a standard way to ask whether a service is alive and whether it should receive traffic. Add `spring-boot-starter-actuator`, enable probes, expose the health endpoint, and keep detailed health information away from anonymous callers.

That is the baseline. The details are where production incidents hide, especially when a team wires one health endpoint into every decision.

## Enable Actuator and probes

If Actuator is not already on the classpath, add it:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

Then configure the health endpoint:

```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics
  endpoint:
    health:
      probes:
        enabled: true
      show-details: when-authorized
```

The key setting is `management.endpoint.health.probes.enabled=true`. Spring Boot then exposes two dedicated health groups:

- `GET /actuator/health/liveness`
- `GET /actuator/health/readiness`

The general `GET /actuator/health` endpoint still exists. You can also create custom groups if your platform needs a different aggregation.

A quick local check:

```bash
curl -s http://localhost:8080/actuator/health/liveness
curl -s http://localhost:8080/actuator/health/readiness
```

By default, probe responses stay intentionally terse, which is exactly what a public probe endpoint should do.

## Liveness vs readiness: two different decisions

The distinction is operational, not cosmetic.

| Question | Endpoint | Who uses it | Typical failure response |
| --- | --- | --- | --- |
| Should this process be restarted? | `/actuator/health/liveness` | Kubernetes liveness probe, process supervisor | Kill and restart the instance |
| Should this instance receive traffic? | `/actuator/health/readiness` | Kubernetes readiness probe, load balancer | Remove the instance from rotation |
| What is the overall status? | `/actuator/health` | Dashboards, internal checks | Alert or investigate |

Readiness can fail temporarily without restarting anything. Liveness should fail only when a restart is a sensible remedy.

That is why liveness checks are deliberately small. The default liveness group primarily reflects the application's internal liveness state. Readiness can include additional health contributors, depending on how you configure groups.

## Designing and exposing health checks

### A safe custom health indicator

Sometimes you do want a dependency check in readiness. For example, an application that cannot serve requests without a local model or a required internal service might mark itself not ready when that dependency is unavailable.

Implement `HealthIndicator`:

```java
import org.springframework.boot.health.contributor.Health;
import org.springframework.boot.health.contributor.HealthIndicator;
import org.springframework.stereotype.Component;

@Component("dependencyTracker")
public class DependencyTrackerHealthIndicator implements HealthIndicator {

    private final DependencyTrackerClient client;

    public DependencyTrackerHealthIndicator(DependencyTrackerClient client) {
        this.client = client;
    }

    @Override
    public Health health() {
        try {
            boolean reachable = client.ping();
            if (reachable) {
                return Health.up()
                        .withDetail("service", "dependency-track")
                        .build();
            }
            return Health.down()
                    .withDetail("service", "dependency-track")
                    .build();
        } catch (Exception exception) {
            return Health.down(exception)
                    .withDetail("service", "dependency-track")
                    .build();
        }
    }
}
```

`DependencyTrackerClient` is your small client wrapper. Keep its timeout short; a health check that waits thirty seconds is an outage amplifier.

Then place the indicator in the group where it belongs. For example, to include it in readiness only:

```yaml
management:
  endpoint:
    health:
      group:
        readiness:
          include: readinessState,dependencyTracker
        liveness:
          include: livenessState
```

Confirm the property names against the Spring Boot version you use, then test both endpoints while stopping and starting the dependency. A readiness endpoint that never changes is not doing anything useful.

### Don't put every dependency in liveness

A common production failure looks like this:

1. The shared database has a brief hiccup.
2. Every service instance marks itself unhealthy.
3. The orchestrator restarts every instance because the liveness probe fails.
4. The restarts create more load and lengthen the outage.

Shared dependency problems usually belong in readiness, alerting, or a circuit breaker, not in liveness. Ask what a restart would actually fix.

Also avoid:

- **Expensive checks:** full database queries or remote calls on every probe.
- **Cascading checks:** several layers each calling each other's health endpoints.
- **Secret leakage:** detailed error messages or connection strings in an anonymous response.
- **Unbounded work:** health checks without timeouts that pile up under load.

### Restrict access to health details

`show-details: when-authorized` returns details only to callers Spring Security considers authorized. Without security configured, treat the endpoint as public and keep details hidden. If only a load balancer should call the endpoint, restrict it with network policy or expose Actuator on a separate management port:

```yaml
management:
  server:
    port: 8081
```

That is a useful default on virtual machines and container networks where the management port is not published publicly. In Kubernetes, bind the management port to the pod and probe it locally.

### What Actuator health does not tell you

Actuator health is a liveness and readiness signal for infrastructure. It is not a full observability strategy:

- It does not replace request rate, error rate, and latency metrics.
- It does not prove a service is functioning correctly for users.
- It does not validate business invariants.
- It does not detect all dependency failures if indicators are not registered.
- It does not replace logs, traces, or alerts.

Pair health checks with useful metrics and logs. A healthy process can still be returning errors to every customer.

## Test the probes before production

Add three simple tests to your pre-launch routine:

1. Start the app and confirm liveness and readiness return `UP`.
2. Make a required dependency unavailable and confirm readiness changes as designed.
3. Trigger a graceful shutdown and confirm the platform stops routing traffic while in-flight work finishes.

If you use Kubernetes, check that `initialDelaySeconds`, `periodSeconds`, `timeoutSeconds`, and `failureThreshold` fit your real startup time. Too-aggressive liveness probes cause restart loops during normal JVM warm-up or slow database migrations.

## Related reading

- [Spring Boot Production Readiness Checklist](/blog/spring-boot-production-readiness-checklist)
- [Spring Boot CI with GitHub Actions That Publishes an SBOM](/blog/spring-boot-github-actions-sbom)
- [Spring Boot in Production topic hub](/topics/spring-boot)

For focused help applying this workflow, see [consulting](/consulting).

## References

- [Spring Boot Actuator endpoints](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html)
- [Spring Boot health groups and probes](https://docs.spring.io/spring-boot/reference/actuator/observability.html)
- [Kubernetes liveness, readiness, and startup probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/)
