import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { documentPath, getAllDocuments } from "@/data/documents";
import { PAGE_PATHS, pagePath } from "@/data/routes";
import { creditsPath, homePath, leaderPath } from "@/data/ui";

interface UrlPair {
  id: string;
  en: string;
  lastmod?: string;
}

function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function renderEntry(origin: URL, locPath: string, pair: UrlPair): string {
  const loc = escapeXml(new URL(locPath, origin).href);
  const idHref = escapeXml(new URL(pair.id, origin).href);
  const enHref = escapeXml(new URL(pair.en, origin).href);
  const lastmod = pair.lastmod ? `\n    <lastmod>${pair.lastmod}</lastmod>` : "";

  return `  <url>
    <loc>${loc}</loc>${lastmod}
    <xhtml:link rel="alternate" hreflang="id" href="${idHref}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${idHref}" />
  </url>`;
}

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL("https://kabinetmerahputih.web.id");
  const [documents, leaders] = await Promise.all([getAllDocuments(), getCollection("leaders")]);

  const pageKeys = Object.keys(PAGE_PATHS) as (keyof typeof PAGE_PATHS)[];

  const pairs: UrlPair[] = [
    { id: homePath("id"), en: homePath("en") },
    ...pageKeys.map((key) => ({ id: pagePath(key, "id"), en: pagePath(key, "en") })),
    { id: creditsPath("id"), en: creditsPath("en") },
    ...leaders.map((leader) => ({ id: leaderPath(leader.id, "id"), en: leaderPath(leader.id, "en") })),
    ...documents.map((document) => ({
      id: documentPath(document.id, "id"),
      en: documentPath(document.id, "en"),
      lastmod: document.data.date.toISOString().slice(0, 10),
    })),
  ];

  const urls: string[] = [];

  for (const pair of pairs) {
    urls.push(renderEntry(origin, pair.id, pair));
    urls.push(renderEntry(origin, pair.en, pair));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
