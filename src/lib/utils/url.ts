import config from "@/config/config.json";

const configuredBase = import.meta.env.BASE_URL || "/";

export const basePath = configuredBase.replace(/\/+$/, "");

/** Public site origin for the current build (respects SITE_URL via astro.config). */
export const siteOrigin = (
  import.meta.env.SITE ||
  config.site.base_url ||
  "http://localhost:4321"
).replace(/\/+$/, "");

/** Prefix a root-relative URL with the configured Astro base path. */
export const withBase = (path: string): string => {
  if (!path || !path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  if (!basePath) {
    return path;
  }

  if (path === basePath || path.startsWith(`${basePath}/`)) {
    return path;
  }

  return `${basePath}${path}`;
};

/** Build an absolute public URL from the site origin and a root-relative path. */
export const toAbsoluteUrl = (origin: string, path: string): string => {
  if (!path) {
    return origin;
  }

  if (/^[a-z][a-z\d+.-]*:/i.test(path) || path.startsWith("//")) {
    return path;
  }

  return `${origin.replace(/\/+$/, "")}${withBase(path)}`;
};

/** Build an absolute URL for the current site origin. */
export const absoluteUrl = (path: string): string => toAbsoluteUrl(siteOrigin, path);

/** Remove the configured Astro base path from a pathname. */
export const stripBase = (pathname: string): string => {
  const normalized = pathname.replace(/\/+$/, "") || "/";

  if (!basePath) {
    return normalized;
  }

  if (normalized === basePath) {
    return "/";
  }

  if (normalized.startsWith(`${basePath}/`)) {
    return normalized.slice(basePath.length) || "/";
  }

  return normalized;
};
