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
    kicker: "SHAHRIAR ROBBANI",
    lines: ["Software Architecture,", "AI Engineering &", "Secure Delivery"],
    subtitle: "Practical engineering, technical articles and focused consulting.",
    footer: "shahriarrobbani.com",
  },
  de: {
    dir: path.join(imagesDir, "de"),
    kicker: "SHAHRIAR ROBBANI",
    lines: ["Softwarearchitektur,", "KI-Entwicklung &", "sichere Auslieferung"],
    subtitle: "Praxisnahe Technik, technische Artikel und fokussierte Beratung.",
    footer: "shahriarrobbani.com",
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
  <rect width="1200" height="630" fill="#171412"/>
  <g opacity="0.1" stroke="#a8a29e" stroke-width="1">
    <path d="M0 90h1200M0 180h1200M0 270h1200M0 360h1200M0 450h1200M0 540h1200"/>
    <path d="M120 0v630M240 0v630M360 0v630M480 0v630M600 0v630M720 0v630M840 0v630M960 0v630M1080 0v630"/>
  </g>
  <rect x="76" y="64" width="56" height="5" rx="2.5" fill="#fbbf24"/>
  <text x="76" y="112" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="4.5" fill="#fbbf24">${escapeXml(variant.kicker)}</text>
  <text x="76" y="230" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="800" fill="#faf7f2">${escapeXml(line1)}</text>
  <text x="76" y="312" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="800" fill="#faf7f2">${escapeXml(line2)}</text>
  <text x="76" y="394" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="800" fill="#fcd34d">${escapeXml(line3)}</text>
  <text x="78" y="476" font-family="Segoe UI, Arial, sans-serif" font-size="25" fill="#d6d3d1">${escapeXml(variant.subtitle)}</text>
  <line x1="76" y1="548" x2="1124" y2="548" stroke="#faf7f2" stroke-opacity="0.22"/>
  <text x="76" y="590" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="3" fill="#faf7f2">${escapeXml(variant.kicker)}</text>
  <text x="1124" y="590" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#fcd34d">${escapeXml(variant.footer)}</text>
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
