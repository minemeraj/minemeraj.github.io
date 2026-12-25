import { stripBase, withBase } from "./url";

// Match the pages excluded from per-page Markdown generation in
// scripts/llmsGenerator.js and the noindex index pages.
const NO_MARKDOWN_PATHS = [
  /^\/(?:de\/)?tags(?:\/|$)/,
  /^\/(?:de\/)?blog\/page(?:\/|$)/,
  /^\/(?:de\/)?404(?:\/|$)/,
  /^\/(?:de\/)?categories\/?$/,
];

/** Return the public Markdown URL for the current page, or null if none exists. */
export const markdownPathFor = (pathname: string): string | null => {
  const path = stripBase(pathname);
  if (NO_MARKDOWN_PATHS.some((pattern) => pattern.test(path))) {
    return null;
  }

  return withBase(path === "/" ? "/index.md" : `${path}.md`);
};
