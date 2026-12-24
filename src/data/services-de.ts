import type { Service } from "./services";

export const servicesDe: Service[] = [
  {
    title: "Technische Tutorials & Entwicklerinhalte",
    tagline: "Komplexe Systeme verständlich erklären.",
    description:
      "Verwandle hart erarbeitetes Engineering-Wissen in Tutorials, Dokumentation und Entwicklerinhalte, denen dein Publikum folgen und die es reproduzieren kann.",
    deliverables: [
      "Praxisnahe Tutorials auf Basis von lauffähigem Code",
      "Geprüfte Codebeispiele und Demo-Repositories",
      "Redaktionsplan und Publishing-Workflow",
    ],
    engagement: "Projekt oder monatliches Retainer",
    ctaLabel: "Inhalte besprechen",
    ctaLink: "/contact",
  },
  {
    title: "Workshops & Teamtraining",
    tagline: "Gemeinsam lernen, mit lauffähigem Code nach Hause gehen.",
    description:
      "Praxisnahe Sessions, zugeschnitten auf den Stack und die aktuellen Herausforderungen deines Teams, von Spring-Boot-Grundlagen bis zu sicheren Software-Lieferketten.",
    deliverables: [
      "Individuelle Workshop-Gliederung und Übungen",
      "Live-Schulung mit Fragen und Antworten",
      "Referenzimplementierung und Begleitmaterial",
    ],
    engagement: "Halber Tag bis mehrere Tage",
    ctaLabel: "Workshop planen",
    ctaLink: "/contact",
  },
  {
    title: "Beratung & Umsetzung",
    tagline: "Vom Stillstand zum Release.",
    description:
      "Beratung oder praktische Unterstützung bei der Gestaltung von Entwickler-Tooling, CI/CD-Workflows und Software-Lieferkettensicherheit, passend zur Arbeitsweise deines Teams.",
    deliverables: [
      "Bestandsaufnahme und pragmatische Roadmap",
      "Einrichtung von SBOM-Erzeugung und Abhängigkeitsüberwachung",
      "Runbook für Schwachstellenreaktion und Tabletop-Übung",
    ],
    engagement: "Kurzprojekt oder laufende Beratung",
    ctaLabel: "Projekt beschreiben",
    ctaLink: "/contact",
  },
];
