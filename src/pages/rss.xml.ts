import { getSinglePage } from "@/lib/contentParser.astro";
import { sortByDate } from "@/lib/utils/sortFunctions";
import { absoluteUrl, siteOrigin } from "@/lib/utils/url";

const escapeXml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export async function GET() {
  const posts = sortByDate(await getSinglePage("blog"));
  const feedUrl = absoluteUrl("/rss.xml");
  const siteTitle = "The Weekend Projects";
  const siteDescription =
    "Hands-on tutorials on SBOMs, CycloneDX, Dependency-Track, Spring Boot, and Astro, plus courses and consulting from Shahriar Robbani.";

  const latest = posts
    .map((post) => post.data.updated ?? post.data.date)
    .filter(Boolean)
    .map((date) => new Date(date).getTime());
  const lastBuildDate = latest.length
    ? new Date(Math.max(...latest)).toUTCString()
    : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const url = absoluteUrl(`/blog/${post.id}`);
      const pubDate = post.data.date
        ? new Date(post.data.date).toUTCString()
        : undefined;
      const categories = (post.data.categories ?? [])
        .map((category: string) => `<category>${escapeXml(category)}</category>`)
        .join("");
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      ${pubDate ? `<pubDate>${pubDate}</pubDate>` : ""}
      <dc:creator>${escapeXml(post.data.author ?? "Shahriar Robbani")}</dc:creator>
      <description>${escapeXml(post.data.description ?? "")}</description>
      ${categories}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(siteTitle)}</title>
    <link>${escapeXml(siteOrigin)}/</link>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(siteDescription)}</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
