import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const imagesDir = path.join(__dirname, "..", "public", "images");

const translationsByFile = {
  "banner.svg": {
    aria: {
      "The Weekend Projects - practical software engineering, explained clearly":
        "The Weekend Projects - praktische Softwareentwicklung, verständlich erklärt",
    },
    text: {
      "Practical software": "Praktische",
      "engineering,": "Softwareentwicklung,",
      "explained clearly.": "klar erklärt.",
      "Hands-on tutorials, focused courses, and practical help for teams.":
        "Praxisnahe Tutorials, Kurse und Hilfe für Teams.",
      Courses: "Kurse",
      Consulting: "Beratung",
      "build passed": "Build bestanden",
      "working code + clear explanation":
        "laufender Code + klare Erklärung",
      "NEW TUTORIAL": "NEUES TUTORIAL",
      "SBOM → response": "SBOM → Reaktion",
    },
  },
  "call-to-action.svg": {
    aria: { "Let's talk about your project": "Sprechen wir über Ihr Projekt" },
    text: {
      "LET'S TALK": "SPRECHEN WIR",
      "Have a problem": "Ein Problem,",
      "worth solving?": "das sich lohnt?",
      "Tell me what you are building and where it hurts.":
        "Erzählen Sie, was Sie bauen und wo es drückt.",
      "Tutorials · Courses · Workshops · Consulting":
        "Tutorials · Kurse · Workshops · Beratung",
    },
  },
  "service-1.svg": {
    aria: { "Tutorials - learn by building": "Tutorials - durch Bauen lernen" },
    text: {
      "Learn by": "Lernen durch",
      "building.": "Bauen.",
      "Working code. Real constraints. Clear decisions.":
        "Laufender Code. Echte Grenzen. Klare Entscheidungen.",
      "✓ build passed": "✓ Build bestanden",
      "✓ SBOM generated": "✓ SBOM erzeugt",
      "✓ tests green": "✓ Tests grün",
      "Read the full walkthrough → theweekendprojects":
        "Komplette Anleitung → theweekendprojects",
    },
  },
  "service-2.svg": {
    aria: {
      "Courses - one practical skill at a time":
        "Kurse - eine praktische Fähigkeit nach der anderen",
    },
    text: {
      COURSES: "KURSE",
      "One skill": "Eine Fähigkeit",
      "at a time.": "nach der anderen.",
      "Project-based modules. Exercises that stick.":
        "Projektbasierte Module. Übungen, die bleiben.",
      "Module 01 · Build the foundation": "Modul 01 · Grundlagen bauen",
      "Lessons, source code, and a working example":
        "Lektionen, Quellcode und ein lauffähiges Beispiel",
      "Module 02 · Apply it at work": "Modul 02 · Im Job anwenden",
      "Trade-offs, failure modes, and review checklist":
        "Abwägungen, Fehlerbilder und Review-Checkliste",
      "Module 03 · Make it repeatable": "Modul 03 · Wiederholbar machen",
      "Automate, document, and hand over":
        "Automatisieren, dokumentieren und übergeben",
    },
  },
  "service-3.svg": {
    aria: { "Services - expert help that ships": "Leistungen - Hilfe, die liefert" },
    text: {
      SERVICES: "LEISTUNGEN",
      "Help that": "Hilfe, die",
      "ships.": "liefert.",
      "Tutorials, workshops, and hands-on consulting.":
        "Tutorials, Workshops und pragmatische Beratung.",
      "Technical tutorials & content": "Technische Tutorials & Inhalte",
      "Explain complex systems clearly":
        "Komplexe Systeme verständlich erklären",
      "Workshops & team training": "Workshops & Teamtraining",
      "Learn together, leave with working code":
        "Gemeinsam lernen, mit lauffähigem Code gehen",
      "Consulting & implementation": "Beratung & Umsetzung",
      "From stuck to shipped, with evidence":
        "Vom Stillstand zum Release, mit Belegen",
    },
  },
  "tutorial-actuator-health.svg": {
    aria: { "Health Checks": "Healthchecks" },
    text: {
      "Health Checks": "Healthchecks",
      "Liveness, readiness, and failure modes":
        "Liveness, Readiness und Fehlerbilder",
    },
  },
  "tutorial-astro-seo-aeo.svg": {
    aria: {
      "SEO & AEO for Technical Blogs": "SEO & AEO für Technikblogs",
    },
    text: {
      "SEO & AEO for": "SEO & AEO für",
      "Technical Blogs": "Technikblogs",
      "structured data, llms.txt, and agents":
        "Strukturierte Daten, llms.txt und Agenten",
    },
  },
  "tutorial-astro.svg": {
    aria: { "Why I built this site with Astro": "Warum ich diese Seite mit Astro baue" },
    text: {
      "BUILD · WRITE · PUBLISH": "BAUEN · SCHREIBEN · VERÖFFENTLICHEN",
      "Why I built": "Warum ich diese",
      "this site with": "Seite mit",
      "Markdown in. Fast, clean HTML out.":
        "Markdown rein. Schnelles, klares HTML raus.",
    },
  },
  "tutorial-cyclonedx-maven.svg": {
    aria: { "CycloneDX SBOM": "CycloneDX-SBOM" },
    text: {
      "SOFTWARE SUPPLY CHAIN": "SOFTWARE-LIEFERKETTE",
      "for Spring Boot with Maven": "für Spring Boot mit Maven",
    },
  },
  "tutorial-cyclonedx-vs-spdx.svg": {
    aria: { "CycloneDX vs SPDX": "CycloneDX vs. SPDX" },
    text: {
      "SBOM FORMATS": "SBOM-FORMATE",
      "CycloneDX vs SPDX": "CycloneDX vs. SPDX",
      "Which format fits your workflow?":
        "Welches Format passt zu Ihrem Workflow?",
    },
  },
  "tutorial-dependency-track-vs-check.svg": {
    aria: {
      "Dependency-Track vs Dependency-Check":
        "Dependency-Track vs. Dependency-Check",
    },
    text: {
      "VULNERABILITY MANAGEMENT": "SCHWACHSTELLENMANAGEMENT",
      "Continuous monitoring or build-time scanning":
        "Kontinuierliche Überwachung oder Build-Scan",
    },
  },
  "tutorial-dependency-track.svg": {
    aria: { "Upload an SBOM": "SBOM hochladen" },
    text: {
      "Upload an SBOM": "SBOM hochladen",
      "UI and REST API workflow": "UI- und REST-API-Workflow",
    },
  },
  "tutorial-github-actions-sbom.svg": {
    aria: {
      "GitHub Actions and the SBOM": "GitHub Actions und das SBOM",
    },
    text: {
      "GitHub Actions": "GitHub Actions",
      "and the SBOM": "und das SBOM",
      "Build, test, and publish in one workflow":
        "Bauen, testen und veröffentlichen in einem Workflow",
    },
  },
  "tutorial-sbom-basics.svg": {
    aria: { "What is an SBOM?": "Was ist ein SBOM?" },
    text: {
      "What is an": "Was ist ein",
      "A machine-readable inventory of your software.":
        "Eine maschinenlesbare Inventur Ihrer Software.",
      "Start here": "Hier starten",
    },
  },
  "tutorial-sbom-vs-scan.svg": {
    aria: { "SBOM vs Scan": "SBOM vs. Scan" },
    text: {
      "SOFTWARE SUPPLY CHAIN": "SOFTWARE-LIEFERKETTE",
      "SBOM vs Scan": "SBOM vs. Scan",
      "Inventory and detection are different jobs":
        "Inventur und Erkennung sind verschiedene Aufgaben",
    },
  },
  "tutorial-sbom.svg": {
    aria: {
      "From SBOM to vulnerability response":
        "Vom SBOM zur Schwachstellenreaktion",
    },
    text: {
      "SOFTWARE SUPPLY CHAIN SECURITY":
        "SOFTWARE-LIEFERKETTE-SICHERHEIT",
      "to vulnerability response": "bis zur Schwachstellenreaktion",
      "A practical demo": "Eine praktische Demo",
      Build: "Bauen",
      "Generate CycloneDX SBOM": "CycloneDX-SBOM erzeugen",
      Monitor: "Überwachen",
      "Track components continuously": "Komponenten laufend verfolgen",
      Respond: "Reagieren",
      "Investigate, fix, document": "Prüfen, beheben, dokumentieren",
    },
  },
  "tutorial-spring-boot-production.svg": {
    aria: { "Production Readiness": "Produktionsreife" },
    text: {
      "Production Readiness": "Produktionsreife",
      "A practical pre-launch checklist":
        "Eine praktische Checkliste vor dem Go-live",
    },
  },
};

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function localizeSvg(source, mapping) {
  let result = source.replace(
    /<text([^>]*)>([\s\S]*?)<\/text>/g,
    (match, attrs, rawText) => {
      const decoded = rawText
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"');
      const replacement = mapping.text[decoded];
      return replacement === undefined
        ? match
        : `<text${attrs}>${escapeXml(replacement)}</text>`;
    },
  );

  for (const [sourceLabel, targetLabel] of Object.entries(mapping.aria ?? {})) {
    result = result.replace(
      new RegExp(`aria-label="${sourceLabel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`, "g"),
      `aria-label="${escapeXml(targetLabel)}"`,
    );
  }

  return result;
}

const deDir = path.join(imagesDir, "de");
fs.mkdirSync(deDir, { recursive: true });

const avatarSource = fs.readFileSync(
  path.join(imagesDir, "avatar-shahriar.svg"),
  "utf8",
);
fs.writeFileSync(path.join(deDir, "avatar-shahriar.svg"), avatarSource, "utf8");

for (const [file, mapping] of Object.entries(translationsByFile)) {
  const sourcePath = path.join(imagesDir, file);
  const source = fs.readFileSync(sourcePath, "utf8");
  let localized = localizeSvg(source, mapping);
  if (file === "tutorial-sbom.svg") {
    localized = localized.replace(
      /<text x="84" y="334"([^>]*)font-size="48"/,
      '<text x="84" y="334"$1font-size="40"',
    );
  }
  fs.writeFileSync(path.join(deDir, file), localized, "utf8");
  console.log(`localized ${path.relative(process.cwd(), path.join(deDir, file))}`);
}
