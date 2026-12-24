import config from "@/config/config.json";
import type { Topic } from "./topics";

export const topicsDe: Topic[] = [
  {
    slug: "sbom",
    name: "SBOM & Software-Lieferkettensicherheit",
    metaTitle: "SBOM-Tutorials und Leitfäden zur Software-Lieferkettensicherheit",
    description:
      "Lerne, was ein SBOM ist, wie du CycloneDX-SBOMs für Spring Boot mit Maven erzeugst, sie in OWASP Dependency-Track hochlädst und Schwachstellenbefunde untersuchst.",
    directAnswer:
      "Ein SBOM ist eine maschinenlesbare Inventur der Komponenten einer Softwareversion. Ein praktischer SBOM-Workflow erzeugt die Inventur während des Builds, bewahrt sie mit dem Release auf, überwacht sie auf neue Sicherheitshinweise und gibt Entwicklern einen wiederholbaren Weg, Befunde zu untersuchen und zu dokumentieren.",
    intro: [
      "Dieser Themenschwerpunkt sammelt praxisnahe Tutorials zu SBOMs und Software-Lieferkettensicherheit. Beginne mit der verständlichen Einführung, wenn du die Grundlagen brauchst, und folge danach den Spring-Boot- und Maven-Tutorials, um einen funktionierenden Workflow aufzubauen.",
      "Die Tutorials trennen Erkennung und Bewertung: Ein Scanner-Treffer ist ein Hinweis, kein Beweis, dass ein Produkt ausnutzbar ist. Jede Untersuchung braucht einen Verantwortlichen, Belege und eine dokumentierte Entscheidung.",
    ],
    categories: ["Software Supply Chain"],
    tags: ["sbom", "cyclonedx", "dependency-track"],
    keywords: [
      "was ist ein sbom",
      "sbom tutorial deutsch",
      "cyclonedx sbom beispiel",
      "cyclonedx maven plugin",
      "owasp dependency-track tutorial",
      "software lieferkettensicherheit",
      "sbom vs schwächstellen-scan",
      "cyclonedx vs spdx",
    ],
    relatedCourse:
      "Software-Lieferkettensicherheit mit CycloneDX und Dependency-Track",
    relatedService: "Beratung & Umsetzung",
    faqs: [
      {
        question: "Was ist ein SBOM einfach erklärt?",
        answer:
          "Ein SBOM, also eine Software-Stückliste, ist eine Zutatenliste für eine Softwareversion. Er erfasst Komponenten wie direkte und transitive Abhängigkeiten, ihre Versionen, Paketkennungen und Lieferanteninformationen in einem Format, das Werkzeuge lesen können.",
      },
      {
        question: "Beweist ein SBOM, dass Software sicher ist?",
        answer:
          "Nein. Ein SBOM belegt, was beim Build erfasst wurde. Er beweist nicht, dass jede ausgelieferte Datei inventarisiert wurde oder dass eine verwundbare Komponente in deinem Produkt erreichbar oder ausnutzbar ist. Kombiniere die Inventur mit Schwachstelleninformationen und menschlicher Prüfung.",
      },
      {
        question: "Mit welchem SBOM-Format sollte ein Spring-Boot-Team beginnen?",
        answer:
          "CycloneDX ist ein pragmatischer Ausgangspunkt für Java- und Maven-Teams, weil das CycloneDX Maven Plugin in den Build integriert ist und JSON oder XML erzeugt, das Werkzeuge wie OWASP Dependency-Track einlesen können. SPDX ist ebenfalls weit verbreitet, besonders wenn Lizenz- und Compliance-Workflows im Vordergrund stehen.",
      },
      {
        question: "Wie erzeugt man ein SBOM für eine Spring-Boot-Anwendung?",
        answer:
          "Füge das CycloneDX Maven Plugin zu pom.xml hinzu, binde makeAggregateBom an die package-Phase und führe mvn clean verify aus. Der Build schreibt ein SBOM wie target/bom.json, das als CI-Artefakt archiviert und in ein Überwachungswerkzeug hochgeladen werden kann.",
      },
    ],
  },
  {
    slug: "spring-boot",
    name: "Spring Boot in Produktion",
    metaTitle: "Spring-Boot-Produktionsleitfäden und CI/CD-Tutorials",
    description:
      "Praxisnahe Leitfäden für Spring-Boot-Produktionsreife: Actuator-Healthchecks, externe Konfiguration, kontrolliertes Herunterfahren, Metriken, GitHub Actions CI und SBOM-Publishing.",
    directAnswer:
      "Produktionsreife bei Spring Boot bedeutet: Der Service startet mit expliziter Konfiguration, meldet seinen Zustand über Actuator, fährt kontrolliert herunter, erzeugt aussagekräftige Logs und Metriken und wird von einer wiederholbaren CI-Pipeline gebaut, die das Artefakt testet und seine Abhängigkeiten erfasst.",
    intro: [
      "Diese Tutorials konzentrieren sich auf die operativen Details, die eine Demo von einem Service unterscheiden, den du mit Vertrauen betreiben kannst. Jeder Leitfaden beginnt mit einem kleinen Spring-Boot-Projekt und erklärt, was du prüfen solltest, bevor Produktionsverkehr ankommt.",
      "Die Beispiele vermeiden pauschale Patentlösungen. Nutze die Checkliste und den Workflow als Ausgangspunkt und passe Timeouts, Probes und Pipeline-Stufen an deine Laufzeitumgebung und dein Risiko an.",
    ],
    categories: ["Spring Boot"],
    tags: ["spring-boot", "spring-boot-actuator", "github-actions"],
    keywords: [
      "spring boot produktionsreife checkliste",
      "spring boot actuator healthchecks",
      "spring boot kontrolliertes herunterfahren",
      "spring boot github actions",
      "spring boot maven ci",
      "spring boot sbom",
    ],
    relatedCourse: "Spring Boot in Produktion",
    relatedService: "Workshops & Teamtraining",
    faqs: [
      {
        question: "Welche Spring Boot Actuator Endpunkte sind in der Produktion nützlich?",
        answer:
          "Stelle mindestens health für Load Balancer und Orchestratoren sowie metrics für dein Monitoring bereit. Aktiviere in Kubernetes liveness- und readiness-Probes, damit die Plattform einen hängenden Prozess von einem noch startenden Service unterscheiden kann.",
      },
      {
        question: "Braucht man Kubernetes, um Spring Boot in Produktion zu betreiben?",
        answer:
          "Nein. Die gleichen operativen Grundlagen – externe Konfiguration, Healthchecks, strukturierte Logs, Timeouts und kontrolliertes Herunterfahren – gelten auch auf virtuellen Maschinen, in Containern und bei Plattformdiensten. Kubernetes ergänzt Probe-Endpunkte und Orchestrierungsfunktionen, ersetzt aber diese Grundlagen nicht.",
      },
      {
        question: "Wie sollte eine CI-Pipeline einen Spring-Boot-Service bauen?",
        answer:
          "Nutze einen sauberen, reproduzierbaren Build-Befehl wie mvn -B clean verify, führe Tests in derselben Pipeline aus, veröffentliche das erzeugte Jar oder Container-Image und archiviere Build-Ausgaben wie Testberichte und ein SBOM. Halte Geheimnisse aus der Workflow-Datei heraus und nutze den Secret-Speicher der Plattform.",
      },
    ],
  },
  {
    slug: "astro",
    name: "Astro für technische Inhalte",
    metaTitle: "Astro SEO, AEO und Tutorials für technische Blogs",
    description:
      "Lerne, wie du mit Astro einen schnellen technischen Blog aufbaust: Markdown Content Collections, RSS, SEO-Metadaten, llms.txt, Agent-Skills-Discovery und Cloudflare-Worker-Markdown-Aushandlung.",
    directAnswer:
      "Astro eignet sich gut für technische Blogs, weil Inhalte in Markdown oder MDX bleiben, Seiten standardmäßig als HTML und CSS ausgeliefert werden und SEO- oder Agent-Discovery-Dateien zur Build-Zeit aus denselben Inhalten erzeugt werden können.",
    intro: [
      "Diese Leitfäden behandeln Publishing-Workflows mit Astro: warum eine content-first Website schnell ist, wie du Markdown-Tutorials strukturierst und wie du moderne Discovery-Dateien für Suchmaschinen und KI-Agenten ergänzt.",
      `Die Beispiele stammen aus dieser Website. Der beschriebene Code und die erzeugten Dateien werden verwendet, um ${config.site.title} zu veröffentlichen.`,
    ],
    categories: ["Astro"],
    tags: ["astro", "seo", "aeo"],
    keywords: [
      "astro seo leitfaden",
      "astro technischer blog",
      "astro markdown content collections",
      "llms.txt tutorial",
      "agent skills discovery",
      "answer engine optimization",
      "markdown negotiation",
    ],
    relatedCourse: "Astro für technische Inhalte",
    relatedService: "Technische Tutorials & Entwicklerinhalte",
    faqs: [
      {
        question: "Ist Astro gut für SEO?",
        answer:
          "Ja, wenn die Website gut konfiguriert ist. Astro erzeugt standardmäßig semantisches HTML und unterstützt kanonische URLs, strukturierte Daten, Sitemaps, RSS und schnelle Ladezeiten. Inhaltsqualität, klare Autorenschaft, interne Verlinkung und korrekte Metadaten bestimmen das Ranking stärker als das Framework selbst.",
      },
      {
        question: "Was ist llms.txt?",
        answer:
          "llms.txt ist eine vorgeschlagene Konvention, die Sprachmodellen und Agenten einen kompakten Markdown-Index der nützlichsten Inhalte einer Website gibt. Diese Website kombiniert /llms.txt mit /llms-full.txt und Markdown-Versionen pro Seite, damit Agenten exakte Texte abrufen können, ohne Navigation zu parsen.",
      },
      {
        question: "Was macht eine Website für Agenten lesbar?",
        answer:
          "Eine praktische Grundlage sind crawlbarer HTML-Inhalt, eine gültige robots.txt und sitemap.xml, strukturierte Daten, eine klare llms.txt, Markdown pro Seite und veröffentlichte Agent-Skills-Metadaten. Auf Cloudflare Workers kann die Website außerdem text/markdown-Antworten aushandeln und einen Such-Endpunkt für Agenten bereitstellen.",
      },
    ],
  },
];

export const getTopicDe = (slug: string) =>
  topicsDe.find((topic) => topic.slug === slug);
