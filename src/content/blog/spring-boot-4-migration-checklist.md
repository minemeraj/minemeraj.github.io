---
title: "Spring Boot 3.5 to 4.x Migration Guide: Production Checklist"
meta_title: "Spring Boot 4 Migration Guide: 3.5 to 4.x Checklist"
description: "Verified Spring Boot 4 migration guide from 3.5 to 4.x: Java baseline, modular starters, Jackson 3, tests, property migrator and release gates."
date: 2026-12-25T07:00:00Z
updated: 2026-12-25T07:00:00Z
image: "/images/tutorial-spring-boot-4-migration.svg"
categories: ["Java & Spring Boot"]
author: "Shahriar Robbani"
tags: ["spring-boot", "spring-boot-4", "migration", "java"]
keywords:
  - "spring boot 4 migration guide"
  - "spring boot 3.5 to 4 migration"
  - "spring boot 4 breaking changes"
  - "spring boot 4 jackson 3"
  - "spring boot 4 mockitobean"
draft: false
faqs:
  - question: "Which Java version does Spring Boot 4 require?"
    answer: "Spring Boot 4 requires Java 17 or later, and the migration guide encourages the latest LTS release. The Spring Boot 4.2 system requirements list compatibility up to Java 27. GraalVM native images require GraalVM 25 or later."
  - question: "Is Jackson 2 still supported in Spring Boot 4?"
    answer: "Jackson 3 is the preferred JSON library in Spring Boot 4, and Jackson 2 dependency management remains for libraries that need it. The spring-boot-jackson2 module is a deprecated stop-gap, not a long-term target, so plan the Jackson 3 migration."
  - question: "Was JUnit 4 removed in Spring Boot 4?"
    answer: "No. The Spring Boot 4.1 testing documentation states that JUnit 4 tests can run through the JUnit Vintage engine, which JUnit marks as a temporary migration aid. New and migrated tests should use JUnit Jupiter."
  - question: "What replaces @MockBean and @SpyBean in Spring Boot 4?"
    answer: "Use @MockitoBean and @MockitoSpyBean from Spring Framework. They work on test class fields but not in @Configuration classes. For shared mocks, declare the annotations on the test class or on a custom composed annotation."
  - question: "Do I have to leave Spring Boot 3.5 immediately?"
    answer: "Spring Boot 3.5 OSS support ended on 2026-06-30, so the line no longer receives free OSS maintenance releases. Spring Boot 4.0 OSS support ends on 2026-12-31, which makes 4.1.x or 4.2.x the better target for a longer support window."
---

> **TL;DR:** This Spring Boot 4 migration guide covers the move from 3.5 to 4.x in the order that keeps a production service recoverable. Start from the latest 3.5.x release, set the Java 17 baseline, switch to modular starters, migrate Jackson 3 and test annotations, then pass build, serialization and staging gates before release. Spring Boot 3.5 OSS support ended on 2026-06-30, so treat the upgrade as planned maintenance.

Spring Boot 4 is a generation change, not a patch-level bump. It moves to Spring Framework 7, Jakarta EE 11, Jackson 3 and a modular codebase. Most applications can still migrate with dependency edits, package import fixes and test updates. The work grows when you maintain custom starters, override managed dependencies or rely on removed features.

This guide uses the official Spring Boot 4.0 migration guide, release notes, reference documentation and project support page checked on 2026-12-25. Version-sensitive snippets come from those sources and must be validated in your project. No Java or Maven toolchain was used to execute them here.

## What Spring Boot 4 changes for a 3.5 application

Spring Boot 4.0 is the first release built on Spring Framework 7 and Jakarta EE 11. It requires Java 17 or later, keeps Jackson 2 only as a compatibility path and replaces the monolithic auto-configuration jar with focused modules. The baseline is defined in the [Spring Boot 4.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide) and the [System Requirements](https://docs.spring.io/spring-boot/system-requirements.html) page.

| Requirement | Spring Boot 4.x baseline |
| --- | --- |
| Java | 17 minimum; latest LTS encouraged; 4.2 documentation lists compatibility up to Java 27 |
| Spring Framework | 7.x; Spring Boot 4.2 requires Spring Framework 7.1.0 or later |
| Build tools | Maven 3.6.3 or later; Gradle 8.14 or later, or Gradle 9.x |
| Servlet containers | Servlet 6.1 baseline; embedded Tomcat 11.0.x or Jetty 12.1.x |
| GraalVM native image | GraalVM 25 or later with Native Build Tools 1.1.18 or later |

Support status decides how much runway the upgrade buys. The dates below come from the [Spring Boot project support page](https://spring.io/projects/spring-boot#support), as of 2026-12-25.

| Generation | Latest OSS release | OSS support ends |
| --- | --- | --- |
| 2.7.x | 2.7.18 | 2023-06-30 |
| 3.5.x | 3.5.16 | 2026-06-30 |
| 4.0.x | 4.0.11 | 2026-12-31 |
| 4.1.x | 4.1.4 | 2027-07-31 |
| 4.2.x | 4.2.1 | 2027-12-31 |

Two conclusions follow. A 3.5 application is already outside OSS support. A 4.0 target expires within days of this article, so production teams should plan to reach 4.1.x or 4.2.x. If you are still on 2.7, first read [Spring Boot 2.7 end of OSS support](/blog/spring-boot-2-7-end-of-oss-support) and move through a supported 3.x baseline before attempting 4.x.

## Spring Boot 4 migration guide: upgrade order

The official migration guide and the Spring team's modularization walkthrough describe a sequence. Follow it so that each failure has a clear cause.

```mermaid
flowchart TD
  A["Upgrade to latest 3.5.x and remove deprecated API calls"] --> B["Set Java 17+ and Spring Framework 7 baseline"]
  B --> C["Review managed and unmanaged dependencies"]
  C --> D["Switch to modular starters and test starters"]
  D --> E["Add properties migrator and fix configuration"]
  E --> F["Migrate Jackson 2 code and settings to Jackson 3"]
  F --> G["Update tests for MockitoBean, MockMvc and REST clients"]
  G --> H["Run full build and test gates"]
  H --> I{"All gates pass?"}
  I -->|"No"| J["Fix defects or roll back the branch"]
  J --> H
  I -->|"Yes"| K["Remove properties migrator"]
  K --> L["Canary release and monitor"]
  L --> M["Move to latest 4.x maintenance release"]
```

### 1. Prepare on the latest 3.5.x release

Upgrade to the latest 3.5.x patch first. It builds against the most recent dependencies in that line and exposes deprecation warnings before those APIs disappear. Remove calls to methods deprecated in 3.x, because Spring Boot 4 removes them. Review the dependency coordinates for 3.5.x against 4.0.x when you override versions.

### 2. Set the Java and framework baseline

Install and build on Java 17 or later before changing the Spring Boot version. The migration guide encourages the latest LTS release, and Spring Boot 4.0.0 added first-class Java 25 support while keeping Java 17 compatibility. If you manage dependencies directly, move to Spring Framework 7.x, Jakarta EE 11 and a Servlet 6.1 runtime. Undertow is not supported in Spring Boot 4.

### 3. Switch to modular starters

Spring Boot 4 names modules as `spring-boot-<technology>` and starters as `spring-boot-starter-<technology>`. Several starters were renamed or added. Common moves are `spring-boot-starter-web` to `spring-boot-starter-webmvc`, and `spring-boot-starter-aop` to `spring-boot-starter-aspectj`. Flyway and Liquibase now need `spring-boot-starter-flyway` or `spring-boot-starter-liquibase` instead of relying on the third-party jar alone.

Add the matching test starter for each technology under test. Test starters include `spring-boot-starter-test` transitively, so the official tip is to list the test starters for the modules you test. The Spring blog shows this before-and-after for a web application:

```xml
<!-- Before: Spring Boot 3 style -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security</artifactId>
</dependency>
<dependency>
  <groupId>org.flywaydb</groupId>
  <artifactId>flyway-core</artifactId>
</dependency>

<!-- After: Spring Boot 4 style -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-flyway</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-webmvc-test</artifactId>
  <scope>test</scope>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security-test</artifactId>
  <scope>test</scope>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-flyway-test</artifactId>
  <scope>test</scope>
</dependency>
```

If the switch is too large for one release, Spring Boot 4 keeps classic starters: `spring-boot-starter-classic` and `spring-boot-starter-test-classic`. Use them to get the application running and fix package imports, then move to selective starters. Custom starters and shared libraries need a Spring Boot 4 release; the Spring team discourages supporting 3.x and 4.x in the same artifact because module and package names changed.

### 4. Migrate configuration properties

Many properties were renamed or moved. Add `spring-boot-properties-migrator` with runtime scope, start the application, and read the diagnostics it prints. The module analyzes your environment and temporarily maps old properties at runtime. Rename or remove the properties in your configuration files, then delete the migrator dependency before release. Examples from the migration guide and release notes include `spring.dao.exceptiontranslation.enabled` to `spring.persistence.exceptiontranslation.enabled`, `management.tracing.enabled` to `management.tracing.export.enabled`, and `spring.session.redis.*` to `spring.session.data.redis.*`.

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-properties-migrator</artifactId>
  <scope>runtime</scope>
</dependency>
```

### 5. Move from Jackson 2 to Jackson 3

Spring Boot 4 uses Jackson 3 as its preferred JSON library. Jackson 3 uses `tools.jackson` packages, while `jackson-annotations` stays in `com.fasterxml.jackson.annotation`. Spring Boot now auto-configures a `JsonMapper` for JSON and an `XmlMapper` for XML. Defining an `ObjectMapper` bean is no longer enough to replace the JSON mapper; define a `JsonMapper` bean instead.

Rename affected classes: `JsonObjectSerializer` becomes `ObjectValueSerializer`, `JsonValueDeserializer` becomes `ObjectValueDeserializer`, and `Jackson2ObjectMapperBuilderCustomizer` becomes `JsonMapperBuilderCustomizer`. `@JsonComponent` becomes `@JacksonComponent`, and `@JsonMixin` becomes `@JacksonMixin`. Property keys under `spring.jackson.read.*` and `spring.jackson.write.*` move under `spring.jackson.json.read` and `spring.jackson.json.write`. Jackson 3 registers every module found on the classpath; set `spring.jackson.find-and-add-modules=false` to disable that automatic registration. For a gradual change, `spring.jackson.use-jackson2-defaults=true` aligns the auto-configured `JsonMapper` with 3.x defaults. Libraries that still need Jackson 2 can use the deprecated `spring-boot-jackson2` module, and Jersey 4 applications need it to process JSON because Jersey 4 does not yet support Jackson 3. Treat that module as a stop-gap.

### 6. Update tests for Spring Boot 4

Test support changed in several places that break compilation or silently remove beans. Check these items:

- `@MockBean` and `@SpyBean` are removed. Replace them with `@MockitoBean` and `@MockitoSpyBean` from Spring Framework.
- The new annotations work on fields in test classes, but not in `@Configuration` classes. For shared mocks, put `@MockitoBean` on the test class or create a composed annotation.
- `@SpringBootTest` no longer provides `MockMvc`, `WebClient` or `TestRestTemplate` beans. Add `@AutoConfigureMockMvc` for MockMvc. For `TestRestTemplate`, add `@AutoConfigureTestRestTemplate` plus `spring-boot-resttestclient` and `spring-boot-restclient` dependencies; migrating to `RestTestClient` with `@AutoConfigureRestTestClient` is the newer option.
- `MockitoTestExecutionListener` is removed. If `@Mock` or `@Captor` fields stop working, use Mockito's `MockitoExtension`.
- `@PropertyMapping` moved to `org.springframework.boot.test.context`, and its `skip` attribute now uses `PropertyMapping.Skip` from that package.
- Security test annotations such as `@WithMockUser` need `spring-boot-starter-security-test` on the test classpath.

```java
@SpringBootTest
class ApplicationTests {

    @MockitoBean
    private GreetingService greetingService;

    @Test
    void check() {
        // test code
    }
}
```

Spring Boot 4 does not document a hard removal of JUnit 4 test support. The [Spring Boot 4.1 testing documentation](https://docs.spring.io/spring-boot/4.1/reference/testing/index.html) states that JUnit 4 tests can run through JUnit's Vintage engine, added as `org.junit.vintage:junit-vintage-engine` in test scope. JUnit's own migration guide calls Vintage a temporary path, so plan to move tests to JUnit Jupiter instead of standardizing on it.

### 7. Review removed features before the release branch

The migration guide lists removals that have no drop-in replacement. Undertow support is gone. Reactive Pulsar client management and auto-configuration are gone. Embedded launch scripts for fully executable jars are removed, so run the jar with `java -jar` or use another packaging option. Spring Session Hazelcast and Spring Session MongoDB moved to their respective projects. Spock integration is removed. The classic uber-jar loader is removed. If you deploy a WAR to Tomcat, replace `spring-boot-starter-tomcat` with `spring-boot-starter-tomcat-runtime`. If you use Spring Batch with a database, switch from `spring-boot-starter-batch` to `spring-boot-starter-batch-jdbc`; the regular Batch starter now runs without a database.

## Spring Boot 4 breaking-change checklist

Use this table to assign owners before the upgrade branch grows.

| Area | Spring Boot 4 change | Required action |
| --- | --- | --- |
| Language and platform | Java 17 minimum, Spring Framework 7, Jakarta EE 11 | Update JDK, CI images, container base images and managed dependency overrides |
| Starters | Modular starters, renamed `webmvc` and `aspectj` starters, new starters for Flyway, Liquibase and REST clients | Reconcile dependencies against the migration guide starter and module tables |
| Test starters | Each technology has a companion `-test` starter | Add test-scoped starters for the modules under test |
| Jackson | Jackson 3 by default, `JsonMapper` and `XmlMapper` beans, new property names | Update imports, customizers, bean definitions and JSON configuration |
| Tests | `@MockBean` and `@SpyBean` removed, `@SpringBootTest` no longer provides web test beans | Replace annotations, add auto-configure annotations and imports |
| HTTP converters | `HttpMessageConverters` is deprecated; direct `HttpMessageConverter` beans are no longer supported | Declare `ClientHttpMessageConvertersCustomizer` or `ServerHttpMessageConvertersCustomizer` beans |
| Actuator | Liveness and readiness probes are enabled by default; `org.springframework.lang.Nullable` is not accepted for optional endpoint parameters | Review exposed health groups and use `org.jspecify.annotations.Nullable` |
| Persistence | Exception translation property renamed; MongoDB properties moved; Hibernate modules renamed | Update configuration and dependency coordinates |
| Packaging | Optional dependencies excluded from uber jars, launch scripts removed, CycloneDX Gradle plugin 3.0.0 minimum | Update plugin configuration and packaging checks |
| Removed support | Undertow, Pulsar Reactive, embedded launch scripts, Spock, classic loader | Confirm no service depends on them before upgrading |

## Verification gates and optional automation

A migration is complete only when every gate passes on the artifact you will deploy. These gates match the risks introduced by the changes above.

1. **Build gate:** A clean build with the project's Java, Maven or Gradle versions passes with warnings reviewed. Confirm no removed classes or methods remain in custom code or shared libraries.
2. **Configuration gate:** Startup logs contain no properties-migrator diagnostics, and staging starts with the real configuration sources. The migrator is gone from the release dependencies.
3. **Serialization gate:** JSON and XML contract tests compare response bodies against known payloads. Cover dates, enums, null handling and polymorphic types, because Jackson 3 defaults and module discovery can alter output.
4. **Test gate:** Unit, slice and integration tests pass with the new test starters. Check that mocked beans, security annotations and MockMvc setup behave as expected.
5. **Runtime gate:** Actuator health and readiness respond as your platform expects, and logs use the intended charset. A canary deployment watches error rate, latency and startup time before full rollout.
6. **Rollback gate:** Keep the last 3.5.x artifact deployable until the canary passes. After that, stay on the latest maintenance release of your chosen 4.x line.

Automation can reduce the mechanical work. OpenRewrite publishes the recipe [`org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0`](https://docs.openrewrite.org/recipes/java/spring/boot4/upgradespringboot_4_0-community-edition), "Migrate to Spring Boot 4.0", which updates build files and deprecated APIs and chains related Spring Framework and Spring Data migrations. Run it on a branch, review the diff, and send the result through the gates above. The [OpenRewrite and AI Spring Boot upgrade workflow](/blog/openrewrite-ai-spring-boot-upgrade) covers that option in more detail.

## Plan the migration around your risks

The official guidance is clear that migration effort varies by application. Applications that use standard starters mostly need dependency edits, import fixes, Jackson changes and test updates. Custom auto-configuration, direct calls to Boot internals, removed servers and heavy Jackson customization add design work. Budget for those areas first.

Keep these companion guides in the same plan. The [Spring Boot production readiness checklist](/blog/spring-boot-production-readiness-checklist) covers the operational gates that follow a version upgrade. Teams coming from 2.7 should read [Spring Boot 2.7 end of OSS support](/blog/spring-boot-2-7-end-of-oss-support) before choosing a path. If you need help scoping or reviewing the upgrade, [Spring Boot consulting](/consulting) is available.

## References

- [Spring Boot 4.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide), spring-projects/spring-boot wiki, accessed 2026-12-25.
- [Spring Boot 4.0 Release Notes](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Release-Notes), spring-projects/spring-boot wiki, accessed 2026-12-25.
- [Spring Boot System Requirements](https://docs.spring.io/spring-boot/system-requirements.html), Spring Boot 4.2.0 reference, accessed 2026-12-25.
- [Testing: Test Modules and JUnit support](https://docs.spring.io/spring-boot/4.1/reference/testing/index.html), Spring Boot 4.1 reference, accessed 2026-12-25.
- [Spring Boot 4.0.0 available now](https://spring.io/blog/2025/11/20/spring-boot-4-0-0-available-now), Spring Blog, 2025-11-20.
- [Modularizing Spring Boot](https://spring.io/blog/2025/10/28/modularizing-spring-boot), Spring Blog, 2025-10-28.
- [Spring Boot project support](https://spring.io/projects/spring-boot#support), Spring, data as of 2026-12-25.
- [Migrate to Spring Boot 4.0 recipe](https://docs.openrewrite.org/recipes/java/spring/boot4/upgradespringboot_4_0-community-edition), OpenRewrite documentation, accessed 2026-12-25.
- [OpenRewrite recipe source: spring-boot-40.yml](https://github.com/openrewrite/rewrite-spring/blob/main/src/main/resources/META-INF/rewrite/spring-boot-40.yml), openrewrite/rewrite-spring on GitHub, accessed 2026-12-25.
