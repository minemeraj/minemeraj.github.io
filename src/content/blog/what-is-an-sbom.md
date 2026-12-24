---
title: "What Is an SBOM and Why Should Your Team Care?"
meta_title: "What Is an SBOM?"
description: "A plain-language introduction to software bills of materials: what they contain, how teams use them, how to verify one, and what they do not prove."
date: 2026-12-10T09:00:00Z
updated: 2026-12-24T09:00:00Z
image: "/images/tutorial-sbom-basics.svg"
categories: ["Software Supply Chain Security"]
author: "Shahriar Robbani"
tags: ["sbom", "security"]
keywords:
  - "what is an SBOM"
  - "software bill of materials"
  - "SBOM example"
  - "SBOM CycloneDX SPDX"
draft: false
faqs:
  - question: "What is an SBOM in simple terms?"
    answer: "An SBOM, or software bill of materials, is an ingredient list for a software release. It records components, versions, package identifiers, relationships, and sometimes license or supplier details so tools can inspect the inventory."
  - question: "Which formats are used for SBOMs?"
    answer: "CycloneDX and SPDX are the two most common open SBOM formats. CycloneDX is common in security workflows, while SPDX has strong roots in license and compliance workflows. Some toolchains support both."
  - question: "Does an SBOM contain source code?"
    answer: "No. An SBOM contains metadata about components, not the application source code. It may include package identifiers, versions, hashes, licenses and dependency relationships."
  - question: "Does an SBOM replace a vulnerability scan?"
    answer: "No. An SBOM is an inventory; a vulnerability scan or monitoring platform compares that inventory with advisory data. The inventory and the detection step answer different questions."
  - question: "Does zero findings in an SBOM-based scan mean the software is secure?"
    answer: "No. A clean scan means no known matches were found in the analyzed components at scan time. It does not prove that every shipped file was inventoried, that a vulnerability is unreachable, or that the product is secure."
---

> **TL;DR:** A software bill of materials (SBOM) is a machine-readable inventory of the components in a software release, including versions, identifiers and relationships. It makes dependency questions searchable, but it does not prove that software is secure or that a vulnerability is exploitable.

## What is an SBOM?

A software bill of materials (SBOM) is a machine-readable inventory of the components that make up a software release.

Think of it as an ingredient list for a build. Instead of guessing which version of a library shipped six months ago, a team can look it up, compare it with new advisories, and decide what needs investigation.

An SBOM usually records direct and transitive dependencies, versions, package identifiers such as package URLs, supplier details, relationships between components, and license or hash information when available. The content depends on the generator and what the build actually resolved.

## What an SBOM usually includes

A typical SBOM records:

- Component names, versions and package identifiers
- Direct and transitive dependency relationships
- Supplier or publisher details where available
- License and hash information when the generator can determine it
- The document metadata that identifies the SBOM format and version

Modern open formats make this data portable between tools. CycloneDX and SPDX are the most common choices; each has a different history and focus. Inventory data is only useful when the components are accurate and traceable to a real build.

A minimal CycloneDX-style JSON document looks like this illustrative fragment:

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "version": 1,
  "components": [
    {
      "type": "library",
      "name": "example-library",
      "version": "1.2.3",
      "purl": "pkg:maven/org.example/example-library@1.2.3"
    }
  ]
}
```

The values above are illustrative; a real SBOM should come from your actual build and include every component in scope.

## How teams use SBOMs

SBOMs are most useful as part of a repeatable workflow rather than as a one-off document.

1. **Generate during the build.** A Maven project can write a CycloneDX SBOM during `mvn clean verify`; other ecosystems have equivalent generators.
2. **Store with the release.** Archive the SBOM as a release or CI artifact so each version has its own inventory.
3. **Monitor and scan.** Feed the SBOM into a scanner or a platform that compares components against advisory data.
4. **Investigate findings.** Assign an owner, check whether the component is present in the shipped artifact, and assess exposure and reachability.
5. **Verify remediation.** Rebuild, rescan and compare the result; record the evidence.

A practical first path is to generate an SBOM from a real project and upload it to a scanner or monitoring tool. [How to Generate a CycloneDX SBOM for a Spring Boot App with Maven](/blog/generate-cyclonedx-sbom-spring-boot-maven) covers the Maven setup, and the [CRA Vulnerability Readiness Demo](/projects) shows a complete before-and-after remediation example.

### Questions an SBOM helps answer

With a trustworthy SBOM, a team can ask concrete questions without digging through build files:

- Which version of a library was included in release 2.4.0?
- Does this new CVE match a component in our supported products?
- Which applications share the affected package?
- Did a patch actually remove the component version we intended to replace?
- Which supplier or license terms apply to a transitive dependency?

The answers are only as good as the inventory. Generate the SBOM from the build that produces the release, record its metadata, and archive it with that release.

## What an SBOM does not prove

An SBOM is evidence of what was recorded, not a security verdict.

- It does not prove that every shipped file, container layer, native binary or runtime-loaded component was inventoried.
- It does not prove that a listed vulnerability is reachable or exploitable in your product.
- It does not replace a scanner, vulnerability monitoring, or human risk assessment.
- It does not by itself satisfy a regulation or reporting obligation. Legal and compliance decisions require responsible human review.

Keep detection and judgment separate. A scanner or SBOM report can surface a lead; an engineer still needs to check the evidence and document the decision.

## Getting started without a big programme

Start small and keep it reproducible:

1. Pick one real application and one release.
2. Generate an SBOM during the existing build and verify that components resolve correctly.
3. Archive the SBOM with the release and scan it with a current advisory source.
4. Pick one finding and write down the investigation, decision and remediation result.
5. Repeat for the next release before adding more tools.

This is an engineering practice, not a compliance certificate. A useful next check is to compare the SBOM against the released artifact and confirm that the component list matches what was built. Record the generator version, SBOM format version and build identifier alongside the file so a future investigation can tell which inventory it is looking at.

For related reading, compare [CycloneDX vs SPDX](/blog/cyclonedx-vs-spdx) and [SBOM vs Vulnerability Scan](/blog/sbom-vs-vulnerability-scan). If you need help designing the workflow, see [consulting](/consulting).

## References

- [CycloneDX specification overview](https://cyclonedx.org/specification/overview/)
- [SPDX](https://spdx.dev/)
- [CycloneDX Maven Plugin](https://github.com/CycloneDX/cyclonedx-maven-plugin)
- [OWASP Dependency-Track documentation](https://dependencytrack.github.io/docs/next/)
- [Google OSV-Scanner](https://github.com/google/osv-scanner)
