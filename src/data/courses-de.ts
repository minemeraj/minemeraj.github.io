import type { Course } from "./courses";

export const coursesDe: Course[] = [
  {
    title:
      "Software-Lieferkettensicherheit mit CycloneDX und Dependency-Track",
    description:
      "Ein praktischer Kurs über die Erzeugung von SBOMs, die Überwachung von Abhängigkeiten und den Aufbau eines wiederholbaren Ablaufs für Schwachstellenreaktionen bei ausgelieferter Software.",
    status: "In development",
    level: "Intermediate",
    format: "Self-paced",
    duration: "4 Module",
    topics: [
      "CycloneDX-SBOMs aus einem echten Build erzeugen",
      "Komponenten mit Dependency-Track überwachen",
      "Befunde untersuchen und echte Auswirkungen bewerten",
      "Melde- und Behebungsentscheidungen dokumentieren",
    ],
    ctaLabel: "Interesse anmelden",
    ctaLink: "/contact",
  },
  {
    title: "Spring Boot in Produktion",
    description:
      "Spring-Boot-Services mit Sicherheit bauen, testen, beobachten und betreiben. Jedes Modul enthält ein kleines lauffähiges Beispiel, das du übernehmen kannst.",
    status: "In development",
    level: "Intermediate",
    format: "Self-paced",
    duration: "5 Module",
    topics: [
      "Teststrategien, die echte Regressionen erkennen",
      "Konfiguration, Profile und sichere Standardwerte",
      "Healthchecks, Metriken und Betriebsbereitschaft",
      "CI/CD-Pipelines mit reproduzierbaren Builds",
    ],
    ctaLabel: "Interesse anmelden",
    ctaLink: "/contact",
  },
  {
    title: "Astro für technische Inhalte",
    description:
      "Verwandle Markdown und Codebeispiele mit Astro, Tailwind CSS und einem unkomplizierten Publishing-Workflow in eine schnelle Tutorial- oder Kurswebsite.",
    status: "In development",
    level: "Beginner",
    format: "Self-paced",
    duration: "3 Module",
    topics: [
      "Content Collections und typisiertes Frontmatter",
      "Wiederverwendbare MDX-Komponenten für codeintensive Artikel",
      "Suche, Sitemaps und saubere SEO-Standardwerte",
      "Eine statische Website bei einem Host deiner Wahl veröffentlichen",
    ],
    ctaLabel: "Interesse anmelden",
    ctaLink: "/contact",
  },
];
