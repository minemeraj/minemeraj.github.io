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
  consultingTitle: string;
  consultingText: string;
  consultingCta: string;
  consultingMore: string;
}

export const homeContent: Localized<HomeContent> = {
  en: {
    metaTitle: "Shahriar Robbani | Software Engineering Consultant",
    metaDescription:
      "Independent software engineering and technology consulting by Shahriar Robbani: architecture reviews, Java and Spring Boot, AI integration assessments, and software supply chain security. Practical articles and public projects.",
    heroTitle:
      "Software architecture and secure delivery for Java and Spring Boot teams",
    heroStandfirst:
      "I'm Shahriar Robbani, an independent software engineering consultant. I help teams review complex systems, assess practical AI integration, and turn dependency and vulnerability data into repeatable engineering workflows.",
    primaryCta: "Discuss a project",
    secondaryCta: "View projects",
    articlesCta: "Read articles",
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
    consultingTitle: "Practical help on focused engineering problems",
    consultingText:
      "Architecture reviews, AI integration assessments, vulnerability-management workflows and implementation reviews — scoped as focused engagements alongside my full-time work.",
    consultingCta: "Discuss a project",
    consultingMore: "View consulting",
  },
  de: {
    metaTitle: "Shahriar Robbani | Software- und Technologieberatung",
    metaDescription:
      "Unabhängige Software- und Technologieberatung von Shahriar Robbani: Architektur-Reviews, Java und Spring Boot, Bewertung von KI-Integrationen und Software-Lieferkettensicherheit. Praxisnahe Artikel und öffentliche Projekte.",
    heroTitle:
      "Softwarearchitektur und sichere Auslieferung für Java- und Spring-Boot-Teams",
    heroStandfirst:
      "Ich bin Shahriar Robbani, unabhängiger Berater für Software Engineering. Ich helfe Teams, komplexe Systeme zu prüfen, KI-Integrationen praktisch zu bewerten und Abhängigkeits- und Schwachstellendaten in wiederholbare Engineering-Workflows zu überführen.",
    primaryCta: "Projekt besprechen",
    secondaryCta: "Projekte ansehen",
    articlesCta: "Artikel lesen",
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
    consultingTitle: "Praktische Unterstützung bei fokussierten Engineering-Problemen",
    consultingText:
      "Architektur-Reviews, Bewertungen von KI-Integrationen, Workflows für Schwachstellenmanagement und Reviews von Umsetzungen – als fokussierte Engagements neben meiner Festanstellung.",
    consultingCta: "Projekt besprechen",
    consultingMore: "Beratung ansehen",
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
    metaTitle: "Software Architecture, AI Engineering & Supply Chain Security | Shahriar Robbani",
    metaDescription:
      "Technical focus areas: enterprise software architecture with Java and Spring Boot, AI engineering and automation, and software supply chain security with SBOMs and vulnerability management.",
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
    primaryCta: "Discuss a project",
    consultingCta: "View consulting",
  },
  de: {
    metaTitle: "Softwarearchitektur, KI-Entwicklung & Lieferkettensicherheit | Shahriar Robbani",
    metaDescription:
      "Fachliche Schwerpunkte: Enterprise-Softwarearchitektur mit Java und Spring Boot, KI-Entwicklung und Automatisierung sowie Software-Lieferkettensicherheit mit SBOMs und Schwachstellenmanagement.",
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
    primaryCta: "Projekt besprechen",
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
  engagementsTitle: string;
  engagementsIntro: string;
  engagements: string[];
  assessmentTitle: string;
  assessmentSummary: string;
  assessmentSteps: string[];
  assessmentNote: string;
  availabilityTitle: string;
  availabilityText: string;
  limitsTitle: string;
  limitsText: string;
  faqs: FaqItem[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
}

export const consultingContent: Localized<ConsultingContent> = {
  en: {
    metaTitle: "Software Engineering Consulting | Shahriar Robbani",
    metaDescription:
      "Independent software engineering consulting for architecture reviews, AI integration assessments, vulnerability-management workflows, SBOM and CI/CD automation, and implementation reviews.",
    title: "Practical Engineering Support for Complex Software Problems",
    intro:
      "I am Shahriar Robbani, an independent software engineering and technology consultant. I help teams reason about complex software systems and turn unclear engineering problems into concrete, workable next steps.",
    engagementsTitle: "Focused engagements",
    engagementsIntro:
      "I can discuss focused engagements involving:",
    engagements: [
      "Software architecture reviews",
      "AI integration assessments",
      "Vulnerability-management workflows",
      "SBOM and CI/CD automation",
      "Technical implementation reviews",
    ],
    assessmentTitle: "Software Vulnerability Readiness Assessment",
    assessmentSummary:
      "A proposed technical assessment for teams that need a clearer view of how they inventory dependencies, detect vulnerabilities, triage findings and verify remediation.",
    assessmentSteps: [
      "Review dependency inventory and SBOM generation.",
      "Evaluate vulnerability detection workflows.",
      "Review engineering triage and remediation processes.",
      "Assess CI/CD integration.",
      "Identify technical gaps and priorities.",
      "Deliver actionable recommendations.",
    ],
    assessmentNote:
      "Scope, deliverables and timing are agreed in a short proposal before work begins. No pricing is published here, and this assessment is not legal advice or a compliance certification.",
    availabilityTitle: "Availability",
    availabilityText:
      "I take on selected, focused engagements alongside my full-time employment. I do not offer 24/7 availability or emergency security incident response.",
    limitsTitle: "Clear boundaries",
    limitsText:
      "Consulting covers technical engineering work. It does not provide legal advice, CRA compliance certification, or emergency incident-response services. CRA-related work is technical readiness support only.",
    faqs: [
      {
        question: "How does an engagement start?",
        answer:
          "We start with a short conversation about your goal, constraints and timeline. If there is a fit, you receive a short proposal describing scope, deliverables and schedule. Work begins after that scope is agreed.",
      },
      {
        question: "Do you work remotely?",
        answer:
          "Yes. Reviews, assessments and implementation work are delivered remotely. Working rhythm, checkpoints and handover materials are agreed in the proposal.",
      },
      {
        question: "Do you provide CRA compliance certification or legal advice?",
        answer:
          "No. My work is technical engineering support for dependency inventory, vulnerability management and remediation evidence. Legal interpretation and formal compliance decisions remain with your legal and compliance owners.",
      },
      {
        question: "Can you help with AI integration?",
        answer:
          "I can assess architecture, integration points, evaluation needs and operational risks for AI initiatives. I present this as an assessment of engineering feasibility and risks, not as a promise of a particular business outcome.",
      },
    ],
    ctaTitle: "Let's talk about the problem you need to solve.",
    ctaText:
      "Tell me what you are building, what is getting in the way, and what a good outcome looks like. I will reply with honest next steps.",
    ctaButton: "Discuss a project",
  },
  de: {
    metaTitle: "Software- und Technologieberatung | Shahriar Robbani",
    metaDescription:
      "Unabhängige Software-Engineering-Beratung für Architektur-Reviews, Bewertungen von KI-Integrationen, Workflows für Schwachstellenmanagement, SBOM- und CI/CD-Automatisierung sowie Umsetzungs-Reviews.",
    title: "Praktische Engineering-Unterstützung für komplexe Softwareprobleme",
    intro:
      "Ich bin Shahriar Robbani, unabhängiger Berater für Software Engineering und Technologie. Ich helfe Teams, komplexe Softwaresysteme zu durchdenken und unklare Engineering-Probleme in konkrete, umsetzbare nächste Schritte zu überführen.",
    engagementsTitle: "Fokussierte Engagements",
    engagementsIntro:
      "Ich kann fokussierte Engagements zu folgenden Themen besprechen:",
    engagements: [
      "Reviews von Softwarearchitekturen",
      "Bewertungen von KI-Integrationen",
      "Workflows für Schwachstellenmanagement",
      "SBOM- und CI/CD-Automatisierung",
      "Reviews technischer Umsetzungen",
    ],
    assessmentTitle: "Software Vulnerability Readiness Assessment",
    assessmentSummary:
      "Eine vorgeschlagene technische Bewertung für Teams, die einen klareren Überblick darüber brauchen, wie sie Abhängigkeiten inventarisieren, Schwachstellen erkennen, Befunde triagieren und Behebungen überprüfen.",
    assessmentSteps: [
      "Abhängigkeitsinventar und SBOM-Erzeugung prüfen.",
      "Workflows zur Schwachstellenerkennung bewerten.",
      "Technische Triage- und Behebungsprozesse prüfen.",
      "CI/CD-Integration bewerten.",
      "Technische Lücken und Prioritäten identifizieren.",
      "Umsetzbare Empfehlungen liefern.",
    ],
    assessmentNote:
      "Umfang, Ergebnisse und Zeitplan werden vor Beginn in einem kurzen Angebot abgestimmt. Hier werden keine Preise veröffentlicht; diese Bewertung ist keine Rechtsberatung und keine Konformitätszertifizierung.",
    availabilityTitle: "Verfügbarkeit",
    availabilityText:
      "Ich übernehme ausgewählte, fokussierte Engagements neben meiner Festanstellung. Ich biete keine 24/7-Erreichbarkeit und keine Notfall-Soforthilfe bei Sicherheitsvorfällen an.",
    limitsTitle: "Klare Grenzen",
    limitsText:
      "Die Beratung umfasst technische Engineering-Arbeit. Sie beinhaltet keine Rechtsberatung, keine CRA-Konformitätszertifizierung und keine Notfall-Soforthilfe bei Sicherheitsvorfällen. CRA-bezogene Arbeit ist ausschließlich technische Vorbereitungsunterstützung.",
    faqs: [
      {
        question: "Wie beginnt eine Zusammenarbeit?",
        answer:
          "Wir starten mit einem kurzen Gespräch über Ihr Ziel, Ihre Rahmenbedingungen und Ihren Zeitplan. Wenn es passt, erhalten Sie ein kurzes Angebot mit Umfang, Ergebnissen und Ablauf. Die Arbeit beginnt, sobald der Umfang abgestimmt ist.",
      },
      {
        question: "Arbeiten Sie remote?",
        answer:
          "Ja. Reviews, Bewertungen und Umsetzungsarbeiten finden remote statt. Arbeitsrhythmus, Checkpoints und Übergabeunterlagen werden im Angebot abgestimmt.",
      },
      {
        question: "Bieten Sie CRA-Konformitätszertifizierung oder Rechtsberatung an?",
        answer:
          "Nein. Meine Arbeit ist technische Engineering-Unterstützung für Abhängigkeitsinventar, Schwachstellenmanagement und Behebungsevidenz. Rechtliche Bewertung und formale Compliance-Entscheidungen bleiben bei Ihren Rechts- und Compliance-Verantwortlichen.",
      },
      {
        question: "Können Sie bei KI-Integrationen helfen?",
        answer:
          "Ich kann Architektur, Integrationspunkte, Evaluierungsbedarf und Betriebsrisiken von KI-Initiativen bewerten. Ich verstehe das als Bewertung der technischen Machbarkeit und Risiken, nicht als Zusage eines bestimmten Geschäftsergebnisses.",
      },
    ],
    ctaTitle: "Sprechen wir über das Problem, das Sie lösen müssen.",
    ctaText:
      "Erzählen Sie mir, was Sie bauen, was Sie ausbremst und wie ein gutes Ergebnis aussieht. Ich antworte mit ehrlichen nächsten Schritten.",
    ctaButton: "Projekt besprechen",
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
    title: "Discuss a project",
    intro:
      "Use the form for consulting inquiries, technical collaboration, speaking or workshop requests, or questions about published work. Share your goal, context and timeline; I will reply when I can.",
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
      success: "Thank you. Your message has been sent. I will reply when I can.",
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
    title: "Projekt besprechen",
    intro:
      "Nutzen Sie das Formular für Beratungsanfragen, technische Zusammenarbeit, Vorträge oder Workshops oder Fragen zu veröffentlichten Arbeiten. Nennen Sie Ziel, Kontext und Zeitrahmen; ich antworte, sobald ich kann.",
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
      success: "Vielen Dank. Ihre Nachricht wurde gesendet. Ich antworte, sobald ich kann.",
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
