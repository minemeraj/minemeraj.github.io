import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getSiteConfig } from "./siteConfig.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const imagesDir = path.join(__dirname, "..", "public", "images");
const { config, siteUrl } = getSiteConfig(process.env);
const coverBrand = config.site.title.toUpperCase();
const coverHost = new URL(siteUrl).hostname;

const covers = [
  {
    slug: "tutorial-cyclonedx-maven",
    kicker: "SOFTWARE SUPPLY CHAIN",
    lines: ["CycloneDX SBOM"],
    subtitle: "for Spring Boot with Maven",
    colors: ["#0f172a", "#1e3a8a", "#2563eb"],
  },
  {
    slug: "tutorial-dependency-track",
    kicker: "OWASP DEPENDENCY-TRACK",
    lines: ["Upload an SBOM"],
    subtitle: "UI and REST API workflow",
    colors: ["#0b132b", "#1c2541", "#3a506b"],
  },
  {
    slug: "tutorial-spring-boot-production",
    kicker: "SPRING BOOT",
    lines: ["Production Readiness"],
    subtitle: "A practical pre-launch checklist",
    colors: ["#06281c", "#065f46", "#10b981"],
  },
  {
    slug: "tutorial-actuator-health",
    kicker: "SPRING BOOT ACTUATOR",
    lines: ["Health Checks"],
    subtitle: "Liveness, readiness, and failure modes",
    colors: ["#1f2937", "#115e59", "#0d9488"],
  },
  {
    slug: "tutorial-cyclonedx-vs-spdx",
    kicker: "SBOM FORMATS",
    lines: ["CycloneDX vs SPDX"],
    subtitle: "Which format fits your workflow?",
    colors: ["#1e1b4b", "#3730a3", "#6366f1"],
  },
  {
    slug: "tutorial-sbom-vs-scan",
    kicker: "SOFTWARE SUPPLY CHAIN",
    lines: ["SBOM vs Scan"],
    subtitle: "Inventory and detection are different jobs",
    colors: ["#172554", "#1d4ed8", "#38bdf8"],
  },
  {
    slug: "tutorial-dependency-track-vs-check",
    kicker: "VULNERABILITY MANAGEMENT",
    lines: ["Dependency-Track", "vs Dependency-Check"],
    subtitle: "Continuous monitoring or build-time scanning",
    colors: ["#2e1065", "#5b21b6", "#8b5cf6"],
  },
  {
    slug: "tutorial-github-actions-sbom",
    kicker: "CI/CD",
    lines: ["GitHub Actions", "and the SBOM"],
    subtitle: "Build, test, and publish in one workflow",
    colors: ["#111827", "#334155", "#64748b"],
  },
  {
    slug: "tutorial-astro-seo-aeo",
    kicker: "ASTRO PUBLISHING",
    lines: ["SEO & AEO for", "Technical Blogs"],
    subtitle: "structured data, llms.txt, and agents",
    colors: ["#0c1a2b", "#0e7490", "#22d3ee"],
  },
  {
    slug: "tutorial-cra-readiness",
    kicker: "SOFTWARE SUPPLY CHAIN SECURITY",
    lines: ["CRA Readiness Demo"],
    subtitle: "SBOM, OSV-Scanner and remediation evidence",
    colors: ["#0f172a", "#155e75", "#0e7490"],
  },
  {
    slug: "tutorial-spring-boot-4-migration",
    kicker: "SPRING BOOT 4",
    lines: ["Spring Boot 4", "Migration Checklist"],
    subtitle: "From 3.5 to 4.x with verified gates",
    colors: ["#0f172a", "#1e3a8a", "#2563eb"],
  },
  {
    slug: "tutorial-spring-boot-2-7-eol",
    kicker: "SPRING BOOT 2.7",
    lines: ["From 2.7", "to 3.5 and 4.x"],
    subtitle: "A realistic path after OSS support",
    colors: ["#1f2937", "#7c2d12", "#ea580c"],
  },
  {
    slug: "tutorial-openrewrite-ai-upgrade",
    kicker: "UPGRADE AUTOMATION",
    lines: ["OpenRewrite", "and AI Review"],
    subtitle: "Automate mechanics, verify every change",
    colors: ["#0b132b", "#4338ca", "#818cf8"],
  },
  {
    slug: "tutorial-cra-sbom-intake",
    kicker: "CYBER RESILIENCE ACT",
    lines: ["CRA Readiness", "SBOM & Intake"],
    subtitle: "Technical evidence, intake and 24-hour runbook",
    colors: ["#0f172a", "#155e75", "#0e7490"],
  },
  {
    slug: "tutorial-llm-existing-app",
    kicker: "AI ENGINEERING",
    lines: ["LLM Integration", "for Existing Apps"],
    subtitle: "Architecture before the demo",
    colors: ["#1e1b4b", "#6d28d9", "#a78bfa"],
  },
  {
    slug: "tutorial-spring-ai-mcp",
    kicker: "SPRING AI + MCP",
    lines: ["MCP Server", "and Client"],
    subtitle: "A narrow example with read-only tools",
    colors: ["#052e16", "#065f46", "#10b981"],
  },
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildSvg(cover) {
  const [from, mid, to] = cover.colors;
  const twoLines = cover.lines.length > 1;
  const longest = Math.max(...cover.lines.map((line) => line.length));
  const titleSize = twoLines ? (longest > 16 ? 76 : 84) : longest > 16 ? 78 : 92;
  const firstTitleY = twoLines ? 250 : 286;
  const lineStep = 92;
  const subtitleY = firstTitleY + (cover.lines.length - 1) * lineStep + 76;

  const title = cover.lines
    .map(
      (line, index) =>
        `<text x="84" y="${firstTitleY + index * lineStep}" font-family="Segoe UI, Arial, sans-serif" font-size="${titleSize}" font-weight="800" fill="#ffffff">${escapeXml(line)}</text>`,
    )
    .join("\n  ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${escapeXml(cover.lines.join(" "))}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="0.62" stop-color="${mid}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.2" r="0.7">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g opacity="0.12" stroke="#ffffff" stroke-width="1">
    <path d="M0 90h1200M0 180h1200M0 270h1200M0 360h1200M0 450h1200M0 540h1200"/>
    <path d="M120 0v630M240 0v630M360 0v630M480 0v630M600 0v630M720 0v630M840 0v630M960 0v630M1080 0v630"/>
  </g>
  <rect x="84" y="86" width="56" height="6" rx="3" fill="#ffffff" fill-opacity="0.85"/>
  <text x="84" y="140" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="700" letter-spacing="4.5" fill="#dbeafe">${escapeXml(cover.kicker)}</text>
  ${title}
  <text x="84" y="${subtitleY}" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="500" fill="#e0f2fe">${escapeXml(cover.subtitle)}</text>
  <line x1="84" y1="552" x2="1116" y2="552" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1"/>
  <text x="84" y="590" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="3.5" fill="#ffffff" fill-opacity="0.9">${escapeXml(coverBrand)}</text>
  <text x="1116" y="590" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#ffffff" fill-opacity="0.78">${escapeXml(coverHost)}</text>
</svg>
`;
}

for (const cover of covers) {
  const svg = buildSvg(cover);
  const svgPath = path.join(imagesDir, `${cover.slug}.svg`);
  fs.writeFileSync(svgPath, svg, "utf8");
  console.log(`${cover.slug}.svg 1200x630`);
}
