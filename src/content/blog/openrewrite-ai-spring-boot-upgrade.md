---
title: "Spring Boot Upgrade Using AI and OpenRewrite: 3.5 to 4.x"
meta_title: "Spring Boot Upgrade Using AI and OpenRewrite"
description: "Spring Boot upgrade using AI and OpenRewrite: what the Boot 4 recipe changes, how to dry-run and test it, and where Copilot or Claude skills fit."
date: 2026-12-25T07:00:00Z
updated: 2026-12-25T07:00:00Z
image: "/images/tutorial-openrewrite-ai-upgrade.svg"
categories: ["Java & Spring Boot", "Developer Tools"]
author: "Shahriar Robbani"
tags: ["spring-boot", "openrewrite", "ai-coding", "migration"]
keywords:
  - "spring boot upgrade using ai"
  - "github copilot spring boot upgrade"
  - "spring boot upgrade claude skill"
  - "openrewrite spring boot 4 recipe"
  - "spring boot 3.5 to 4.0 migration"
draft: false
faqs:
  - question: "Can AI assistants upgrade a Spring Boot 3.5 project to 4.x automatically?"
    answer: "No. An assistant can explain errors, propose patches, and review a diff, but it does not prove that the application still builds, passes tests, or behaves the same at runtime. Treat AI output as a draft and let your build, tests, and a human review decide what is merged."
  - question: "What does the OpenRewrite recipe org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0 change?"
    answer: "The recipe composes rules that update Spring Boot build files and dependencies to 4.0.x, migrate properties and deprecated starters, replace removed test annotations such as @MockBean and @SpyBean, add AutoConfigure annotations, and move web server classes. Review the dry-run patch to see which rules matched your project; removed features still need a human decision."
  - question: "Is the OpenRewrite Spring Boot 4 recipe free to use?"
    answer: "Core OpenRewrite and the Maven and Gradle plugins use the Apache 2.0 license, while the recipe catalog showed the Moderne Source Available License for UpgradeSpringBoot_4_0 when checked on 25 December 2026. That license permits running the recipe on your own code but not reselling it. The plugin and recipes resolve through the Code Genome Project repository, which requires an account and download token."
  - question: "How do I use GitHub Copilot or a Claude skill safely for a Spring Boot upgrade?"
    answer: "Run OpenRewrite first, then use the assistant on a scoped task such as explaining a compile error or reviewing the patch. Keep repository instructions and skills under version control, block secrets and production data, and never let the assistant merge or weaken tests. Community upgrade skills are third-party prompts, so inspect them before use."
  - question: "Should I upgrade to Spring Boot 3.5 before moving to 4.x?"
    answer: "Yes. The official Spring Boot 4.0 Migration Guide asks you to upgrade to the latest 3.5.x release first, review deprecated APIs and dependencies, and confirm Java 17 or later plus the Jakarta EE 11 and Spring Framework 7.x baselines. The OpenRewrite recipe also chains through the 3.5 upgrade rules, but a clean 3.5 baseline makes failures easier to isolate."
---

> **TL;DR:** Use OpenRewrite for the repeatable parts of a Spring Boot 3.5 to 4.x upgrade, then use an AI assistant to explain failures, draft small fixes, and review the diff. The recipe `org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0` is deterministic, but it cannot choose replacements for removed features or prove runtime behavior. Your build, tests, and a human review decide what ships.

A Spring Boot upgrade using AI works when each tool gets the job it can do reliably. OpenRewrite applies rule-based edits to build files, configuration, and Java sources. An AI coding assistant reads compiler errors and explains unfamiliar APIs. Neither tool proves that the upgraded service still behaves the same in production.

This guide separates those jobs for a move from Spring Boot 3.5 to 4.x. It covers the official OpenRewrite recipe, its community-edition status, a dry-run workflow, and the review gates that stop an assistant from weakening tests or merging unreviewed changes.

## What the OpenRewrite Spring Boot 4 recipe covers

The OpenRewrite Spring Boot 4 recipe is a deterministic set of rules, not a planner: it rewrites known build entries, starters, properties, and deprecated API calls for the Spring Boot 4.0 baseline.

OpenRewrite's migration engineering guide directs Spring Boot 3.x projects to `org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0` from the `rewrite-spring` module. When checked on 25 December 2026, the recipe catalog described it as "Migrate to Spring Boot 4.0" and listed `org.openrewrite.recipe:rewrite-spring` at version 6.91.0. The documentation URL still ends in `upgradespringboot_4_0-community-edition` and redirects to that catalog entry, but the catalog showed a Moderne Source Available License (MSAL) badge, not Apache 2.0. Pin the recipe version you actually test and confirm the license with your legal or platform team.

The recipe declaration in `rewrite-spring` composes several sub-recipes. Its list includes the Spring Boot 3.5 upgrade chain, JUnit 5 to 6 migration steps, Spring Cloud 2025.1, Spring Framework 7.0, Spring Security 7.0, Spring Boot property migration, replacement of `@MockBean` and `@SpyBean`, web server class relocation, Hibernate 7.1, Testcontainers 2, modular starters, and renamed deprecated starters. The rules are specific. For example, a Spring Boot 3 override of `jackson-bom.version` is renamed to `jackson-2-bom.version`, because in Spring Boot 4 that property controls Jackson 3.

The official Spring Boot 4.0 Migration Guide sets the context no recipe can settle alone:

- Upgrade to the latest 3.5.x release first, then review deprecations and removed APIs.
- Spring Boot 4.0 requires Java 17 or later, a Jakarta EE 11 and Servlet 6.1 baseline, and Spring Framework 7.x.
- Undertow support, Pulsar Reactive, embedded launch scripts, Spock integration, and direct Spring Session Hazelcast or MongoDB support were removed. Each one needs a replacement decision.
- Spring Boot 4 ships a modular design, so dependencies that previously arrived transitively may need explicit starter POMs.

For a fuller account of the release changes, see the [Spring Boot 4 migration checklist](/blog/spring-boot-4-migration-checklist). Teams still on 2.7 should also read why [Spring Boot 2.7 reached the end of OSS support](/blog/spring-boot-2-7-end-of-oss-support) before planning a two-step jump.

### OpenRewrite versus an AI assistant versus manual review

| Task | OpenRewrite recipe | AI assistant | Human review |
| --- | --- | --- | --- |
| Bump Boot, BOM, and plugin versions | Applies deterministic version rules for Maven and Gradle files | Can miss files, invent versions, or mix Spring Cloud releases | Confirms the 4.0.x target and third-party compatibility tables |
| Rename starters, properties, and known APIs | Rewrites covered patterns and emits a patch or change log | Suggests plausible edits that may reference APIs that do not exist | Checks the diff, compiles, and reviews behavior changes |
| Handle a removed feature | Can flag or edit only what its rules cover | May propose an alternative without testing it | Owns the replacement decision and its test plan |
| Resolve third-party dependency conflicts | Some rules exist, such as Spring Cloud, but coverage varies | Helpful for reading error messages, weak on version truth | Verifies versions against vendor documentation |
| Prove the upgrade works | No runtime proof | No runtime proof | Owns green builds, tests, security review, and release evidence |

## Dry run, apply, and verify

The workflow below keeps generation, application, and acceptance in separate steps. Configure the build, preview the patch, apply it on a clean branch, and only then involve an assistant. The repository configuration, plugin goal names, recipe coordinates, and artifact paths come from the official OpenRewrite Maven and Gradle plugin references checked on 25 December 2026. They were not executed for this article because the authoring environment has no JDK or Maven installed, so treat them as a documented verification plan rather than a tested transcript.

```mermaid
flowchart TD
    A["Baseline: Spring Boot 3.5.x, clean branch, tests green"] --> B["Dry run: mvn rewrite:dryRun or gradlew rewriteDryRun"]
    B --> C["Review the generated patch and recipe coverage"]
    C --> D["Apply: mvn rewrite:run or gradlew rewriteRun"]
    D --> E["Build and test: compile, unit tests, integration tests"]
    E -->|Failures| F["AI assistant explains errors and drafts narrow fixes"]
    F --> E
    E -->|Pass| G["Human review: diff, config, security, dependency pins"]
    G --> H["Evidence: green CI, test report, SBOM, approved PR"]
```

### 1. Prepare a clean baseline

Work on a dedicated branch with a clean working tree so every recipe edit appears in `git diff`. Upgrade to the latest 3.5.x release first, confirm JDK 17 or later, and record a passing baseline test run. OpenRewrite resolves plugins and recipes from the Code Genome Project Maven repository (`https://artifacts.codegenomeproject.org/maven`), which requires authentication. Create the download token described in the official quickstart, store it in `settings.xml` or Gradle properties, and keep it out of version control and CI logs.

### 2. Add the plugin and preview the patch

The Maven plugin reference shows version 6.100.0 and `rewrite:dryRun`, which writes a patch to `target/rewrite/rewrite.patch` without changing source files. A minimal configuration looks like this:

```xml
<plugin>
  <groupId>org.openrewrite.maven</groupId>
  <artifactId>rewrite-maven-plugin</artifactId>
  <version>6.100.0</version>
  <configuration>
    <activeRecipes>
      <recipe>org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0</recipe>
    </activeRecipes>
    <failOnDryRunResults>false</failOnDryRunResults>
  </configuration>
  <dependencies>
    <dependency>
      <groupId>org.openrewrite.recipe</groupId>
      <artifactId>rewrite-spring</artifactId>
      <version>6.91.0</version>
    </dependency>
  </dependencies>
</plugin>
```

Run the dry run, then inspect the patch before touching source files:

```bash
mvn rewrite:dryRun
git apply --stat target/rewrite/rewrite.patch
```

Gradle uses the `rewriteDryRun` task and writes its patch to `build/reports/rewrite/rewrite.patch`; the Gradle plugin reference covers the required `pluginManagement` repository and `rewrite` configuration. Read the patch for three things: files you expected to change, version changes in the build, and unexpected edits to tests or security configuration. `failOnDryRunResults` can later act as a CI gate, but leave it off while you are still applying the migration.

### 3. Apply and review the recipe changes

Run `mvn rewrite:run` (or `./gradlew rewriteRun` with the plugin configured), then inspect `git diff`. Commit the recipe output separately from any later hand edits. That separation matters: if tests fail after the next step, you can tell whether the recipe or a manual fix caused it. Do not combine recipe output with assistant edits in one large commit.

### 4. Build, test, and fix in small steps

Run a full build and test pass with your normal command, for example `mvn -B clean verify`. Expect compile errors around removed APIs, test context failures, and configuration binding errors. Give an assistant one failing file or one error log at a time. Require a patch that keeps every test enabled and keeps assertion strength at least as strict as before. If a test must change, the pull request should explain why the old expectation no longer matches Spring Boot 4 behavior.

## Spring Boot upgrade using AI: where assistants help after OpenRewrite

Searches for "spring boot upgrade using ai", "github copilot spring boot upgrade", and "spring boot upgrade claude skill" all point to the same practical question: which part of the migration can an assistant carry? The honest answer is explanation, drafting, and review support, not a guarantee.

### What official AI tooling actually offers

GitHub's documentation describes repository custom instructions in `.github/copilot-instructions.md`, path-specific files under `.github/instructions`, and `AGENTS.md` files that guide agents. These instructions shape Copilot's behavior, but they do not verify your migration. Microsoft Learn separately documents GitHub Copilot modernization for Java in the Copilot cloud agent. That setup adds an MCP server and a `modernize-java` custom agent that builds a plan, asks the user to confirm it, runs compile and test validation, scans for CVEs, and produces a summary. The sample agent text on that page tells the agent to use automation tools such as OpenRewrite and verify their output. This is a documented workflow with review points, not a promise that any repository upgrades cleanly.

Claude Code skills are folders with a `SKILL.md` file that Claude loads on demand or when you invoke the skill by name. Project skills live under `.claude/skills/` and can be committed for a team. Searches for a "spring boot upgrade claude skill" return community-maintained skills and posts, not an Anthropic-certified Spring Boot migration engine. Read a community skill as you would read any script that edits your repository: check who maintains it, what commands it runs, whether it pins versions, and whether it can weaken tests. The same rule applies to Copilot instruction files copied from a blog.

### Good tasks for an assistant

- Explain a compiler error or a failing Spring context after the recipe has run.
- Draft a small patch for one file, using only APIs and versions that exist in the upgraded dependency tree.
- Compare the recipe diff against the removal list in the official migration guide.
- Turn test failures into a triage list with file, error, and proposed owner.
- Draft the pull request description, migration log, and rollback notes.

### Tasks that should stay with engineers

- Choosing versions for unmanaged dependencies or deciding how to replace Undertow.
- Rewriting tests by deleting assertions, adding `@Disabled`, or loosening mocks to make a build pass.
- Reading secrets, production configuration, customer data, or private keys.
- Merging pull requests, approving its own output, or deploying to production.
- Signing off that runtime behavior is unchanged.

## Security limits, review gates, and an honest checklist

An AI assistant receives the code and context you send it, under that vendor's terms. Treat that as data sharing, not a local refactor. Use a team-approved assistant and account, check retention and training settings, and keep credentials, tokens, customer data, and production configuration out of prompts. Repository files can also contain untrusted instructions; limit what an agent may run and require human approval for every write or merge. AI output is a suggestion with no security authority.

Common ways a migration goes wrong:

- Starting from an old 3.x release instead of the latest 3.5.x, which mixes unrelated upgrade failures.
- Applying `rewrite:run` on a dirty branch, then being unable to separate recipe output from manual edits.
- Treating a clean dry run as proof of completeness. The patch shows what the rules matched, not what they missed.
- Asking an assistant to "make the tests pass" without constraints, then accepting disabled tests or weaker assertions.
- Committing Code Genome Project tokens or pasting them into a chat.
- Letting a cloud agent open and merge its own pull request, or skipping review because the change came from a migration tool.
- Assuming the recipe covers removed features, custom starters, or internal libraries.

Use this numbered checklist as the review gate:

1. Confirm the project runs the latest 3.5.x release, Java 17 or later, and a green baseline test run.
2. Verify the OpenRewrite recipe version, its current license and the Code Genome Project access before running it.
3. Run `mvn rewrite:dryRun` or `./gradlew rewriteDryRun` and read the full patch.
4. Apply the recipe, commit recipe-only changes, then run compile and tests.
5. Use an assistant only for scoped explanations and small patches; review every line it changes.
6. Check removed features, third-party versions, security configuration, and dependency pins by hand.
7. Confirm every test still runs, assertions were not weakened, and the CI run is green.
8. Save evidence: CI logs, test reports, the dependency diff, and an SBOM before release, then walk through the [Spring Boot production readiness checklist](/blog/spring-boot-production-readiness-checklist).

No reliable public numbers show how much of a migration either tool completes. Results depend on the codebase, custom starters, test quality, and whether third-party libraries already support Spring Boot 4. The recipe is deterministic for the rules it contains; it does not test runtime behavior. An assistant can invent APIs when context is missing. Both need the official migration guide as the reference and a human owner for the release decision.

For focused help planning and reviewing a Spring Boot 4 migration, see [consulting](/consulting).

## References

- [OpenRewrite recipe: Migrate to Spring Boot 4.0](https://codegenomeproject.org/recipes/org.openrewrite.java.spring.boot4.UpgradeSpringBoot_4_0)
- [OpenRewrite migration engineering guide: Upgrade to Spring Boot 4.0](https://openrewrite.github.io/migration-engineering-with-openrewrite/docs/upgrade-your-projects/upgrade-spring-boot-4)
- [OpenRewrite Maven plugin configuration](https://docs.openrewrite.org/reference/rewrite-maven-plugin)
- [OpenRewrite Gradle plugin configuration](https://docs.openrewrite.org/reference/gradle-plugin-configuration)
- [OpenRewrite licensing](https://docs.openrewrite.org/licensing/openrewrite-licensing)
- [Spring Boot 4.0 Migration Guide](https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide)
- [GitHub Copilot repository custom instructions](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions)
- [Microsoft Learn: Modernize Java apps with GitHub Copilot modernization in the cloud agent](https://learn.microsoft.com/en-us/azure/developer/java/migration/github-copilot-app-modernization-for-java-coding-agent)
- [Claude Code skills documentation](https://docs.claude.com/en/docs/claude-code/skills)
