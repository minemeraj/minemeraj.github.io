import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const imagesDir = path.join(__dirname, "..", "public", "images");

const variants = {
  en: {
    dir: imagesDir,
    kicker: "THE WEEKEND PROJECTS",
    lines: ["Practical software", "engineering,", "explained clearly."],
    subtitle: "Hands-on tutorials. Focused courses. Practical help for teams.",
    check: "✓ build passed",
    note: "working code + clear explanation",
    footer: "shahriarrabbani.de",
  },
  de: {
    dir: path.join(imagesDir, "de"),
    kicker: "THE WEEKEND PROJECTS",
    lines: ["Praktische", "Softwareentwicklung,", "verständlich erklärt."],
    subtitle: "Praxisnahe Tutorials. Fokussierte Kurse. Praktische Hilfe.",
    check: "✓ Build bestanden",
    note: "klarer Code, klare Erklärung",
    footer: "shahriarrabbani.de",
  },
};

const escapeXml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function buildSvg(variant) {
  const [line1, line2, line3] = variant.lines;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${escapeXml(variant.kicker)} - ${escapeXml(variant.lines.join(" "))}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#070d1c"/>
      <stop offset="0.55" stop-color="#0f172a"/>
      <stop offset="1" stop-color="#1e3a8a"/>
    </linearGradient>
    <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#60a5fa" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#60a5fa" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="card" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.14"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0.04"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1040" cy="108" r="330" fill="url(#halo)"/>
  <g opacity="0.12" stroke="#93c5fd" stroke-width="1">
    <path d="M0 90h1200M0 180h1200M0 270h1200M0 360h1200M0 450h1200M0 540h1200"/>
    <path d="M120 0v630M240 0v630M360 0v630M480 0v630M600 0v630M720 0v630M840 0v630M960 0v630M1080 0v630"/>
  </g>
  <circle cx="76" cy="76" r="9" fill="#f59e0b"/>
  <text x="102" y="85" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="4.5" fill="#93c5fd">${escapeXml(variant.kicker)}</text>
  <text x="76" y="218" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="800" fill="#ffffff">${escapeXml(line1)}</text>
  <text x="76" y="300" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="800" fill="#ffffff">${escapeXml(line2)}</text>
  <text x="76" y="382" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="800" fill="#7dd3fc">${escapeXml(line3)}</text>
  <text x="78" y="458" font-family="Segoe UI, Arial, sans-serif" font-size="25" fill="#cbd5e1">${escapeXml(variant.subtitle)}</text>
  <g transform="translate(800 120)">
    <rect width="320" height="390" rx="22" fill="url(#card)" stroke="#ffffff" stroke-opacity="0.22" stroke-width="2"/>
    <circle cx="30" cy="34" r="7" fill="#fb7185"/>
    <circle cx="54" cy="34" r="7" fill="#fbbf24"/>
    <circle cx="78" cy="34" r="7" fill="#34d399"/>
    <path d="M1 60h318" stroke="#ffffff" stroke-opacity="0.15"/>
    <g font-family="Consolas, monospace" font-size="18">
      <text x="26" y="108" fill="#7dd3fc">const</text>
      <text x="92" y="108" fill="#f8fafc">idea</text>
      <text x="150" y="108" fill="#fbbf24">=</text>
      <text x="26" y="158" fill="#34d399">build</text>
      <text x="92" y="158" fill="#e2e8f0">(idea);</text>
      <text x="26" y="208" fill="#c084fc">await</text>
      <text x="92" y="208" fill="#f8fafc">write</text>
      <text x="158" y="208" fill="#e2e8f0">(example);</text>
      <text x="26" y="258" fill="#c084fc">await</text>
      <text x="92" y="258" fill="#f8fafc">publish</text>
      <text x="176" y="258" fill="#e2e8f0">(example);</text>
    </g>
    <rect x="26" y="296" width="268" height="66" rx="12" fill="#0f172a" fill-opacity="0.72" stroke="#38bdf8" stroke-opacity="0.25"/>
    <text x="44" y="326" font-family="Consolas, monospace" font-size="16" fill="#bbf7d0">${escapeXml(variant.check)}</text>
    <text x="44" y="348" font-family="Consolas, monospace" font-size="14" fill="#93c5fd">${escapeXml(variant.note)}</text>
  </g>
  <line x1="76" y1="548" x2="1124" y2="548" stroke="#ffffff" stroke-opacity="0.22"/>
  <text x="76" y="590" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="3" fill="#ffffff">THE WEEKEND PROJECTS</text>
  <text x="1124" y="590" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#bfdbfe">${escapeXml(variant.footer)}</text>
</svg>
`;
}

for (const [locale, variant] of Object.entries(variants)) {
  fs.mkdirSync(variant.dir, { recursive: true });
  const svg = buildSvg(variant);
  fs.writeFileSync(path.join(variant.dir, "og-image.svg"), svg, "utf8");
  await sharp(Buffer.from(svg)).png().toFile(path.join(variant.dir, "og-image.png"));
  console.log(`generated ${locale} OG image (SVG + PNG)`);
}
