import { getPublishedArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function latestDate(dates: string[]): string {
  const valid = dates.filter(Boolean).sort();
  return valid.length > 0 ? valid[valid.length - 1] : "2026-12-17";
}

export async function GET() {
  const published = getPublishedArticles();
  const transDates = published.filter((a) => a.type === "transactional").map((a) => a.releaseAt);
  const infoDates = published.filter((a) => a.type === "informational").map((a) => a.releaseAt);
  const allLatest = latestDate(published.map((a) => a.releaseAt));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemaps/pages.xml</loc>
    <lastmod>${allLatest}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemaps/transactional.xml</loc>
    <lastmod>${latestDate(transDates)}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemaps/informational.xml</loc>
    <lastmod>${latestDate(infoDates)}</lastmod>
  </sitemap>
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
