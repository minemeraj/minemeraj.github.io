import config from "@/config/config.json";

export type Locale = "en" | "de";

export const locales = ["en", "de"] as const;
export const defaultLocale: Locale = "en";

export const localeMeta: Record<
  Locale,
  { htmlLang: string; ogLocale: string; label: string }
> = {
  en: { htmlLang: "en", ogLocale: "en_US", label: "English" },
  de: { htmlLang: "de", ogLocale: "de_DE", label: "Deutsch" },
};

export const ui = {
  en: {
    site: {
      description: config.metadata.meta_description,
      authorBio: config.metadata.author_bio,
      authorJobTitle: config.metadata.author_job_title,
      orgDescription:
        "Tutorials, courses, workshops, and consulting for software supply chain security, Spring Boot, and developer tooling.",
      professionalDescription:
        "Technical tutorials, developer content, workshops, and consulting for secure software delivery.",
      copyright: config.params.copyright,
      contactSubject: config.params.contact_form_subject,
      rssTitle: `${config.site.title} RSS feed`,
      authorBioSentence: `I publish reproducible tutorials at ${config.site.title}.`,
    },
    nav: [
      { name: "Home", url: "/" },
      { name: "Tutorials", url: "/blog" },
      { name: "Courses", url: "/courses" },
      { name: "Services", url: "/services" },
      { name: "About", url: "/about" },
      { name: "Contact", url: "/contact" },
    ],
    footer: [
      { name: "Tutorials", url: "/blog" },
      { name: "Topics", url: "/topics" },
      { name: "Courses", url: "/courses" },
      { name: "Services", url: "/services" },
      { name: "About", url: "/about" },
      { name: "Contact", url: "/contact" },
      { name: "Privacy Policy", url: "/privacy-policy" },
    ],
    navButton: "Work with me",
    categoryLabels: {
      "software-supply-chain": "Software Supply Chain",
      "spring-boot": "Spring Boot",
      astro: "Astro",
    },
    tagLabels: {},
    common: {
      home: "Home",
      tutorials: "Tutorials",
      topics: "Topics",
      courses: "Courses",
      services: "Services",
      about: "About",
      contact: "Contact",
      privacyPolicy: "Privacy Policy",
      menuOpen: "Menu Open",
      menuClose: "Menu Close",
      search: "Search",
      switchLanguage: "Deutsch",
      switchLanguageAria: "Auf Deutsch wechseln",
    },
    blogCard: {
      readTutorial: "Read tutorial",
    },
    post: {
      updated: "Updated",
      faq: "Frequently asked questions",
      aboutAuthor: "About the author",
      writtenBy: "Written by",
      aboutMe: "About me",
      workWithMe: "Work with me",
      tags: "Tags",
      share: "Share",
      relatedPosts: "Related Posts",
    },
    pagination: {
      previous: "Previous",
      next: "Next",
    },
    sidebar: {
      categories: "Categories",
      tags: "Tags",
    },
    search: {
      placeholder: "Search...",
      navigate: "to navigate",
      select: "to select",
      results: "results",
      in: "in",
      seconds: "seconds",
      close: "to close",
      noResults: 'No results for "',
      startTyping: "Type something to search...",
    },
    schema: {
      personDescription: config.metadata.author_bio,
      knowsAbout: [
        "Software supply chain security",
        "Software bills of materials (SBOM)",
        "CycloneDX",
        "OWASP Dependency-Track",
        "Vulnerability management",
        "Spring Boot",
        "Java",
        "CI/CD",
        "GitHub Actions",
        "Astro",
        "Technical writing",
      ],
      availableLanguage: ["English"],
      areaServed: "Worldwide",
      coursesName: `Courses from ${config.site.title}`,
      servicesName: `Services from ${config.site.title}`,
    },
  },
  de: {
    site: {
      description:
        "Praxisnahe Tutorials zu SBOMs, CycloneDX, Dependency-Track, Spring Boot und Astro sowie Kurse und Beratung von Shahriar Robbani.",
      authorBio:
        "Softwareentwickler und technischer Redakteur mit Schwerpunkt auf SBOMs, Software-Lieferkettensicherheit, Spring Boot, CI/CD und Astro.",
      authorJobTitle: "Softwareentwickler und technischer Redakteur",
      orgDescription:
        "Tutorials, Kurse, Workshops und Beratung zu Software-Lieferkettensicherheit, Spring Boot und Entwickler-Tooling.",
      professionalDescription:
        "Technische Tutorials, Entwicklerinhalte, Workshops und Beratung für sichere Softwareauslieferung.",
      copyright: "c 2026 The Weekend Projects. Alle Rechte vorbehalten.",
      contactSubject: "Neue Anfrage über The Weekend Projects",
      rssTitle: `RSS-Feed von ${config.site.title}`,
      authorBioSentence: `Ich veröffentliche reproduzierbare Tutorials auf ${config.site.title}.`,
    },
    nav: [
      { name: "Start", url: "/" },
      { name: "Tutorials", url: "/blog" },
      { name: "Kurse", url: "/courses" },
      { name: "Leistungen", url: "/services" },
      { name: "Über mich", url: "/about" },
      { name: "Kontakt", url: "/contact" },
    ],
    footer: [
      { name: "Tutorials", url: "/blog" },
      { name: "Themen", url: "/topics" },
      { name: "Kurse", url: "/courses" },
      { name: "Leistungen", url: "/services" },
      { name: "Über mich", url: "/about" },
      { name: "Kontakt", url: "/contact" },
      { name: "Datenschutz", url: "/privacy-policy" },
    ],
    navButton: "Zusammenarbeiten",
    categoryLabels: {
      "software-supply-chain": "Software-Lieferkette",
      "spring-boot": "Spring Boot",
      astro: "Astro",
    },
    tagLabels: {
      "agent-discovery": "Agent-Discovery",
      "health-checks": "Healthchecks",
      production: "Produktion",
      security: "Sicherheit",
      "vulnerability-management": "Schwachstellenmanagement",
    },
    common: {
      home: "Start",
      tutorials: "Tutorials",
      topics: "Themen",
      courses: "Kurse",
      services: "Leistungen",
      about: "Über mich",
      contact: "Kontakt",
      privacyPolicy: "Datenschutz",
      menuOpen: "Menü öffnen",
      menuClose: "Menü schließen",
      search: "Suche",
      switchLanguage: "English",
      switchLanguageAria: "Auf Englisch wechseln",
    },
    blogCard: {
      readTutorial: "Tutorial lesen",
    },
    post: {
      updated: "Aktualisiert",
      faq: "Häufige Fragen",
      aboutAuthor: "Über den Autor",
      writtenBy: "Geschrieben von",
      aboutMe: "Über mich",
      workWithMe: "Zusammenarbeiten",
      tags: "Tags",
      share: "Teilen",
      relatedPosts: "Ähnliche Beiträge",
    },
    pagination: {
      previous: "Zurück",
      next: "Weiter",
    },
    sidebar: {
      categories: "Kategorien",
      tags: "Tags",
    },
    search: {
      placeholder: "Suchen...",
      navigate: "navigieren",
      select: "auswählen",
      results: "Ergebnisse",
      in: "in",
      seconds: "Sekunden",
      close: "zum Schließen",
      noResults: 'Keine Ergebnisse für "',
      startTyping: "Suchbegriff eingeben...",
    },
    schema: {
      personDescription:
        "Softwareentwickler und technischer Redakteur mit Schwerpunkt auf SBOMs, Software-Lieferkettensicherheit, Spring Boot, CI/CD und Astro.",
      knowsAbout: [
        "Software-Lieferkettensicherheit",
        "Software-Stücklisten (SBOM)",
        "CycloneDX",
        "OWASP Dependency-Track",
        "Schwachstellenmanagement",
        "Spring Boot",
        "Java",
        "CI/CD",
        "GitHub Actions",
        "Astro",
        "Technische Dokumentation",
      ],
      availableLanguage: ["Deutsch", "Englisch"],
      areaServed: "Weltweit",
      coursesName: `Kurse von ${config.site.title}`,
      servicesName: `Leistungen von ${config.site.title}`,
    },
  },
} as const;

export const getUi = (locale: Locale) => ui[locale];
