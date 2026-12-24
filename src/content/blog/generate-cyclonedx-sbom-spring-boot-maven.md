---
title: "How to Generate a CycloneDX SBOM for a Spring Boot App with Maven"
meta_title: "CycloneDX SBOM for Spring Boot with Maven"
description: "Add the CycloneDX Maven Plugin to a Spring Boot project, generate target/bom.json during the build, and verify the SBOM before you ship it."
date: 2026-12-12T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/tutorial-cyclonedx-maven.svg"
categories: ["Software Supply Chain Security", "Java & Spring Boot"]
author: "Shahriar Robbani"
tags: ["sbom", "cyclonedx", "spring-boot", "maven"]
keywords:
  - "cyclonedx maven plugin"
  - "cyclonedx sbom spring boot"
  - "generate sbom maven"
  - "sbom example json"
draft: false
faqs:
  - question: "Where does the CycloneDX Maven Plugin write the SBOM?"
    answer: "With outputName set to bom and outputFormat set to json, the plugin writes target/bom.json. If you prefer XML, change outputFormat to xml. You can also configure the plugin to write both formats."
  - question: "Does makeAggregateBom include transitive dependencies?"
    answer: "Yes. The makeAggregateBom goal builds an aggregate inventory that includes direct and transitive dependencies resolved by Maven. With includeTestScope set to false, test-only dependencies are left out."
  - question: "Should the SBOM be generated at package or verify?"
    answer: "Bind the goal to the package phase and run mvn clean verify. The verify command runs package, so the SBOM is produced during the same build that runs your tests. You can bind it to verify directly if you only want it after all checks pass."
  - question: "Does an SBOM prove my Spring Boot app is secure?"
    answer: "No. An SBOM is an inventory of what the build recorded. It does not prove that every shipped file was inventoried or that a listed component is reachable or exploitable. Pair it with vulnerability monitoring and human review."
  - question: "Should I commit the SBOM to Git?"
    answer: "Usually no. Archive it as a release or CI artifact alongside the build it describes. Committing it adds generated data to source control and can produce noisy diffs on every dependency change."
---

> **TL;DR:** Add the CycloneDX Maven Plugin to `pom.xml`, bind `makeAggregateBom` to the `package` phase, and run `mvn clean verify`. The build writes `target/bom.json`, which you can verify, archive with the release, and send to a monitoring tool; an SBOM is an inventory, not proof of security.

To generate a CycloneDX SBOM for a Spring Boot application, add the CycloneDX Maven Plugin to `pom.xml`, bind `makeAggregateBom` to the `package` phase, and run `mvn clean verify`. The plugin writes `target/bom.json`, which you can archive with the release and send to a monitoring tool.

That is the short version. The rest of this guide explains the exact configuration, how to check the output, and where the SBOM fits into a release workflow.

## Why generate the SBOM during the build?

An SBOM written by hand goes stale immediately. Dependencies change when a parent version changes, when a library adds a transitive dependency, or when a build profile pulls in a different runtime library.

Generating the SBOM from Maven keeps the inventory close to the thing that actually resolves dependencies. The SBOM becomes another build artifact, next to the jar and test reports.

It also makes the workflow repeatable. Every release, every branch build, and every CI run produces the same kind of evidence.

## Step-by-step: create and verify the SBOM

### Step 1: Add the plugin to pom.xml

This is the plugin block from a Spring Boot 4 project using the CycloneDX Maven Plugin:

```xml
<plugin>
    <groupId>org.cyclonedx</groupId>
    <artifactId>cyclonedx-maven-plugin</artifactId>
    <version>2.9.3</version>

    <executions>
        <execution>
            <id>generate-sbom</id>
            <phase>package</phase>
            <goals>
                <goal>makeAggregateBom</goal>
            </goals>
        </execution>
    </executions>

    <configuration>
        <outputFormat>json</outputFormat>
        <outputName>bom</outputName>
        <includeTestScope>false</includeTestScope>
    </configuration>
</plugin>
```

A few choices matter here:

- **Pin the plugin version.** Do not leave `2.9.3` floating if you want reproducible output.
- **Use `makeAggregateBom`.** It builds an aggregate inventory across modules and includes resolved dependencies. `makeBom` is scoped to the current module.
- **Bind to `package`.** The goal runs during the normal `verify` lifecycle used by most CI pipelines.
- **Exclude test scope.** Setting `includeTestScope` to `false` keeps test-only libraries out of the shipped inventory. Switch it on if your policy requires test dependencies too.
- **Pick one format or both.** JSON is easy to diff and share. Some consumers prefer XML.

### Step 2: Run the build

From the project root:

```bash
mvn -B clean verify
```

`clean` removes old output, so you never publish a stale SBOM by mistake. When the build reaches the `package` phase, the plugin writes:

```text
target/bom.json
```

If the file is missing, check the Maven output for the plugin execution and confirm that you edited the build plugins section of the module that produced the artifact.

### Step 3: Inspect and verify the SBOM

First, confirm the file parses and contains components:

```bash
python3 - <<'PY'
import json
data = json.load(open("target/bom.json", encoding="utf-8"))
assert data.get("bomFormat") == "CycloneDX"
components = data.get("components") or []
assert components, "No components found"
missing = [c for c in components if not c.get("name") or not c.get("version")]
assert not missing, f"{len(missing)} components missing name or version"
print(f"SBOM validated: {len(components)} components")
PY
```

The check is intentionally small. It catches an empty SBOM, a wrong format, or a component without the basic name and version fields before the file reaches another system.

A CycloneDX JSON SBOM is structured roughly like this:

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "version": 1,
  "components": [
    {
      "type": "library",
      "name": "spring-boot",
      "version": "4.2.1",
      "purl": "pkg:maven/org.springframework.boot/spring-boot@4.2.1"
    }
  ]
}
```

The real file contains much more metadata and many more components. The spec version depends on your plugin version, so read the value from your generated file rather than assuming it.

Next, spot-check a component you know is in your application, including a transitive library. If that component is missing, inspect dependency exclusions, optional dependencies, and test-scope settings before trusting the inventory.

### Step 4: Store the SBOM with the release

Treat the SBOM like any other release artifact:

1. Upload `target/bom.json` from CI so it is tied to a specific commit or release tag.
2. Keep the jar and SBOM from the same build. Do not mix an SBOM from last week with today's artifact.
3. Give the artifact a retention period that matches your support policy.
4. Optionally sign it or store its checksum if your release process requires integrity evidence.

A typical GitHub Actions step uses `actions/upload-artifact` with `target/bom.json`. I walk through the full workflow in [Spring Boot CI with GitHub Actions That Publishes an SBOM](/blog/spring-boot-github-actions-sbom).

### Step 5: Send the SBOM somewhere that keeps watching

An SBOM in a zip file does not tell you when a new advisory affects a component. Importing the SBOM into a platform such as OWASP Dependency-Track turns the static inventory into something monitored over time.

The upload can be a manual UI step at first. For a repeatable pipeline, use the Dependency-Track API. The complete request is in [How to Upload an SBOM to OWASP Dependency-Track](/blog/upload-sbom-owasp-dependency-track).

## What this SBOM does and does not cover

The plugin inventories Maven dependencies resolved for the project. That is valuable, but it has limits:

- **Test-only libraries are excluded** when `includeTestScope` is `false`.
- **Runtime-added or unmanaged files** are not discovered automatically.
- **Container base images, OS packages, and native binaries** need their own inventory.
- **Reachability and exploitability are not assessed.** A vulnerable library in the SBOM still needs an engineer to check whether the affected code is present and used.

That is why an SBOM is evidence, not a verdict. For a side-by-side explanation, read [SBOM vs Vulnerability Scan](/blog/sbom-vs-vulnerability-scan).

## A quick troubleshooting list

- **No SBOM appears:** check the plugin is inside `<build><plugins>`, the phase is `package`, and you ran `verify` or `package`.
- **Components are missing:** check exclusions in the dependency tree with `mvn dependency:tree`.
- **The build is slow:** the aggregate goal resolves dependencies; that cost belongs in CI. Keep the plugin version pinned.
- **The JSON changed unexpectedly:** compare the `specVersion` and plugin version between builds. Upgrading the plugin can change SBOM output.

## Next steps

- [Upload the SBOM to OWASP Dependency-Track](/blog/upload-sbom-owasp-dependency-track)
- [See the full SBOM to vulnerability response workflow](/blog/from-sbom-to-vulnerability-response)
- [Compare CycloneDX vs SPDX](/blog/cyclonedx-vs-spdx)
- Browse the [SBOM and software supply chain security topic hub](/topics/sbom)

For focused help applying this workflow, see [consulting](/consulting).

## References

- [CycloneDX Maven Plugin](https://github.com/CycloneDX/cyclonedx-maven-plugin)
- [CycloneDX specification](https://cyclonedx.org/specification/overview/)
- [Maven build lifecycle introduction](https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html)
