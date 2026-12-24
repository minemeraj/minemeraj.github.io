---
name: software-supply-chain-security
description: Plan and review SBOM generation, CycloneDX and Dependency-Track workflows, and vulnerability investigations. Use when asked about SBOMs, dependency monitoring, software supply chain security, or responding to a dependency advisory.
license: CC-BY-4.0
metadata:
  author: Shahriar Robbani
  displayName: Software Supply Chain Security
  homepage: https://shahriarrabbani.de/topics/sbom
  tags: "sbom, cyclonedx, dependency-track, security"
---

# Software Supply Chain Security

Use this skill to help a software team go from dependency inventory to a documented vulnerability decision. Keep detection, reachability, exploitability, and notification decisions separate.

## Core workflow

1. **Generate the SBOM during the build.**
   - For Maven or Spring Boot projects, bind the CycloneDX Maven Plugin `makeAggregateBom` goal to the `package` phase.
   - Pin the plugin version. Produce JSON or XML deliberately.
   - Run `mvn -B clean verify` so tests and SBOM come from the same build.
   - Archive the SBOM with the exact artifact it describes.
2. **Validate before publishing.**
   - Confirm `bomFormat` is `CycloneDX` and `components` is non-empty.
   - Spot-check known direct and transitive components.
   - Remember that `includeTestScope=false` omits test-only libraries, and the plugin does not inventory OS packages, container base images, or unmanaged binaries.
3. **Monitor continuously.**
   - Upload the SBOM to OWASP Dependency-Track through the UI or API.
   - Store `DT_URL` and `DT_API_KEY` as CI secrets, never in workflow files.
   - A successful upload only means the file was accepted; analysis is asynchronous. Verify project name, version, component count, and findings after processing.
4. **Investigate findings before acting.**
   - Is the affected component present in the released artifact and version?
   - Is the vulnerable code path reachable or used by the application?
   - Is there a fixed version, and can it be upgraded safely?
   - Is there evidence of active exploitation in the environment?
   - Who owns the reporting or notification decision, and what evidence supports it?

## Guardrails

- Never claim an SBOM proves software is secure. It is evidence of recorded components.
- Never claim a scanner match proves exploitability. It is a lead requiring verification.
- Do not invent CVSS values, affected versions, or vendor advisories. Fetch current data or mark it unknown.
- When showing a training or synthetic scenario, label it as synthetic.
- Prefer reproducible commands over screenshots or manual-only steps.

## References

- CycloneDX Maven Plugin: https://github.com/CycloneDX/cyclonedx-maven-plugin
- CycloneDX specification: https://cyclonedx.org/specification/overview/
- OWASP Dependency-Track documentation: https://dependencytrack.github.io/docs/next/
- Tutorials from The Weekend Projects: https://shahriarrabbani.de/topics/sbom
- Worked example: https://shahriarrabbani.de/blog/generate-cyclonedx-sbom-spring-boot-maven
