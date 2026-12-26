import type { Locale } from "@/i18n/ui";

export type Localized<T> = Record<Locale, T>;

export interface HomeContent {
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroStandfirst: string;
  primaryCta: string;
  secondaryCta: string;
  articlesCta: string;
  heroFactLabel: string;
  heroFactValue: string;
  heroFactNote: string;
  heroFactCta: string;
  pageToolsLabel: string;
  expertiseTitle: string;
  expertiseText: string;
  projectTitle: string;
  projectText: string;
  projectEvidence: string;
  projectPrimary: string;
  projectSource: string;
  projectArticle: string;
  latestTitle: string;
  latestText: string;
  latestAll: string;
}

export const homeContent: Localized<HomeContent> = {
  en: {
    metaTitle: "Spring Boot Upgrades & CVE Fixes | Shahriar Robbani",
    metaDescription:
      "Independent Java consultant. I upgrade Spring Boot applications after free security support ends and fix known vulnerabilities with pull requests, tests and a report.",
    heroTitle: "Spring Boot upgraded. Vulnerabilities fixed. With proof.",
    heroStandfirst:
      "Independent Java consultant. I upgrade Spring Boot applications whose free security support has ended, and fix known vulnerabilities with pull requests, tests and a before/after report.",
    primaryCta: "Book a free 30-minute build-file check",
    secondaryCta: "View My Work",
    articlesCta: "Read My Articles",
    heroFactLabel: "Public demo evidence",
    heroFactValue: "9 → 0",
    heroFactNote:
      "OSV findings before and after remediation in a recorded, isolated CRA demo: Log4j 2.14.1 to 2.26.1. Historical result, not a security guarantee.",
    heroFactCta: "Inspect the recorded result",
    pageToolsLabel: "Prefer Markdown or working with an agent?",
    expertiseTitle: "Where I can help",
    expertiseText:
      "Three connected areas where architecture, automation and evidence-based engineering meet.",
    projectTitle: "CRA Vulnerability Readiness Demo",
    projectText:
      "A reproducible Java demonstration showing how software dependencies can be inventoried, scanned for known vulnerabilities, remediated and rescanned.",
    projectEvidence:
      "Historical demonstration result: Log4j 2.14.1 recorded 9 OSV findings; Log4j 2.26.1 recorded 0 findings in the isolated, educational scenario.",
    projectPrimary: "View Live Demonstration",
    projectSource: "View Source Code",
    projectArticle: "Read Technical Article",
    latestTitle: "Recent writing",
    latestText:
      "Hands-on engineering notes, all based on working examples and reproducible commands.",
    latestAll: "All articles",
  },
  de: {
    metaTitle: "Spring Boot Upgrade & CVE-Fixes | Shahriar Robbani",
    metaDescription:
      "Unabhängiger Java-Berater. Ich aktualisiere Spring-Boot-Anwendungen nach dem OSS-Support-Ende und behebe bekannte Schwachstellen mit Pull Requests, Tests und Nachweis.",
    heroTitle: "Spring Boot aktualisiert. Schwachstellen behoben. Mit Nachweis.",
    heroStandfirst:
      "Unabhängiger Java-Berater. Ich aktualisiere Spring-Boot-Anwendungen, deren kostenloser Sicherheitssupport ausgelaufen ist, und behebe bekannte Schwachstellen mit Pull Requests, Tests und einem Vorher/Nachher-Bericht.",
    primaryCta: "Kostenlosen 30-Minuten-Check anfragen",
    secondaryCta: "Meine Arbeit ansehen",
    articlesCta: "Meine Artikel lesen",
    heroFactLabel: "Öffentliche Demo-Evidenz",
    heroFactValue: "9 → 0",
    heroFactNote:
      "OSV-Befunde vor und nach der Behebung in einer dokumentierten, isolierten CRA-Demo: Log4j 2.14.1 bis 2.26.1. Historisches Ergebnis, keine Sicherheitsgarantie.",
    heroFactCta: "Dokumentiertes Ergebnis ansehen",
    pageToolsLabel: "Sie bevorzugen Markdown oder arbeiten mit einem Agenten?",
    expertiseTitle: "Wobei ich helfen kann",
    expertiseText:
      "Drei verbundene Bereiche, in denen Architektur, Automatisierung und evidenzbasierte Entwicklung zusammenkommen.",
    projectTitle: "CRA Vulnerability Readiness Demo",
    projectText:
      "Eine reproduzierbare Java-Demo, die zeigt, wie Softwareabhängigkeiten inventarisiert, auf bekannte Schwachstellen geprüft, behoben und erneut gescannt werden.",
    projectEvidence:
      "Historisches Demo-Ergebnis: Log4j 2.14.1 ergab 9 OSV-Befunde; Log4j 2.26.1 ergab 0 Befunde im isolierten, Lehrzwecken dienenden Szenario.",
    projectPrimary: "Live-Demo ansehen",
    projectSource: "Quellcode ansehen",
    projectArticle: "Technischen Artikel lesen",
    latestTitle: "Aktuelle Artikel",
    latestText:
      "Praxisnahe Engineering-Notizen, alle auf lauffähigen Beispielen und reproduzierbaren Befehlen aufgebaut.",
    latestAll: "Alle Artikel",
  },
};

export interface OfferContent {
  badge?: string;
  title: string;
  scope?: string;
  audience?: string;
  summary?: string;
  deliverablesTitle?: string;
  deliverables?: string[];
  firstStepTitle?: string;
  firstStep?: string;
  pricing?: string;
  note?: string;
}

export interface SupportStatusContent {
  title: string;
  asOfLabel: string;
  asOf: string;
  sourceLabel: string;
  sourceUrl: string;
  branchLabel: string;
  endOfSupportLabel: string;
  rows: { branch: string; endOfOssSupport: string }[];
  note: string;
}

export interface OffersContent {
  sectionTitle: string;
  sectionIntro: string;
  primaryBadge: string;
  offers: OfferContent[];
  supportStatus: SupportStatusContent;
  moreServicesLabel: string;
  moreServicesText: string;
  moreServicesLinkLabel: string;
  primaryCta: string;
  availabilityNote: string;
  serviceSchemaName: string;
  serviceSchemaDescription: string;
}

const verifiedSpringBootSupportRows = [
  { branch: "4.2.x", endOfOssSupport: "2027-12" },
  { branch: "4.1.x", endOfOssSupport: "2027-07" },
  { branch: "4.0.x", endOfOssSupport: "2026-12" },
  { branch: "3.5.x", endOfOssSupport: "2026-06" },
  { branch: "3.4.x", endOfOssSupport: "2025-12" },
  { branch: "3.3.x", endOfOssSupport: "2025-06" },
  { branch: "2.7.x", endOfOssSupport: "2023-06" },
];

export const offersContent: Localized<OffersContent> = {
  en: {
    sectionTitle: "What I offer",
    sectionIntro:
      "Focused, fixed-scope sprints for Java teams that need a working result, not a slide deck.",
    primaryBadge: "Main offer",
    offers: [
      {
        title: "Spring Boot Upgrade & CVE Fix Sprint",
        audience:
          "For teams on Spring Boot versions whose free (OSS) security support has ended or is ending.",
        summary:
          "Upgrade (e.g. 2.7 → 3.x/4.x, Java 17+, javax → jakarta) and fix known vulnerabilities.",
        deliverablesTitle: "Deliverables",
        deliverables: [
          "Pull requests on your CI",
          "Passing tests",
          "Before/after vulnerability report (OSV-Scanner/CycloneDX)",
          "Note on remaining risks",
        ],
        firstStepTitle: "Free first step",
        firstStep:
          "30-minute build-file check: send your pom.xml or build.gradle and get a one-page reply with version, support status, upgrade path and risks.",
        pricing: "Fixed price per application, agreed after the check.",
        note: "I do not promise zero vulnerabilities.",
      },
      {
        title: "CRA Reporting-Readiness Sprint",
        scope: "About 2 weeks, fixed scope",
        summary: "Technical readiness for CRA vulnerability reporting.",
        deliverablesTitle: "Scope",
        deliverables: [
          "SBOM pipeline (CycloneDX)",
          "Vulnerability intake: security.txt, disclosure policy, triage workflow",
          "24-hour reporting runbook with one tabletop exercise",
          "Short roadmap",
        ],
        note: "Technical readiness only. No legal advice, no certification.",
      },
      {
        title: "AI Pilot for existing applications",
        scope: "On request · 2-3 weeks · one narrow use case · fixed price",
        summary: "A controlled pilot inside an existing application.",
        deliverablesTitle: "Guardrails",
        deliverables: [
          "Read-only first",
          "Human approval before the AI changes, sends or deletes anything",
          "Agreed data boundaries",
          "EU-hosted models where personal data is involved",
          "Working demo promised, not a business result",
        ],
      },
    ],
    supportStatus: {
      title: "Spring Boot support status",
      asOfLabel: "As of",
      asOf: "2026-12-26",
      sourceLabel: "Source: spring.io — Spring Boot support",
      sourceUrl: "https://spring.io/projects/spring-boot#support",
      branchLabel: "Branch",
      endOfSupportLabel: "End of OSS support",
      rows: verifiedSpringBootSupportRows,
      note: "Only dates from the spring.io support table.",
    },
    moreServicesLabel: "More services",
    moreServicesText:
      "Architecture reviews, AI integration assessments, vulnerability-management workflows and implementation reviews on request.",
    moreServicesLinkLabel: "View consulting",
    primaryCta: "Book a free 30-minute build-file check",
    availabilityNote:
      "I take on selected engagements alongside my full-time employment. I reply within 2 working days.",
    serviceSchemaName: "Spring Boot Upgrade & CVE Fix Sprint",
    serviceSchemaDescription:
      "Spring Boot upgrades, known vulnerability fixes, and technical CRA reporting-readiness support for Java teams.",
  },
  de: {
    sectionTitle: "Was ich anbiete",
    sectionIntro:
      "Fokussierte Sprints mit festem Umfang für Java-Teams, die ein funktionierendes Ergebnis brauchen – keine Präsentation.",
    primaryBadge: "Hauptangebot",
    offers: [
      {
        title: "Spring Boot Upgrade- & CVE-Fix-Sprint",
        audience:
          "Für Teams, deren Spring-Boot-Versionen keinen kostenlosen Sicherheitssupport (OSS) mehr haben oder deren Support ausläuft.",
        summary:
          "Upgrade (z. B. 2.7 → 3.x/4.x, Java 17+, javax → jakarta) und Behebung bekannter Schwachstellen.",
        deliverablesTitle: "Ergebnisse",
        deliverables: [
          "Pull Requests in Ihrer CI",
          "Tests laufen durch",
          "Vorher/Nachher-Bericht zu Schwachstellen (OSV-Scanner/CycloneDX)",
          "Hinweis auf verbleibende Risiken",
        ],
        firstStepTitle: "Kostenloser erster Schritt",
        firstStep:
          "30-minütiger Build-Datei-Check: Sie senden pom.xml oder build.gradle und erhalten eine einseitige Rückmeldung zu Version, Support-Status, Upgrade-Pfad und Risiken.",
        pricing: "Festpreis pro Anwendung, vereinbart nach dem Check.",
        note: "Ich verspreche keine null Schwachstellen.",
      },
      {
        title: "CRA-Reporting-Readiness-Sprint",
        scope: "Etwa 2 Wochen, fester Umfang",
        summary: "Technische Vorbereitung auf die Meldeabläufe der CRA.",
        deliverablesTitle: "Umfang",
        deliverables: [
          "SBOM-Pipeline (CycloneDX)",
          "Schwachstellen-Eingang: security.txt, Offenlegungsrichtlinie, Triage-Workflow",
          "24-Stunden-Melderunbook mit einer Tabletop-Übung",
          "Kurze Roadmap",
        ],
        note: "Nur technische Vorbereitung. Keine Rechtsberatung, keine Zertifizierung.",
      },
      {
        title: "KI-Pilot für bestehende Anwendungen",
        scope: "Auf Anfrage · 2–3 Wochen · ein eng abgegrenzter Use Case · Festpreis",
        summary: "Ein kontrollierter Pilot in einer bestehenden Anwendung.",
        deliverablesTitle: "Leitplanken",
        deliverables: [
          "Zuerst nur lesend",
          "Menschliche Freigabe, bevor die KI etwas ändert, versendet oder löscht",
          "Vereinbarte Datengrenzen",
          "EU-gehostete Modelle, wenn personenbezogene Daten betroffen sind",
          "Funktionierende Demo zugesagt, kein Geschäftsergebnis",
        ],
      },
    ],
    supportStatus: {
      title: "Spring-Boot-Supportstatus",
      asOfLabel: "Stand",
      asOf: "2026-12-26",
      sourceLabel: "Quelle: spring.io — Spring Boot Support",
      sourceUrl: "https://spring.io/projects/spring-boot#support",
      branchLabel: "Zweig",
      endOfSupportLabel: "Ende des OSS-Supports",
      rows: verifiedSpringBootSupportRows,
      note: "Nur Daten aus der Support-Tabelle von spring.io.",
    },
    moreServicesLabel: "Weitere Leistungen",
    moreServicesText:
      "Architektur-Reviews, Bewertungen von KI-Integrationen, Schwachstellenmanagement-Workflows und Reviews von Umsetzungen auf Anfrage.",
    moreServicesLinkLabel: "Beratung ansehen",
    primaryCta: "Kostenlosen 30-Minuten-Check anfragen",
    availabilityNote:
      "Ich übernehme ausgewählte Projekte neben meiner Festanstellung. Ich antworte innerhalb von 2 Werktagen.",
    serviceSchemaName: "Spring Boot Upgrade- & CVE-Fix-Sprint",
    serviceSchemaDescription:
      "Spring-Boot-Upgrades, Behebung bekannter Schwachstellen und technische CRA-Meldebereitschaft für Java-Teams.",
  },
};

export interface ExpertiseArea {
  title: string;
  summary: string;
  problems: string[];
  links: { label: string; href: string }[];
}

export interface ExpertiseContent {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  areas: ExpertiseArea[];
  noteTitle: string;
  note: string;
  consultingTitle: string;
  consultingText: string;
  primaryCta: string;
  consultingCta: string;
}

export const expertiseContent: Localized<ExpertiseContent> = {
  en: {
    metaTitle: "Software Architecture, AI & Supply Chain | Shahriar Robbani",
    metaDescription:
      "Technical focus: enterprise software architecture with Java and Spring Boot, AI engineering and automation, and software supply chain security with SBOMs.",
    title: "Engineering focus",
    intro:
      "I work at the intersection of application architecture, automation and software supply-chain security. Each area below describes the problems I focus on and the practical evidence behind my work.",
    areas: [
      {
        title: "Enterprise Software Engineering",
        summary:
          "Building and reviewing Java and Spring Boot systems that stay understandable and reliable as requirements and teams change.",
        problems: [
          "Software architecture and clear system boundaries",
          "Java and Spring Boot application design",
          "Application modernization without big-bang rewrites",
          "System integration and dependable interfaces",
          "Maintainability, operability and reliability",
        ],
        links: [
          { label: "Spring Boot topic hub", href: "/topics/spring-boot" },
          { label: "Spring Boot articles", href: "/blog" },
        ],
      },
      {
        title: "AI Engineering & Automation",
        summary:
          "Exploring practical ways to integrate AI models and agents into enterprise software without losing control, observability or sound system design.",
        problems: [
          "Enterprise AI integration and system boundaries",
          "Retrieval-augmented generation over real knowledge sources",
          "AI agents and controlled workflows",
          "Practical automation of repetitive engineering work",
          "Architecture, evaluation and safe failure modes for AI systems",
        ],
        links: [{ label: "Articles", href: "/blog" }],
      },
      {
        title: "Software Supply Chain Security",
        summary:
          "Turning dependency inventory, vulnerability data and remediation evidence into a repeatable engineering workflow.",
        problems: [
          "SBOM generation from real builds",
          "Vulnerability detection and monitoring workflows",
          "CVE investigation and triage records",
          "Remediation verification with before-and-after evidence",
          "Technical readiness for CRA vulnerability-handling processes",
        ],
        links: [
          { label: "SBOM topic hub", href: "/topics/sbom" },
          { label: "CRA readiness demo project", href: "/projects" },
        ],
      },
    ],
    noteTitle: "Scope and evidence",
    note:
      "I am currently exploring AI engineering through experiments and writing; published AI work will appear under Articles as it is completed. My supply-chain work is technical engineering support, not legal advice or CRA compliance certification. Claims on this site are limited to what is documented and reproducible.",
    consultingTitle: "Need focused engineering help?",
    consultingText:
      "I offer selected consulting engagements around architecture reviews, AI integration assessments and vulnerability-management workflows.",
    primaryCta: "Book a free 30-minute build-file check",
    consultingCta: "View consulting",
  },
  de: {
    metaTitle: "Softwarearchitektur, KI & Lieferkette | Shahriar Robbani",
    metaDescription:
      "Fachliche Schwerpunkte: Enterprise-Softwarearchitektur mit Java und Spring Boot, KI-Entwicklung und Automatisierung sowie Software-Lieferkettensicherheit.",
    title: "Fachlicher Fokus",
    intro:
      "Ich arbeite an der Schnittstelle von Anwendungsarchitektur, Automatisierung und Software-Lieferkettensicherheit. Die folgenden Bereiche beschreiben die Probleme, auf die ich mich konzentriere, und die praktische Grundlage meiner Arbeit.",
    areas: [
      {
        title: "Enterprise-Softwareentwicklung",
        summary:
          "Java- und Spring-Boot-Systeme bauen und prüfen, die verständlich und zuverlässig bleiben, wenn sich Anforderungen und Teams ändern.",
        problems: [
          "Softwarearchitektur und klare Systemgrenzen",
          "Java- und Spring-Boot-Anwendungsdesign",
          "Anwendungsmodernisierung ohne Big-Bang-Umbau",
          "Systemintegration und belastbare Schnittstellen",
          "Wartbarkeit, Betreibbarkeit und Zuverlässigkeit",
        ],
        links: [
          { label: "Spring-Boot-Themenschwerpunkt", href: "/topics/spring-boot" },
          { label: "Spring-Boot-Artikel", href: "/blog" },
        ],
      },
      {
        title: "KI-Entwicklung & Automatisierung",
        summary:
          "Praktische Wege untersuchen, KI-Modelle und Agenten in Enterprise-Software zu integrieren, ohne Kontrolle, Beobachtbarkeit und sauberes Systemdesign zu verlieren.",
        problems: [
          "Enterprise-KI-Integration und Systemgrenzen",
          "Retrieval-Augmented Generation über echte Wissensquellen",
          "KI-Agenten und kontrollierte Workflows",
          "Praktische Automatisierung wiederkehrender Engineering-Arbeit",
          "Architektur, Evaluierung und sichere Fehlerbilder für KI-Systeme",
        ],
        links: [{ label: "Artikel", href: "/blog" }],
      },
      {
        title: "Software-Lieferkettensicherheit",
        summary:
          "Abhängigkeitsinventar, Schwachstellendaten und Behebungsevidenz in einen wiederholbaren Engineering-Workflow überführen.",
        problems: [
          "SBOM-Erzeugung aus echten Builds",
          "Workflows für Schwachstellenerkennung und -überwachung",
          "CVE-Untersuchungen und Triage-Dokumentation",
          "Überprüfung von Behebungen mit Vorher-Nachher-Evidenz",
          "Technische Vorbereitung auf CRA-Prozesse für den Umgang mit Schwachstellen",
        ],
        links: [
          { label: "SBOM-Themenschwerpunkt", href: "/topics/sbom" },
          { label: "CRA-Readiness-Demoprojekt", href: "/projects" },
        ],
      },
    ],
    noteTitle: "Umfang und Evidenz",
    note:
      "KI-Entwicklung erkunde ich derzeit durch Experimente und Artikel; veröffentlichte KI-Arbeiten erscheinen nach Fertigstellung unter Artikel. Meine Arbeit an der Lieferkette ist technische Unterstützung – keine Rechtsberatung und keine CRA-Konformitätszertifizierung. Aussagen auf dieser Website beschränken sich auf dokumentierte und reproduzierbare Ergebnisse.",
    consultingTitle: "Brauchen Sie fokussierte Engineering-Unterstützung?",
    consultingText:
      "Ich biete ausgewählte Beratungsengagements rund um Architektur-Reviews, Bewertungen von KI-Integrationen und Workflows für Schwachstellenmanagement an.",
    primaryCta: "Kostenlosen 30-Minuten-Check anfragen",
    consultingCta: "Beratung ansehen",
  },
};

export interface ProjectContent {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  name: string;
  summary: string;
  componentsTitle: string;
  components: string[];
  demonstrationTitle: string;
  beforeLabel: string;
  beforeValue: string;
  afterLabel: string;
  afterValue: string;
  beforeNote: string;
  afterNote: string;
  disclaimer: string;
  actions: {
    live: string;
    source: string;
    article: string;
  };
  moreTitle: string;
  moreText: string;
}

export const projectContent: Localized<ProjectContent> = {
  en: {
    metaTitle: "Projects | CRA Readiness Demo | Shahriar Robbani",
    metaDescription:
      "Featured engineering project: CRA Vulnerability Readiness Demo with Java 27, Spring Boot, CycloneDX, OSV-Scanner, a Java CVE Reporter and GitHub Actions.",
    title: "Built, measured, and reproducible",
    intro:
      "I prefer projects with public source code, reproducible commands and inspectable results. Only work I can link to is listed here.",
    name: "CRA Vulnerability Readiness Demo",
    summary:
      "A reproducible Java demonstration showing how software dependencies can be inventoried, scanned for known vulnerabilities, remediated, and rescanned.",
    componentsTitle: "Technical components",
    components: [
      "JDK 27",
      "Spring Boot",
      "CycloneDX",
      "OSV-Scanner",
      "Java CVE Reporter",
      "GitHub Actions",
    ],
    demonstrationTitle: "Recorded remediation demonstration",
    beforeLabel: "Log4j 2.14.1 — isolated vulnerable demo",
    beforeValue: "9 vulnerability findings in the recorded test",
    afterLabel: "Log4j 2.26.1 — remediated demo",
    afterValue: "0 findings in the recorded remediation scan",
    beforeNote: "2026-12-24 · OSV-Scanner package/advisory matches including CVE-2021-44228",
    afterNote: "2026-12-24 · Clean rescan for the scanned SBOM and advisory data at scan time",
    disclaimer:
      "These are historical demonstration results, not claims of universal security. The vulnerable Log4j 2.14.1 dependency exists only in an isolated educational project and is never part of the main Spring Boot application. Zero findings do not prove a product is secure. Scanner findings do not prove reachability or exploitability, and CRA reporting decisions require human assessment.",
    actions: {
      live: "View Live Demonstration",
      source: "View Source Code",
      article: "Read Technical Article",
    },
    moreTitle: "More projects",
    moreText:
      "Additional projects will be added only when they have public source code and useful evidence to inspect.",
  },
  de: {
    metaTitle: "Projekte | CRA-Readiness-Demo | Shahriar Robbani",
    metaDescription:
      "Ausgewähltes Engineering-Projekt: CRA Vulnerability Readiness Demo mit JDK 27, Spring Boot, CycloneDX, OSV-Scanner, Java CVE Reporter und GitHub Actions.",
    title: "Gebaut, gemessen und reproduzierbar",
    intro:
      "Mir sind Projekte mit öffentlichem Quellcode, reproduzierbaren Befehlen und überprüfbaren Ergebnissen wichtig. Hier stehen nur Arbeiten, auf die ich verlinken kann.",
    name: "CRA Vulnerability Readiness Demo",
    summary:
      "Eine reproduzierbare Java-Demo, die zeigt, wie Softwareabhängigkeiten inventarisiert, auf bekannte Schwachstellen geprüft, behoben und erneut gescannt werden.",
    componentsTitle: "Technische Komponenten",
    components: [
      "JDK 27",
      "Spring Boot",
      "CycloneDX",
      "OSV-Scanner",
      "Java CVE Reporter",
      "GitHub Actions",
    ],
    demonstrationTitle: "Dokumentierte Behebungs-Demo",
    beforeLabel: "Log4j 2.14.1 – isolierte verwundbare Demo",
    beforeValue: "9 Schwachstellenbefunde im dokumentierten Test",
    afterLabel: "Log4j 2.26.1 – behobene Demo",
    afterValue: "0 Befunde im dokumentierten Rescan",
    beforeNote: "24.12.2026 · OSV-Scanner-Paket-/Advisory-Treffer inklusive CVE-2021-44228",
    afterNote: "24.12.2026 · Sauberer Rescan für die geprüfte SBOM und den Advisory-Stand zum Scanzeitpunkt",
    disclaimer:
      "Diese Ergebnisse dokumentieren einen historischen Demonstrationslauf und behaupten keine allgemeine Sicherheit. Die verwundbare Abhängigkeit Log4j 2.14.1 existiert nur in einem isolierten Lehrprojekt und ist nie Teil der Haupt-Spring-Boot-Anwendung. Null Befunde beweisen nicht, dass ein Produkt sicher ist. Scanner-Befunde beweisen weder Erreichbarkeit noch Ausnutzbarkeit; Entscheidungen zu CRA-Meldungen erfordern menschliche Bewertung.",
    actions: {
      live: "Live-Demo ansehen",
      source: "Quellcode ansehen",
      article: "Technischen Artikel lesen",
    },
    moreTitle: "Weitere Projekte",
    moreText:
      "Weitere Projekte folgen erst, wenn öffentlicher Quellcode und nützliche überprüfbare Belege vorliegen.",
  },
};

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ConsultingContent {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  limitsTitle: string;
  limitsText: string;
  faqs: FaqItem[];
  ctaTitle: string;
  ctaText: string;
}

export const consultingContent: Localized<ConsultingContent> = {
  en: {
    metaTitle: "Spring Boot Upgrade, CVE Fix & CRA Readiness | Shahriar Robbani",
    metaDescription:
      "Independent Java consulting for Spring Boot upgrades, known CVE fixes and CRA reporting readiness, with pull requests, tests and before/after evidence.",
    title: "Spring Boot upgrades, CVE fixes and CRA reporting readiness",
    intro:
      "I am Shahriar Robbani, an independent Java consultant. I help teams upgrade Spring Boot applications after free security support ends, fix known vulnerabilities with pull requests and tests, and prepare technical CRA reporting workflows. I work alongside my full-time employment and reply within 2 working days.",
    limitsTitle: "Clear boundaries",
    limitsText:
      "Consulting covers technical engineering work. It does not provide legal advice, CRA compliance certification, or emergency incident-response services. CRA-related work is technical readiness support only.",
    faqs: [
      {
        question: "How does the free 30-minute build-file check work?",
        answer:
          "Send your pom.xml or build.gradle. I reply within 2 working days with a one-page summary: Spring Boot version, OSS support status, upgrade path and key risks. There is no obligation to continue.",
      },
      {
        question: "Do you work remotely?",
        answer:
          "Yes. Upgrades, reviews and implementation work are delivered remotely. Working rhythm, checkpoints and handover materials are agreed in the proposal.",
      },
      {
        question: "Do you provide CRA compliance certification or legal advice?",
        answer:
          "No. My work is technical engineering support for dependency inventory, vulnerability management and remediation evidence. Legal interpretation and formal compliance decisions remain with your legal and compliance owners.",
      },
      {
        question: "Can you promise zero vulnerabilities or a business result for an AI pilot?",
        answer:
          "No. I fix known vulnerabilities within the agreed scope and document remaining risks. An AI pilot is judged on a working demo, not a promised business outcome.",
      },
    ],
    ctaTitle: "Ready for a build-file check?",
    ctaText:
      "Send your pom.xml or build.gradle and tell me which application is affected. I reply within 2 working days.",
  },
  de: {
    metaTitle: "Spring-Boot-Beratung: Upgrade & CVE-Fixes | Shahriar Robbani",
    metaDescription:
      "Unabhängige Java-Beratung für Spring-Boot-Upgrades, bekannte CVE-Fixes und technische CRA-Meldebereitschaft – mit Pull Requests, Tests und Vorher/Nachher-Nachweis.",
    title: "Spring-Boot-Upgrades, CVE-Fixes und CRA-Meldebereitschaft",
    intro:
      "Ich bin Shahriar Robbani, unabhängiger Java-Berater. Ich unterstütze Teams bei Spring-Boot-Upgrades nach dem Ende des kostenlosen Sicherheitssupports, behebe bekannte Schwachstellen mit Pull Requests und Tests und bereite technische CRA-Meldeabläufe vor. Ich arbeite neben meiner Festanstellung und antworte innerhalb von 2 Werktagen.",
    limitsTitle: "Klare Grenzen",
    limitsText:
      "Die Beratung umfasst technische Engineering-Arbeit. Sie beinhaltet keine Rechtsberatung, keine CRA-Konformitätszertifizierung und keine Notfall-Soforthilfe bei Sicherheitsvorfällen. CRA-bezogene Arbeit ist ausschließlich technische Vorbereitungsunterstützung.",
    faqs: [
      {
        question: "Wie läuft der kostenlose 30-minütige Build-Datei-Check ab?",
        answer:
          "Sie senden pom.xml oder build.gradle. Ich antworte innerhalb von 2 Werktagen mit einer einseitigen Zusammenfassung: Spring-Boot-Version, OSS-Supportstatus, Upgrade-Pfad und wichtigste Risiken. Eine weitere Zusammenarbeit ist optional.",
      },
      {
        question: "Arbeiten Sie remote?",
        answer:
          "Ja. Upgrades, Reviews und Umsetzungsarbeiten finden remote statt. Arbeitsrhythmus, Checkpoints und Übergabeunterlagen werden im Angebot abgestimmt.",
      },
      {
        question: "Bieten Sie CRA-Konformitätszertifizierung oder Rechtsberatung an?",
        answer:
          "Nein. Meine Arbeit ist technische Engineering-Unterstützung für Abhängigkeitsinventar, Schwachstellenmanagement und Behebungsevidenz. Rechtliche Bewertung und formale Compliance-Entscheidungen bleiben bei Ihren Rechts- und Compliance-Verantwortlichen.",
      },
      {
        question: "Können Sie null Schwachstellen oder ein Geschäftsergebnis für einen KI-Piloten zusagen?",
        answer:
          "Nein. Ich behebe bekannte Schwachstellen im vereinbarten Umfang und dokumentiere verbleibende Risiken. Ein KI-Pilot wird an einer funktionierenden Demo gemessen, nicht an einem zugesagten Geschäftsergebnis.",
      },
    ],
    ctaTitle: "Bereit für den Build-Datei-Check?",
    ctaText:
      "Senden Sie pom.xml oder build.gradle und nennen Sie die betroffene Anwendung. Ich antworte innerhalb von 2 Werktagen.",
  },
};

export const contactPageContent: Localized<{
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  topicsLabel: string;
  topics: { consulting: string; collaboration: string; speaking: string; questions: string };
  labels: { name: string; email: string; topic: string; message: string; send: string; sending: string; success: string; error: string };
  errors: {
    summaryTitle: string;
    summary: string;
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    messageRequired: string;
  };
  placeholders: { name: string; email: string; message: string };
  privacyNote: string;
}> = {
  en: {
    metaTitle: "Contact | Shahriar Robbani — Consulting & Collaboration",
    metaDescription:
      "Contact Shahriar Robbani about consulting inquiries, technical collaboration, speaking or workshops, or questions about published work.",
    title: "Contact",
    intro:
      "Use the form for consulting inquiries, technical collaboration, speaking or workshop requests, or questions about published work. Share your goal, context and timeline; I reply within 2 working days.",
    topicsLabel: "What is this about?",
    topics: {
      consulting: "Consulting inquiry",
      collaboration: "Technical collaboration",
      speaking: "Speaking or workshop",
      questions: "Question about published work",
    },
    labels: {
      name: "Name",
      email: "Email",
      topic: "Topic",
      message: "Message",
      send: "Send message",
      sending: "Sending...",
      success: "Thank you. Your message has been sent. I will reply within 2 working days.",
      error: "The message could not be sent. Please try again later.",
    },
    errors: {
      summaryTitle: "There is a problem with the form",
      summary: "Please check the highlighted fields and try again.",
      nameRequired: "Enter your name.",
      emailRequired: "Enter your email address.",
      emailInvalid: "Enter a valid email address, such as name@example.com.",
      messageRequired: "Enter a message.",
    },
    placeholders: {
      name: "Your name",
      email: "you@example.com",
      message: "Tell me what you are working on, what is getting in the way, and what a good outcome looks like...",
    },
    privacyNote:
      "Your details are used only to respond to your inquiry. Do not include confidential information, customer data or active vulnerability details.",
  },
  de: {
    metaTitle: "Kontakt | Shahriar Robbani — Beratung & Zusammenarbeit",
    metaDescription:
      "Kontakt zu Shahriar Robbani: Beratungsanfragen, technische Zusammenarbeit, Vorträge oder Workshops sowie Fragen zu veröffentlichten Arbeiten.",
    title: "Kontakt",
    intro:
      "Nutzen Sie das Formular für Beratungsanfragen, technische Zusammenarbeit, Vorträge oder Workshops oder Fragen zu veröffentlichten Arbeiten. Nennen Sie Ziel, Kontext und Zeitrahmen; ich antworte innerhalb von 2 Werktagen.",
    topicsLabel: "Worum geht es?",
    topics: {
      consulting: "Beratungsanfrage",
      collaboration: "Technische Zusammenarbeit",
      speaking: "Vortrag oder Workshop",
      questions: "Frage zu veröffentlichten Arbeiten",
    },
    labels: {
      name: "Name",
      email: "E-Mail",
      topic: "Thema",
      message: "Nachricht",
      send: "Nachricht senden",
      sending: "Wird gesendet...",
      success: "Vielen Dank. Ihre Nachricht wurde gesendet. Ich antworte innerhalb von 2 Werktagen.",
      error: "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.",
    },
    errors: {
      summaryTitle: "Das Formular enthält Fehler",
      summary: "Bitte prüfen Sie die markierten Felder und versuchen Sie es erneut.",
      nameRequired: "Geben Sie Ihren Namen ein.",
      emailRequired: "Geben Sie Ihre E-Mail-Adresse ein.",
      emailInvalid: "Geben Sie eine gültige E-Mail-Adresse ein, z. B. name@beispiel.de.",
      messageRequired: "Geben Sie eine Nachricht ein.",
    },
    placeholders: {
      name: "Ihr Name",
      email: "sie@beispiel.de",
      message: "Beschreiben Sie, woran Sie arbeiten, was Sie ausbremst und wie ein gutes Ergebnis aussieht...",
    },
    privacyNote:
      "Ihre Angaben werden nur zur Beantwortung Ihrer Anfrage verwendet. Bitte senden Sie keine vertraulichen Informationen, Kundendaten oder Details zu aktiven Schwachstellen.",
  },
};
