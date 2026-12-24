import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CONFIG_PATH = path.join(__dirname, "../src/config/config.json");

/**
 * Resolve the public origin, base path and agent runtime for the current build.
 *
 * Environment overrides let one repository deploy to GitHub Pages and to a
 * Cloudflare Worker without hard-coding a single hostname:
 *   SITE_URL=https://example.com
 *   SITE_BASE_PATH=/
 *   AGENT_RUNTIME=worker
 */
export function getSiteConfig(env = process.env) {
  const config = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
  const configuredUrl = env.SITE_URL || config.site.base_url || "http://localhost:4321";
  const siteUrl = String(configuredUrl).replace(/\/+$/, "");

  const rawBase = env.SITE_BASE_PATH ?? config.site.base_path ?? "/";
  const trimmed = String(rawBase).replace(/\/+$/, "");
  const basePath = trimmed === "" ? "/" : trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const publicBaseUrl = `${siteUrl}${basePath === "/" ? "" : basePath}`;
  const runtime = env.AGENT_RUNTIME === "worker" ? "worker" : "static";

  return { config, siteUrl, basePath, publicBaseUrl, runtime };
}
