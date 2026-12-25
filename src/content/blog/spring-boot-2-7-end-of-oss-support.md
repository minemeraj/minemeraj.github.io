---
title: "Spring Boot 2.7 End of Life: A Realistic Path to 3.5 and 4.x"
meta_title: "Spring Boot 2.7 End of Life: Staged Path to 4.x"
description: "Spring Boot 2.7 end of life arrived on 2023-06-30. Verified support dates and a staged path from 2.7 through 3.0, 3.5 and 4.x."
date: 2026-12-25T07:00:00Z
updated: 2026-12-25T07:00:00Z
image: "/images/tutorial-spring-boot-2-7-eol.svg"
categories: ["Java & Spring Boot"]
author: "Shahriar Robbani"
tags: ["spring-boot", "spring-boot-2.7", "migration", "security"]
keywords:
  - "spring boot 2.7 end of life"
  - "spring boot 2.7 end of oss support"
  - "spring boot 2.7 to 4 upgrade path"
  - "spring boot 3.0 migration"
  - "spring boot 4 migration"
draft: false
faqs:
  - question: "When did Spring Boot 2.7 reach end of life?"
    answer: "Open-source support for Spring Boot 2.7 ended on 2023-06-30, according to Spring's published support data. The final OSS patch was 2.7.18, released in November 2023. Spring lists commercial support for 2.7.x until 2029-06-30."
  - question: "Can a team jump directly from Spring Boot 2.7 to 4.x?"
    answer: "It can work for a small application, but that jump combines Java 17, Jakarta EE, Spring Framework 7, Spring Security 7, Hibernate 7 and Jackson 3 changes in one release. A 3.0.x and then 3.5.x baseline separates the failures so each can be tested."
  - question: "Is Spring Boot 3.5 still supported for free?"
    answer: "No. OSS support for Spring Boot 3.5 ended on 2026-06-30. Use 3.5.16 as a migration baseline, not as a long-term OSS destination. Spring lists commercial support for 3.5.x until 2032-06-30."
  - question: "Which Java version should we choose for Spring Boot 4?"
    answer: "Spring Boot 4 requires Java 17 or later. Spring's 4.1 and 4.2 system requirements list compatibility up to Java 27. Java 21 is a sensible LTS baseline when your libraries support it, and Java 25 is supported by Spring Boot 3.5 and later 4.x lines."
  - question: "Which Spring Boot version should be the production target in December 2026?"
    answer: "Target 4.1.x or 4.2.x. OSS support for Spring Boot 4.0 ends on 2026-12-31, while 4.1.x runs to 2027-07-31 and 4.2.x to 2027-12-31. Treat 4.0 as a gate on the way to one of those lines."
---

> **TL;DR:** Spring Boot 2.7 left OSS support on 2023-06-30, and 2.7.18 was the final open-source patch. Jumping from 2.7 straight to 4.x stacks Java, Jakarta EE, Spring Security, Hibernate and Jackson breaking changes into one release. Move in stages instead: 2.7.18, a 3.0.x baseline, 3.5.x, 4.0.x as a gate, then 4.1.x or 4.2.x as the production target.

Spring Boot 2.7 end of life is already history. The line has been outside OSS support since 30 June 2023, and every 3.x line is now past its OSS end date too. Teams still on 2.7 keep applications running, but receive no further open-source maintenance patches.

If the jump to Spring Boot 3 or 4 looks too large, waiting does not shrink it; the order of the migration is still yours to choose. This guide uses Spring's published support data, migration guides and system requirements, checked on 2026-12-25, to lay out a staged path from 2.7 to a supported 4.x line. Snippets come from official documentation and were not executed against an application.

## Spring Boot 2.7 end of life: verified support status

Spring Boot 2.7 reached the end of its OSS support on 2023-06-30. The final OSS patch, 2.7.18, was published on 23 November 2023. The [release announcement](https://spring.io/blog/2023/11/23/spring-boot-2-7-18-available-now) describes it as the end of open-source support for Spring Boot 2.x and points teams not ready to upgrade to commercial support.

| Generation | Latest OSS patch | OSS support ended | Commercial support ends |
| --- | --- | --- | --- |
| 2.7.x | 2.7.18 | 2023-06-30 | 2029-06-30 |
| 3.5.x | 3.5.16 | 2026-06-30 | 2032-06-30 |
| 4.0.x | 4.0.11 | 2026-12-31 | 2027-12-31 |
| 4.1.x | 4.1.4 | 2027-07-31 | 2028-07-31 |
| 4.2.x | 4.2.1 | 2027-12-31 | 2028-12-31 |

Source: Spring Boot generations data at [api.spring.io](https://api.spring.io/projects/spring-boot/generations), linked from the [Spring Boot support page](https://spring.io/projects/spring-boot#support), as of 2026-12-25. Dates are Spring's published support dates; recheck them before planning budget.

- Lines 3.0 to 3.4 are also past OSS support, so no 3.x release is a free long-term destination.
- Spring Boot 4.0.x OSS support ends on 2026-12-31, six days after this snapshot. 4.0 is a gate, not a final stop.
- Commercial support is sold by Spring (Broadcom) under its own terms. It is not offered by this site and does not reduce the migration work.
- Spring's support policy notes that third-party libraries can have shorter support than the Spring Boot line you run.

## Why jumping from 2.7 straight to 4.x is risky

A direct 2.7 to 4.x jump crosses two major Spring generations at once. Combined, they remove the signal you need when a test fails.

| Area | 2.7.18 baseline | 4.x baseline | Main change |
| --- | --- | --- | --- |
| Java | Java 8 minimum; supports up to Java 21 | Java 17 minimum; 4.1 and 4.2 list up to Java 27 | Runtime, build images, agents, libraries |
| EE platform | `javax.*`; Servlet 4.0 containers | `jakarta.*`; Jakarta EE 11, Servlet 6.1 | Imports, coordinates, external containers |
| Spring Framework | 5.3.31 | 7.x; 4.2 requires 7.1.0 | Removed APIs and changed defaults |
| Spring Security | 5.7.11 | 7.x | Adapter removed, new request matchers and lambda DSL |
| Persistence | Hibernate 5.6.15 | Hibernate 7.2 | Group ID, identifier generation, query behavior |
| JSON | Jackson 2.13 | Jackson 3.0 | `tools.jackson` packages, mapper beans, customizers |
| Build and tests | `spring.factories`; `@MockBean`, `@SpyBean` | `AutoConfiguration.imports`; `@MockitoBean`, `@MockitoSpyBean` | Starter reconciliation, test rewrites, explicit MockMvc setup |

- **Diagnosis blurs.** A failure can come from the JDK, Jakarta, Security, Hibernate or Jackson; fixing one exposes the next.
- **Removed features surface late.** Spring Boot 4.0 drops Undertow, Spock integration, embedded launch scripts and direct Spring Session Hazelcast or MongoDB support.
- **Review stops scaling.** One pull request touching builds, imports, security, JPA, JSON and tests is hard to approve with confidence.
- **Rollback gets expensive.** The longer the branch diverges, the harder returning to 2.7.18 becomes.

## A realistic staged path from 2.7 to 4.x

This sequence separates breaking changes by generation and follows Spring's migration guides and the Spring team's advice to upgrade in phases.

```mermaid
flowchart TD
  A["Start: Spring Boot 2.7.x"] --> B["Step 1: 2.7.18 baseline, inventory javax imports, security config, JPA queries and tests"]
  B --> C["Step 2: 3.0.x baseline on Java 17 or 21, jakarta imports, Security 6, Hibernate 6.1"]
  C --> D{"Build, tests and staging pass?"}
  D -->|"No"| E["Fix on branch, keep the 2.7.18 artifact deployable"]
  E --> C
  D -->|"Yes"| F["Step 3: latest 3.5.x, remove deprecations, verify tests"]
  F --> G["Step 4: 4.0.x gate, modular starters, Jackson 3, Security 7, tests"]
  G --> H{"All gates pass?"}
  H -->|"No"| I["Fix or roll back, 4.0 OSS ends 2026-12-31"]
  I --> G
  H -->|"Yes"| J["Step 5: 4.1.x or 4.2.x production target"]
  J --> K["Canary release and post-release monitoring"]
```

### Step 1: Freeze a 2.7.18 baseline

Run production on 2.7.18, confirm a reproducible build and record a green test baseline. Inventory `javax.*` imports, security configuration, JPA queries, Jackson customizations, external containers and unmanaged libraries. That inventory sizes every later stage.

### Step 2: Start the 3.0.x baseline

Set the parent to 3.0.x (3.0.13 was the final OSS patch), compile on Java 17 or 21, and move `javax` imports to `jakarta`. Add `spring-boot-properties-migrator` at runtime to find renamed properties, then remove it. Replace `WebSecurityConfigurerAdapter` with a `SecurityFilterChain` bean, and test Hibernate 6.1 queries, identifiers and schema validation against your database. The [Spring Boot 3.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide) is the reference.

### Step 3: Stabilize on 3.5.x

Move to 3.5.16, remove the migrator, clear deprecation warnings and add regression tests around changed behavior. Spring's 4.0 guide starts from the latest 3.5.x because 4.0 deletes APIs deprecated there. Treat 3.5.x as a stabilization point; its OSS support ended on 2026-06-30.

### Step 4: Pass the 4.0.x gate

Apply the [Spring Boot 4.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide): modular starters, Jackson 3, Spring Security 7, new test annotations and Jakarta EE 11. The [Spring Boot 4 migration checklist](/blog/spring-boot-4-migration-checklist) lists the concrete edits. Plan the next line now, because 4.0.x OSS support ends on 2026-12-31.

### Step 5: Land on 4.1.x or 4.2.x

Target 4.1.x or 4.2.x, whose OSS support ends on 2027-07-31 and 2027-12-31. Keep the 3.5.x artifact deployable until the new line passes a canary. Spring Boot 4.2 deprecates `RestTemplate` and `TestRestTemplate` in favor of `RestClient` and `RestTestClient`, so write new client code against the newer APIs.

OpenRewrite's rewrite-spring module publishes one upgrade recipe per version, from `org.openrewrite.java.spring.boot3.UpgradeSpringBoot_3_0` through `UpgradeSpringBoot_3_5` to `org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0`. Recipes edit build files and known code patterns, not runtime behavior. The [OpenRewrite and AI Spring Boot upgrade workflow](/blog/openrewrite-ai-spring-boot-upgrade) covers dry-run and review.

## Java 17, 21 or 25, and the code changes per stage

Handle each change at the stage where it appears.

### Choose the Java baseline deliberately

- 2.7.18 requires Java 8 and is compatible up to Java 21.
- 3.0.13 requires Java 17 and is compatible up to Java 21.
- 3.5.16 requires Java 17 and is compatible up to Java 25.
- 4.0, 4.1 and 4.2 require Java 17; the 4.x system requirements list compatibility up to Java 27.

Java 21 is a pragmatic 3.0 baseline because 3.0.13 supports it, avoiding another JDK change at 3.5 or 4.x. Java 25 fits teams passing through 3.5.16 to 4.x. If you still run Java 11, move 2.7.18 to JDK 17 or 21 as a separate change first; it supports both, which keeps JDK issues apart from Jakarta issues.

### Rewrite javax to jakarta with the coordinates

Spring Boot 3.0 uses Jakarta EE 10 (Servlet 6.0, JPA 3.1); Spring Boot 4.0 uses Jakarta EE 11 and Servlet 6.1. Jakarta EE packages move from `javax.*` to `jakarta.*`, and coordinates change too: `javax.servlet:javax.servlet-api` becomes `jakarta.servlet:jakarta.servlet-api`. JDK packages such as `javax.sql` and `javax.crypto` are not Jakarta EE packages and stay unchanged. The [Spring Boot 3.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide) points to OpenRewrite's javax-to-jakarta recipe and IDE migration tools, and warns that old Java EE dependencies can arrive transitively. Libraries exposing `javax.servlet` or `javax.persistence` types need a Jakarta-compatible release before the 3.0 build compiles.

```xml
<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>3.0.13</version>
  <relativePath/>
</parent>

<properties>
  <java.version>17</java.version>
</properties>
```

Minimal Maven baseline for 3.0.x with the final OSS patch and Java 17. Set `java.version` to 21 for an LTS baseline.

### Move Spring Security to component configuration

Spring Boot 2.7.18 manages Spring Security 5.7.11; Spring Boot 3.0 moves to Security 6.0, and Spring Boot 4.0 to 7.0. Security 6 removes `WebSecurityConfigurerAdapter`, so configuration becomes a `SecurityFilterChain` bean with `authorizeHttpRequests` and `requestMatchers`. Compile with `-parameters` if method security annotations use parameter names. Security 6.5, the final 6.x release, adds preparation steps for 7.0.

```java
@Bean
public SecurityFilterChain web(HttpSecurity http) throws Exception {
    http
        .authorizeHttpRequests((authorize) -> authorize
            .requestMatchers("/endpoint").hasAuthority("USER")
            .anyRequest().authenticated()
        );
    return http.build();
}
```

Condensed from the Spring Security reference. Check every path rule, CSRF setting, login flow and resource-server rule against your tests, including rules that lived only in the removed adapter.

### Validate persistence on Hibernate 6 and 7

Spring Boot 3.0 uses Hibernate 6.1 and moves dependencies to the `org.hibernate.orm` group ID; `spring.jpa.hibernate.use-new-id-generator-mappings` is removed. Spring Boot 4.0 uses Hibernate 7.2 and replaces `hibernate-jpamodelgen` with `hibernate-processor`. Compilation catches some of this; query behavior, identifier generation and schema validation only show up against a database, so run repository, JPQL, native-query and migration tests on production database versions.

### Prepare for Spring Boot 4 APIs

Spring Boot 4.0 modularizes the codebase: modules use `spring-boot-<technology>` and starters `spring-boot-starter-<technology>`, with `spring-boot-starter-webmvc` replacing `spring-boot-starter-web`. Jackson 3 becomes the preferred JSON library (`tools.jackson` packages; annotations stay under `com.fasterxml.jackson.annotation`), and `spring-boot-jackson2` is only a deprecated bridge. In tests, `@MockitoBean` and `@MockitoSpyBean` replace the removed `@MockBean` and `@SpyBean`, and `@SpringBootTest` no longer supplies `MockMvc` or `TestRestTemplate` automatically. The [Spring Boot 4 migration checklist](/blog/spring-boot-4-migration-checklist) covers the details.

## Gates, scope and risk drivers

Each stage ends with one question: does the deployable artifact pass these gates? Record the result for every stage; evidence turns an upgrade branch into a release decision.

1. **Build and dependency gate.** A clean build passes on the chosen JDK, with the Boot BOM, build plugins and unmanaged dependencies aligned. Review dependency convergence and vulnerability scan results, not just generate them.
2. **Configuration gate.** Startup shows no properties-migrator diagnostics, the migrator is gone from release dependencies, and staging starts from real configuration sources.
3. **Security gate.** Request rules, method security, CSRF, sessions and OAuth2 or SAML flows pass automated tests and a manual diff review.
4. **Data gate.** Schema validation, migrations and representative queries pass on production-like databases, and identifier generation behaves as expected.
5. **Runtime gate.** Health and readiness, logs, metrics and traces look right in staging. A canary watches error rate and latency before full rollout.
6. **Evidence and rollback gate.** The release record holds test reports, the approved diff, dependency and vulnerability scan output, and the previous supported artifact kept deployable for rollback.

If your release evidence needs SBOM and vulnerability data, the [CRA vulnerability readiness demo](/blog/cra-vulnerability-readiness-demo) shows a reproducible CycloneDX and OSV-Scanner workflow.

Scope the migration from risk drivers rather than line count:

- How widely `javax.*` appears in your code and in third-party libraries.
- Custom security: multiple filter chains, method security, OAuth2, SAML or sessions.
- Complex persistence: native SQL, custom types, second-level cache, multiple databases, generated identifiers.
- Dependencies outside Spring Boot's management, such as a Spring Cloud release train; find a compatible version first.
- Deployment: smart containers, embedded Undertow, WAR on external Tomcat, GraalVM native images or Java agents.
- Test estate: how many tests start a Spring context, and how long the suite takes.

Teams that cannot migrate immediately should check Spring's commercial support directly. Current data lists 2.7.x until 2029-06-30 and 3.5.x until 2032-06-30. That support comes from Spring (Broadcom) under its own contract; it is not offered by this site and buys time, not a smaller upgrade.

If you need help sizing the stages, reviewing an upgrade plan or setting up release gates for a 2.7 or early 3.x estate, [Spring Boot and Java consulting](/consulting) is available.

## References

- [Spring Boot project support](https://spring.io/projects/spring-boot#support) and [Spring Boot generations API](https://api.spring.io/projects/spring-boot/generations), Spring, data as of 2026-12-25.
- [Spring Boot 2.7.18 available now](https://spring.io/blog/2023/11/23/spring-boot-2-7-18-available-now), Spring Blog, 2023-11-23.
- [Spring Boot 3.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.0-Migration-Guide), [Spring Boot 4.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide), [Spring Boot 3.5 Release Notes](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-3.5-Release-Notes) and [Spring Boot 4.0 Release Notes](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Release-Notes), spring-projects/spring-boot wiki, accessed 2026-12-25.
- Spring Boot system requirements: [2.7.18](https://docs.spring.io/spring-boot/docs/2.7.18/reference/html/getting-started.html), [3.0.13](https://docs.spring.io/spring-boot/docs/3.0.13/reference/html/getting-started.html), [3.5](https://docs.spring.io/spring-boot/3.5/system-requirements.html), [4.0](https://docs.spring.io/spring-boot/4.0/system-requirements.html), [4.1](https://docs.spring.io/spring-boot/4.1/system-requirements.html), [4.2](https://docs.spring.io/spring-boot/4.2/system-requirements.html), accessed 2026-12-25.
- Release posts: [Spring Boot 3.5.0](https://spring.io/blog/2025/05/22/spring-boot-3-5-0-available-now), [4.0.0](https://spring.io/blog/2025/11/20/spring-boot-4-0-0-available-now), [4.1.0](https://spring.io/blog/2026/06/10/spring-boot-4), [4.2.0](https://spring.io/blog/2026/11/19/spring-boot-4-2-0-available-now), Spring Blog.
- [Spring Security 6 migration](https://docs.spring.io/spring-security/reference/6.5/migration/index.html), [Spring Security 7 migration](https://docs.spring.io/spring-security/reference/7.0/migration/index.html) and [Authorize HTTP Requests](https://docs.spring.io/spring-security/reference/6.5/servlet/authorization/authorize-http-requests.html), Spring Security reference, accessed 2026-12-25.
- [Hibernate ORM 6.1 migration guide](https://docs.jboss.org/hibernate/orm/6.1/migration-guide/migration-guide.html), linked from the Spring Boot 3.0 Migration Guide.
- [OpenRewrite rewrite-spring recipes](https://github.com/openrewrite/rewrite-spring#spring-boot-upgrade-recipes), OpenRewrite on GitHub, accessed 2026-12-25.
- [Spring support policy](https://spring.io/support-policy), Spring, accessed 2026-12-25, and [Updates to Spring Support Policy](https://spring.io/blog/2025/02/13/support-policy-updates), Spring Blog, 2025-02-13.
