import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import AutoImport from "astro-auto-import";
import { defineConfig } from "astro/config";
import remarkCollapse from "remark-collapse";
import remarkToc from "remark-toc";
import sharp from "sharp";
import remarkMermaid from "./scripts/remarkMermaid.mjs";
import { getSiteConfig } from "./scripts/siteConfig.mjs";

const { siteUrl, basePath: configuredBasePath } = getSiteConfig();
const basePath = configuredBasePath === "/" ? "" : configuredBasePath.replace(/\/+$/, "");

// Keep thin archives and the 404 page out of the XML sitemap.
function sitemapFilter(page) {
  const pathname = new URL(page).pathname;
  const relative =
    basePath && pathname.startsWith(basePath)
      ? pathname.slice(basePath.length) || "/"
      : pathname;

  const neutral =
    relative === "/de" || relative.startsWith("/de/")
      ? relative.replace(/^\/de/, "") || "/"
      : relative;

  return !(
    neutral === "/tags" ||
    neutral.startsWith("/tags/") ||
    neutral === "/categories" ||
    neutral === "/authors" ||
    neutral === "/book" ||
    neutral === "/404" ||
    neutral.startsWith("/404/") ||
    neutral === "/blog/page" ||
    neutral.startsWith("/blog/page/")
  );
}

// Prefix root-relative links and images in Markdown/MDX with the configured
// base path, and wrap tables so wide Markdown tables can scroll on mobile.
function rehypeBaseLinks() {
  const rewrite = (node) => {
    if (!node || typeof node !== "object") {
      return;
    }

    const properties = node.properties;
    if (properties) {
      for (const attr of ["href", "src"]) {
        const value = properties[attr];
        if (
          typeof value === "string" &&
          basePath &&
          value.startsWith("/") &&
          !value.startsWith("//") &&
          value !== basePath &&
          !value.startsWith(`${basePath}/`)
        ) {
          properties[attr] = `${basePath}${value}`;
        }
      }
    }

    if (Array.isArray(node.children)) {
      node.children = node.children.map((child) => rewrite(child) ?? child);
    }

    if (node.type === "element" && node.tagName === "table") {
      return {
        type: "element",
        tagName: "div",
        properties: { className: ["table-wrap"] },
        children: [node],
      };
    }
  };

  return (tree) => {
    rewrite(tree);
    return tree;
  };
}

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  base: configuredBasePath,
  trailingSlash: "never",
  image: { service: sharp() },
  vite: { plugins: [tailwindcss()] },

  integrations: [
    react(),
    sitemap({ filter: sitemapFilter }),
    AutoImport({
      imports: [
        "@/shortcodes/Button",
        "@/shortcodes/Accordion",
        "@/shortcodes/Notice",
        "@/shortcodes/Video",
        "@/shortcodes/Youtube",
        "@/shortcodes/Tabs",
        "@/shortcodes/Tab",
      ],
    }),
    mdx(),
  ],

  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkMermaid,
        remarkToc,
        [remarkCollapse, { test: "Table of contents" }],
      ],
      rehypePlugins: [rehypeBaseLinks],
    }),
    shikiConfig: { theme: "one-dark-pro", wrap: true },
  },
});
