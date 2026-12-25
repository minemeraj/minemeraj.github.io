import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const imagesDir = path.join(__dirname, "..", "public", "images");

const translationsByFile = {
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
  "tutorial-cra-readiness.svg": {
    aria: {
      "CRA Readiness Demo": "CRA-Readiness-Demo",
    },
    text: {
      "SOFTWARE SUPPLY CHAIN SECURITY": "SOFTWARE-LIEFERKETTE-SICHERHEIT",
      "CRA Readiness Demo": "CRA-Readiness-Demo",
      "SBOM, OSV-Scanner and remediation evidence":
        "SBOM, OSV-Scanner und Behebungsevidenz",
    },
  },
  "tutorial-spring-boot-4-migration.svg": {
    aria: {
      "Spring Boot 4 Migration Checklist":
        "Spring Boot 4 Migrations-Checkliste",
    },
    text: {
      "Migration Checklist": "Migrations-Checkliste",
      "From 3.5 to 4.x with verified gates":
        "Von 3.5 auf 4.x mit verifizierten Gates",
    },
  },
  "tutorial-spring-boot-2-7-eol.svg": {
    aria: {
      "From 2.7 to 3.5 and 4.x": "Von 2.7 auf 3.5 und 4.x",
    },
    text: {
      "From 2.7": "Von 2.7",
      "to 3.5 and 4.x": "auf 3.5 und 4.x",
      "A realistic path after OSS support":
        "Ein realistischer Pfad nach dem OSS-Support",
    },
  },
  "tutorial-openrewrite-ai-upgrade.svg": {
    aria: {
      "OpenRewrite and AI Review": "OpenRewrite und KI-Review",
    },
    text: {
      "UPGRADE AUTOMATION": "UPGRADE-AUTOMATISIERUNG",
      "and AI Review": "und KI-Review",
      "Automate mechanics, verify every change":
        "Mechanik automatisieren, jede Änderung prüfen",
    },
  },
  "tutorial-cra-sbom-intake.svg": {
    aria: {
      "CRA Readiness SBOM & Intake": "CRA-Readiness SBOM & Intake",
    },
    text: {
      "CRA Readiness": "CRA-Readiness",
      "Technical evidence, intake and 24-hour runbook":
        "Technische Nachweise, Intake und 24-Stunden-Runbook",
    },
  },
  "tutorial-llm-existing-app.svg": {
    aria: {
      "LLM Integration for Existing Apps":
        "LLM-Integration in bestehende Apps",
    },
    text: {
      "AI ENGINEERING": "KI-ENTWICKLUNG",
      "LLM Integration": "LLM-Integration",
      "for Existing Apps": "in bestehende Apps",
      "Architecture before the demo": "Architektur vor der Demo",
    },
  },
  "tutorial-spring-ai-mcp.svg": {
    aria: {
      "MCP Server and Client": "MCP-Server und Client",
    },
    text: {
      "and Client": "und Client",
      "A narrow example with read-only tools":
        "Ein schmales Beispiel mit Read-only-Tools",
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
