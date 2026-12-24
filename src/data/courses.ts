export interface Course {
  title: string;
  description: string;
  status: "In development" | "Waitlist" | "Published";
  level: string;
  format: string;
  duration: string;
  topics: string[];
  ctaLabel: string;
  ctaLink: string;
}

export const courses: Course[] = [
  {
    title:
      "Software Supply Chain Security with CycloneDX and Dependency-Track",
    description:
      "A practical course on generating SBOMs, monitoring dependencies, and building a repeatable vulnerability response workflow for released software.",
    status: "In development",
    level: "Intermediate",
    format: "Self-paced",
    duration: "4 modules",
    topics: [
      "Generate CycloneDX SBOMs from a real build",
      "Monitor components with Dependency-Track",
      "Investigate findings and triage real impact",
      "Document reporting and remediation decisions",
    ],
    ctaLabel: "Register interest",
    ctaLink: "/contact",
  },
  {
    title: "Spring Boot in Production",
    description:
      "Build, test, observe, and operate Spring Boot services with confidence. Each module ships with a small working example you can adapt.",
    status: "In development",
    level: "Intermediate",
    format: "Self-paced",
    duration: "5 modules",
    topics: [
      "Testing strategies that catch real regressions",
      "Configuration, profiles, and safe defaults",
      "Health checks, metrics, and operational readiness",
      "CI/CD pipelines with reproducible builds",
    ],
    ctaLabel: "Register interest",
    ctaLink: "/contact",
  },
  {
    title: "Astro for Technical Content",
    description:
      "Turn Markdown and code samples into a fast tutorial or course site with Astro, Tailwind CSS, and a publishing workflow that stays out of your way.",
    status: "In development",
    level: "Beginner",
    format: "Self-paced",
    duration: "3 modules",
    topics: [
      "Content collections and typed frontmatter",
      "Reusable MDX components for code-heavy articles",
      "Search, sitemaps, and clean SEO defaults",
      "Deploying a static site to your host of choice",
    ],
    ctaLabel: "Register interest",
    ctaLink: "/contact",
  },
];
