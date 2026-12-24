---
title: "Spring Boot CI with GitHub Actions That Publishes an SBOM"
meta_title: "Spring Boot GitHub Actions CI with SBOM"
description: "GitHub Actions workflow builds and tests a Spring Boot Maven project, archives a CycloneDX SBOM, and uploads it to Dependency-Track from trusted branches."
date: 2026-12-21T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/tutorial-github-actions-sbom.svg"
categories: ["Java & Spring Boot", "Software Supply Chain Security"]
author: "Shahriar Robbani"
tags: ["spring-boot", "github-actions", "sbom", "ci-cd", "cyclonedx"]
keywords:
  - "spring boot github actions"
  - "generate sbom github actions"
  - "cyclonedx github actions"
  - "github actions maven spring boot"
  - "dependency track github actions"
draft: false
faqs:
  - question: "Where should the SBOM step run in GitHub Actions?"
    answer: "Generate the SBOM during the same Maven build that runs tests, typically mvn -B clean verify with the CycloneDX plugin bound to the package phase. Then upload the SBOM as a workflow artifact and, on trusted branches only, send it to a monitoring platform."
  - question: "Why not upload SBOMs from pull requests to Dependency-Track?"
    answer: "Pull requests from forks do not receive repository secrets, and uploading every pull request would create many throwaway project versions. Gate uploads to trusted branches such as main or release tags."
  - question: "Is it safe to put the Dependency-Track API key in the workflow YAML?"
    answer: "No. Store the URL and API key as GitHub Actions secrets and pass them through environment variables. Never echo the key or commit it to the repository."
  - question: "Should the workflow fail if Dependency-Track finds a vulnerability?"
    answer: "Not by default. Findings need investigation, and an advisory match is not proof of exploitability. If you want a gate, define which policy or severity blocks a release and how false positives or non-applicable findings are handled."
  - question: "Does the SBOM artifact include test dependencies?"
    answer: "Only if the plugin is configured to include them. The example generates an SBOM from the production build; set includeTestScope deliberately if you need test dependencies and document what the SBOM covers."
---

> **TL;DR:** A GitHub Actions workflow can build and test a Spring Boot Maven project, generate a CycloneDX SBOM during the same build, archive it as an artifact, and upload it to Dependency-Track from trusted branches only. Keep URLs and API keys in secrets, and define a triage policy before failing builds on findings.

A useful CI pipeline for a Spring Boot service builds and tests the application, produces a CycloneDX SBOM from that same build, keeps the SBOM with the release evidence, and sends it to OWASP Dependency-Track when the commit is on a trusted branch. GitHub Actions can do all of that in one small workflow.

This guide assumes the project already has the CycloneDX Maven Plugin configured. If it does not, start with [How to Generate a CycloneDX SBOM for a Spring Boot App with Maven](/blog/generate-cyclonedx-sbom-spring-boot-maven).

## The workflow

Create `.github/workflows/build.yml`:

```yaml
name: Build, test, and publish SBOM

on:
  push:
    branches: [main]
    tags: ["v*"]
  pull_request:

permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    env:
      DT_URL: ${{ secrets.DT_URL }}
      DT_API_KEY: ${{ secrets.DT_API_KEY }}

    steps:
      - name: Check out repository
        uses: actions/checkout@v4

      - name: Set up Java
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "21"
          cache: maven

      - name: Build and test with SBOM
        run: mvn -B clean verify

      - name: Upload SBOM artifact
        uses: actions/upload-artifact@v4
        with:
          name: sbom-${{ github.sha }}
          path: target/bom.json
          if-no-files-found: error
          retention-days: 90

      - name: Upload SBOM to Dependency-Track
        if: github.ref_type == 'branch' && github.ref_name == 'main' && env.DT_API_KEY != ''
        run: |
          curl --fail-with-body --show-error --silent \
            --retry 3 --retry-delay 3 --connect-timeout 10 --max-time 120 \
            -X POST "${DT_URL%/}/api/v1/bom" \
            -H "X-Api-Key: ${DT_API_KEY}" \
            -F "projectName=spring-boot-demo" \
            -F "projectVersion=${GITHUB_SHA}" \
            -F "autoCreate=true" \
            -F "bom=@target/bom.json"
```

That is the core. The details below explain why each piece is there and where to adjust it.

## Workflow design choices

### Why `mvn -B clean verify`?

`verify` runs the full Maven lifecycle up to integration checks and includes the `package` phase. Since the CycloneDX Maven Plugin is bound to `package`, the SBOM is produced in the same build that compiled and tested the artifact. `clean` prevents an old `target/bom.json` from being uploaded after a failed or changed build. Prefixing every generated artifact upload with `if-no-files-found: error` catches a missing SBOM immediately instead of finding out weeks later.

Use the Java version your service actually targets. `21` is a conservative LTS choice for current Spring Boot projects; change it to match your build configuration.

### Why upload the SBOM as an artifact?

The Dependency-Track upload can fail because of network issues, or be skipped on pull requests. The artifact step means the SBOM is still attached to every workflow run for auditing and debugging. Retention is set to 90 days. Your release process may require a longer period or storing it alongside the release in object storage.

If you publish releases, you can also attach `target/bom.json` to a GitHub Release or push it to an artifact registry. The important rule is that the SBOM and the jar must come from the same commit and build.

### Why upload only from main?

Two reasons:

1. **Secrets.** Pull requests from forks do not receive repository secrets, so the step would skip or fail anyway. Uploading only from trusted branches keeps permissions minimal.
2. **Signal.** Creating a project version for every pull request clutters Dependency-Track. Upload release candidates and released versions that people actually need to monitor.

For release tags, add a second condition or a separate job that uses the tag as `projectVersion`. A short commit SHA works well for continuous main builds; a release tag or version number is usually better for shipped software.

## Configuring the secrets

In GitHub, open the repository's **Settings → Secrets and variables → Actions** and create:

- `DT_URL`: the base URL of your Dependency-Track instance, such as `https://dt.example.com`.
- `DT_API_KEY`: an API key whose team has permission to upload BOMs and create projects if `autoCreate=true`.

The workflow passes the secrets into the job through `env`. The `if` condition checks `env.DT_API_KEY` at step level. GitHub does not allow secrets to be referenced directly in every `if` context, so the environment variable pattern is both practical and safer. Never echo the key or run `set -x` in the curl step.

If you use a self-hosted Dependency-Track behind a private network, a hosted GitHub runner cannot reach it. Use a self-hosted runner or a secure tunnel with its own access controls.

### Verify that uploads worked

A successful curl only means Dependency-Track accepted the SBOM for processing. Processing and vulnerability analysis happen asynchronously. Check that:

1. The project exists with the expected version.
2. The component count is plausible.
3. Findings appear after processing.

The API call and troubleshooting list are covered in [How to Upload an SBOM to OWASP Dependency-Track](/blog/upload-sbom-owasp-dependency-track).

## Should this workflow block releases?

A build-time gate and a monitoring platform answer different questions. Fast checks in pull requests give developers immediate feedback; Dependency-Track tracks every stored version for future advisories. If you add a blocking check:

- Define which severity or policy blocks a release.
- Document how a false positive or non-applicable finding is recorded.
- Make sure an engineer, not just a threshold, owns the final call.

Do not block every build on every finding in a monitoring platform. An advisory match in a component the application never calls still needs review, but it is not automatically a stop-ship event.

## Harden and extend

Before relying on this in a high-assurance environment:

- Pin third-party actions to full commit SHAs instead of mutable major tags.
- Set explicit `timeout-minutes` on jobs.
- Keep `permissions: contents: read` and grant more only where needed.
- Upload SBOMs from release branches as well as main.
- Build container images with the same commit and generate a separate SBOM for the image, including OS packages.

### Related guides

- [How to Generate a CycloneDX SBOM for a Spring Boot App with Maven](/blog/generate-cyclonedx-sbom-spring-boot-maven)
- [Spring Boot Production Readiness Checklist](/blog/spring-boot-production-readiness-checklist)
- [From SBOM to Vulnerability Response](/blog/from-sbom-to-vulnerability-response)
- [Software Supply Chain Security topic hub](/topics/sbom)

For focused help applying this workflow, see [consulting](/consulting).

## References

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [actions/upload-artifact](https://github.com/actions/upload-artifact)
- [CycloneDX Maven Plugin](https://github.com/CycloneDX/cyclonedx-maven-plugin)
- [OWASP Dependency-Track documentation](https://dependencytrack.github.io/docs/next/)
