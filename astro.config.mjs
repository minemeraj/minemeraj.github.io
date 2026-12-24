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
import config from "./src/config/config.json";
import theme from "./src/config/theme.json";

const basePath = (config.site.base_path || "/").replace(/\/+$/, "");

// Prefix root-relative links and images in Markdown/MDX with the configured base path.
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
      node.children.forEach(rewrite);
    }
  };

  return rewrite;
}

// https://astro.build/config
export default defineConfig({
  site: config.site.base_url ? config.site.base_url : "http://examplesite.com",
  base: config.site.base_path ? config.site.base_path : "/",
  trailingSlash: config.site.trailing_slash ? "always" : "never",
  image: { service: sharp() },
  vite: { plugins: [tailwindcss()] },

  integrations: [
    react(),
    sitemap(),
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
        remarkToc,
        [remarkCollapse, { test: "Table of contents" }],
      ],
      rehypePlugins: [rehypeBaseLinks],
    }),
    shikiConfig: { theme: "one-dark-pro", wrap: true },
  },
});
