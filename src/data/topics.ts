import type { FaqItem } from "@/lib/schema";
import config from "@/config/config.json";

export interface Topic {
  slug: string;
  name: string;
  metaTitle: string;
  description: string;
  directAnswer: string;
  intro: string[];
  categories: string[];
  tags: string[];
  keywords: string[];
  relatedCourse?: string;
  relatedService?: string;
  faqs: FaqItem[];
}

export const topics: Topic[] = [
  {
    slug: "sbom",
    name: "SBOM & Software Supply Chain Security",
    metaTitle: "SBOM Tutorials and Software Supply Chain Security Guides",
    description:
      "Learn what an SBOM is, how to generate CycloneDX SBOMs for Spring Boot with Maven, upload them to OWASP Dependency-Track, and investigate vulnerability findings.",
    directAnswer:
      "An SBOM is a machine-readable inventory of the components in a software release. A practical SBOM workflow generates the inventory during the build, stores it with the release, monitors it for new advisories, and gives an engineer a repeatable way to investigate and document findings.",
    intro: [
      "This guide hub collects hands-on SBOM and software supply chain security tutorials. Start with the plain-language introduction if you need the concepts, then follow the Spring Boot and Maven tutorials to build a working workflow.",
      "The tutorials keep detection separate from judgment: a scanner match is a lead, not proof that a product is exploitable. Every investigation still needs an owner, evidence, and a documented decision.",
    ],
    categories: ["Software Supply Chain"],
    tags: ["sbom", "cyclonedx", "dependency-track"],
    keywords: [
      "what is an sbom",
      "sbom tutorial",
      "cyclonedx sbom example",
      "cyclonedx maven plugin",
      "owasp dependency-track tutorial",
      "software supply chain security",
      "sbom vs vulnerability scan",
      "cyclonedx vs spdx",
    ],
    relatedCourse:
      "Software Supply Chain Security with CycloneDX and Dependency-Track",
    relatedService: "Consulting & implementation",
    faqs: [
      {
        question: "What is an SBOM in simple terms?",
        answer:
          "An SBOM, or Software Bill of Materials, is an ingredient list for a software release. It records components such as direct and transitive dependencies, their versions, package identifiers, and supplier information in a format tools can read.",
      },
      {
        question: "Does an SBOM prove that software is secure?",
        answer:
          "No. An SBOM is evidence of what was recorded in the build. It does not prove that every shipped file was inventoried or that a vulnerable component is reachable or exploitable in your product. Pair the inventory with vulnerability intelligence and human review.",
      },
      {
        question: "Which SBOM format should a Spring Boot team start with?",
        answer:
          "CycloneDX is a pragmatic starting point for Java and Maven teams because the CycloneDX Maven Plugin integrates into the build and emits JSON or XML that tools such as OWASP Dependency-Track can ingest. SPDX is also widely used, especially where license and compliance workflows are the priority.",
      },
      {
        question: "How do you generate an SBOM for a Spring Boot application?",
        answer:
          "Add the CycloneDX Maven Plugin to pom.xml, bind makeAggregateBom to the package phase, and run mvn clean verify. The build writes an SBOM such as target/bom.json that can be archived as a CI artifact and uploaded to a monitoring tool.",
      },
    ],
  },
  {
    slug: "spring-boot",
    name: "Spring Boot in Production",
    metaTitle: "Spring Boot Production Guides and CI/CD Tutorials",
    description:
      "Practical Spring Boot production readiness guides: Actuator health checks, externalized configuration, graceful shutdown, metrics, GitHub Actions CI, and SBOM publishing.",
    directAnswer:
      "Spring Boot production readiness means the service starts with explicit configuration, reports its health through Actuator, shuts down gracefully, emits useful logs and metrics, and is built by a repeatable CI pipeline that tests the artifact and records its dependencies.",
    intro: [
      "These tutorials focus on the operational details that separate a demo from a service you can run with confidence. Each guide starts from a small Spring Boot project and explains what to check before production traffic arrives.",
      "The examples avoid one-size-fits-all magic. Use the checklist and workflow as a baseline, then adapt timeouts, probes, and pipeline stages to your runtime and risk.",
    ],
    categories: ["Spring Boot"],
    tags: ["spring-boot", "spring-boot-actuator", "github-actions"],
    keywords: [
      "spring boot production readiness checklist",
      "spring boot actuator health checks",
      "spring boot graceful shutdown",
      "spring boot github actions",
      "spring boot maven ci",
      "spring boot sbom",
    ],
    relatedCourse: "Spring Boot in Production",
    relatedService: "Workshops & team training",
    faqs: [
      {
        question: "Which Spring Boot Actuator endpoints are useful in production?",
        answer:
          "At minimum, expose health for load balancers and orchestrators and metrics for your monitoring system. In Kubernetes, enable liveness and readiness probes so the platform can distinguish a stuck process from a service that is still starting.",
      },
      {
        question: "Do you need Kubernetes to run Spring Boot in production?",
        answer:
          "No. The same operational basics, including externalized configuration, health checks, structured logs, timeouts, and graceful shutdown, apply on virtual machines, containers, and platform services. Kubernetes adds probe endpoints and orchestration features, but it does not replace those fundamentals.",
      },
      {
        question: "How should a CI pipeline build a Spring Boot service?",
        answer:
          "Use a clean, reproducible build command such as mvn -B clean verify, run tests in the same pipeline, publish the resulting jar or container image, and archive build outputs such as test reports and an SBOM. Keep secrets out of the workflow file and use the platform's secret store.",
      },
    ],
  },
  {
    slug: "astro",
    name: "Astro for Technical Content",
    metaTitle: "Astro SEO, AEO, and Technical Blog Tutorials",
    description:
      "Learn how to build a fast technical blog with Astro, Markdown content collections, RSS, SEO metadata, llms.txt, agent skills discovery, and Cloudflare Workers Markdown negotiation.",
    directAnswer:
      "Astro is a strong fit for technical blogs because content stays in Markdown or MDX, pages ship as HTML and CSS by default, and SEO or agent-discovery files can be generated at build time from the same content.",
    intro: [
      "These guides cover publishing workflows built with Astro: why a content-first site is fast, how to structure Markdown tutorials, and how to add modern discovery files for search engines and AI agents.",
      `The examples come from this site. The code and generated files described here are the ones used to publish ${config.site.title}.`,
    ],
    categories: ["Astro"],
    tags: ["astro", "seo", "aeo"],
    keywords: [
      "astro seo guide",
      "astro technical blog",
      "astro markdown content collections",
      "llms.txt tutorial",
      "agent skills discovery",
      "answer engine optimization",
      "markdown negotiation",
    ],
    relatedCourse: "Astro for Technical Content",
    relatedService: "Technical tutorials & developer content",
    faqs: [
      {
        question: "Is Astro good for SEO?",
        answer:
          "Yes, when the site is configured well. Astro outputs semantic HTML by default, supports canonical URLs, structured data, sitemaps, RSS, and fast page loads. Content quality, clear authorship, internal linking, and accurate metadata still determine ranking more than the framework itself.",
      },
      {
        question: "What is llms.txt?",
        answer:
          "llms.txt is a proposed convention that gives language models and agents a concise Markdown index of a site's most useful content. This site pairs /llms.txt with /llms-full.txt and per-page Markdown versions so agents can retrieve exact text without parsing navigation.",
      },
      {
        question: "What makes a site agent-readable?",
        answer:
          "A practical baseline is crawlable HTML, a valid robots.txt and sitemap.xml, structured data, a clear llms.txt, per-page Markdown, and published agent skills metadata. On Cloudflare Workers, the site can also negotiate text/markdown responses and provide a search endpoint for agents.",
      },
    ],
  },
];

export const getTopic = (slug: string) => topics.find((topic) => topic.slug === slug);
