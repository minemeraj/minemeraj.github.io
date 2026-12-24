import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { getSiteConfig } from "./siteConfig.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const SKILLS_SRC = path.join(ROOT, "src", "content", "agent-skills");

const { config, siteUrl, publicBaseUrl } = getSiteConfig(process.env);
const siteBase = publicBaseUrl.replace(/\/+$/, "");
const siteOrigin = siteUrl.replace(/\/+$/, "");
const host = new URL(siteBase).hostname;

const abs = (p = "/") => `${siteBase}${p.startsWith("/") ? p : `/${p}`}`;
const write = (relative, content) => {
  const target = path.join(DIST, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, "utf8");
  console.log(`   wrote ${path.relative(ROOT, target)}`);
};

function writeRobots() {
  const signals = "Content-Signal: search=yes, ai-input=yes, ai-train=no";
  const groups = [
    ["*"],
    ["Googlebot", "Bingbot"],
    ["GPTBot", "OAI-SearchBot", "ChatGPT-User"],
    ["ClaudeBot", "Claude-SearchBot", "Claude-User"],
    ["PerplexityBot", "Perplexity-User"],
    ["Google-Extended", "Applebot-Extended", "CCBot"],
  ];
  const lines = [
    `# robots.txt for ${config.site.title}`,
    "# Search indexing, AI answers, and agent retrieval are welcome.",
    "# Training on this site's content is not permitted (see Content-Signal).",
    "",
  ];
  for (const agents of groups) {
    for (const agent of agents) lines.push(`User-agent: ${agent}`);
    lines.push(signals);
    lines.push("Allow: /");
    lines.push("Disallow: /api/");
    lines.push("Disallow: /search-index.json");
    lines.push("");
  }
  lines.push(`Sitemap: ${abs("/sitemap-index.xml")}`, "");
  write("robots.txt", lines.join("\n"));
}

function writeIndexNowKey() {
  const key = config.seo?.indexnow_key;
  if (!key) return;
  write(`${key}.txt`, key);
}

function renderSkillTemplate(source) {
  const replacements = {
    "{{SITE_URL}}": siteBase,
    "{{SITE_NAME}}": config.site.title,
    "{{AUTHOR}}": config.metadata.meta_author,
  };

  return Object.entries(replacements).reduce(
    (content, [token, value]) => content.replaceAll(token, value),
    source,
  );
}

function loadSkills() {
  if (!fs.existsSync(SKILLS_SRC)) return [];
  const skills = [];
  for (const entry of fs.readdirSync(SKILLS_SRC, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const file = path.join(SKILLS_SRC, entry.name, "SKILL.md");
    if (!fs.existsSync(file)) continue;
    const rendered = renderSkillTemplate(fs.readFileSync(file, "utf8"));
    const raw = Buffer.from(rendered, "utf8");
    if (rendered.includes("{{")) {
      throw new Error(
        `Agent skill "${entry.name}" contains an unresolved template token.`,
      );
    }
    const parsed = matter(rendered);
    const name = String(parsed.data.name || entry.name);
    if (name !== entry.name) {
      throw new Error(
        `Agent skill "${entry.name}" has frontmatter name "${name}". They must match.`,
      );
    }
    const description = String(parsed.data.description || "").trim();
    if (!description) {
      throw new Error(`Agent skill "${entry.name}" is missing a description.`);
    }
    const digest =
      "sha256:" + crypto.createHash("sha256").update(raw).digest("hex");
    const declaredTags = parsed.data.tags ?? parsed.data.metadata?.tags;
    const extraTags = Array.isArray(declaredTags)
      ? declaredTags
      : typeof declaredTags === "string"
        ? declaredTags.split(",").map((tag) => tag.trim()).filter(Boolean)
        : [];
    const tags = ["agent-skill", ...extraTags];
    const displayName = String(
      parsed.data.metadata?.displayName ||
        name
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" "),
    );
    skills.push({ name, displayName, description, digest, tags, raw });
  }
  return skills.sort((a, b) => a.name.localeCompare(b.name));
}

function writeSkillFiles(skills) {
  for (const skill of skills) {
    write(`.well-known/agent-skills/${skill.name}/SKILL.md`, skill.raw);
  }
}

function writeSkillIndex(skills) {
  const index = {
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: skills.map((skill) => ({
      name: skill.name,
      type: "skill-md",
      description: skill.description,
      url: abs(`/.well-known/agent-skills/${skill.name}/SKILL.md`),
      digest: skill.digest,
    })),
  };
  write(".well-known/agent-skills/index.json", JSON.stringify(index, null, 2));
}

function writeAiCatalog(skills) {
  const catalog = {
    specVersion: "0.9",
    host: {
      displayName: config.site.title,
      identifier: `https://${host}`,
      documentationUrl: abs("/about"),
    },
    entries: skills.map((skill) => ({
      identifier: `urn:air:${host}:${skill.name}:skill`,
      displayName: skill.displayName,
      type: "application/agent-skills+md",
      url: abs(`/.well-known/agent-skills/${skill.name}/SKILL.md`),
      description: skill.description,
      tags: skill.tags,
    })),
  };
  write(".well-known/ai-catalog.json", JSON.stringify(catalog, null, 2));
}

function writeApiCatalog() {
  const searchUrl = abs("/.well-known/search");
  const catalog = {
    linkset: [
      {
        anchor: searchUrl,
        "service-desc": [
          {
            href: searchUrl,
            type: "text/markdown",
            title: `${config.site.title} Search for Agents`,
          },
        ],
        "service-doc": [
          {
            href: searchUrl,
            type: "text/markdown",
            title: "Search for Agents usage documentation",
          },
        ],
        describedby: [{ href: abs("/llms.txt"), type: "text/plain" }],
      },
    ],
  };
  write(".well-known/api-catalog", JSON.stringify(catalog, null, 2));
}

function walkMarkdown(dir, result = []) {
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_astro" || entry.name === ".well-known") continue;
      walkMarkdown(full, result);
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      result.push(full);
    }
  }
  return result;
}

function writeSearchIndex() {
  const files = walkMarkdown(DIST);
  const entries = [];
  for (const file of files) {
    const relative = path
      .relative(DIST, file)
      .replace(/\\/g, "/")
      .replace(/\.md$/, "");
    if (
      relative.startsWith("tags/") ||
      relative === "tags" ||
      relative.startsWith("blog/page/") ||
      relative === "404"
    ) {
      continue;
    }
    const parsed = matter(fs.readFileSync(file, "utf8"));
    const pathname = relative === "index" ? "/" : `/${relative}`;
    const title =
      relative === "index" ? config.site.title : String(parsed.data.title || "");
    if (!title) continue;
    entries.push({
      title,
      url: abs(pathname),
      path: pathname,
      description: String(parsed.data.description || ""),
      content: parsed.content.replace(/\s+/g, " ").trim().slice(0, 4000),
    });
  }
  write("search-index.json", JSON.stringify(entries));
  console.log(`   search index entries: ${entries.length}`);
}

function normalizeSitemapHome() {
  const candidates = ["sitemap-0.xml", "sitemap-index.xml"];
  for (const name of candidates) {
    const file = path.join(DIST, name);
    if (!fs.existsSync(file)) continue;
    if (name !== "sitemap-0.xml") continue;
    // @astrojs/sitemap omits the trailing slash on the home URL. Keep it
    // consistent with the canonical URL emitted by the site layout.
    const xml = fs
      .readFileSync(file, "utf8")
      .replace(`<loc>${siteBase}</loc>`, `<loc>${siteBase}/</loc>`);
    fs.writeFileSync(file, xml, "utf8");
  }
}

function main() {
  if (!fs.existsSync(DIST)) {
    console.error("dist/ not found. Run astro build first.");
    process.exit(1);
  }
  normalizeSitemapHome();
  writeRobots();
  writeIndexNowKey();
  const skills = loadSkills();
  writeSkillFiles(skills);
  writeSkillIndex(skills);
  writeAiCatalog(skills);
  writeApiCatalog();
  writeSearchIndex();
  console.log(
    `Discovery files generated for ${siteBase} (${skills.length} agent skills).`,
  );
}

main();
