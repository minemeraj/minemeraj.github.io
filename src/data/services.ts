export interface Service {
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  engagement: string;
  ctaLabel: string;
  ctaLink: string;
}

export const services: Service[] = [
  {
    title: "Technical tutorials & developer content",
    tagline: "Explain complex systems clearly.",
    description:
      "Turn hard-won engineering knowledge into tutorials, documentation, and developer content your audience can follow and reproduce.",
    deliverables: [
      "Hands-on tutorials built from working code",
      "Reviewed code samples and demo repositories",
      "Editorial calendar and publishing workflow",
    ],
    engagement: "Project or monthly retainer",
    ctaLabel: "Discuss your content",
    ctaLink: "/contact",
  },
  {
    title: "Workshops & team training",
    tagline: "Learn together, leave with working code.",
    description:
      "Hands-on sessions tailored to your team's stack and current challenges, from Spring Boot fundamentals to secure software supply chains.",
    deliverables: [
      "Custom workshop outline and exercises",
      "Live teaching with Q&A",
      "Reference implementation and follow-up resources",
    ],
    engagement: "Half-day to multi-day",
    ctaLabel: "Plan a workshop",
    ctaLink: "/contact",
  },
  {
    title: "Consulting & implementation",
    tagline: "From stuck to shipped.",
    description:
      "Advisory or hands-on help designing developer tooling, CI/CD workflows, and software supply chain security practices that fit how your team works.",
    deliverables: [
      "Current-state review and practical roadmap",
      "SBOM generation and dependency monitoring setup",
      "Vulnerability response runbook and tabletop exercise",
    ],
    engagement: "Short engagement or ongoing advisory",
    ctaLabel: "Describe your project",
    ctaLink: "/contact",
  },
];
