import { getPublishedArticles } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

const LAUNCH_DATE = "2026-12-17";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildUrlset(entries: { loc: string; lastmod: string; priority: string }[]): string {
  const body = entries
    .map(
      (e) => `  <url>
    <loc>${escapeXml(e.loc)}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const cleanId = id.replace(/\.xml$/, "");
  const published = getPublishedArticles();

  let entries: { loc: string; lastmod: string; priority: string }[] = [];

  if (cleanId === "pages") {
    const latestAll =
      published
        .map((a) => a.releaseAt)
        .filter(Boolean)
        .sort()
        .pop() || LAUNCH_DATE;

    entries.push({ loc: `${SITE_URL}/`, lastmod: latestAll, priority: "1.0" });

    for (const c of CLUSTERS) {
      const cArts = published.filter((a) => a.cluster === c.id);
      const cLatest =
        cArts
          .map((a) => a.releaseAt)
          .filter(Boolean)
          .sort()
          .pop() || LAUNCH_DATE;
      entries.push({
        loc: `${SITE_URL}/category/${c.id}/`,
        lastmod: cLatest,
        priority: "0.8",
      });
    }

    for (const staticPath of [
      "/about/",
      "/carlos-eden-lingan-borja/",
      "/affiliate-disclosure/",
      "/privacy-policy/",
      "/terms-of-service/",
      "/contact/",
    ]) {
      entries.push({
        loc: `${SITE_URL}${staticPath}`,
        lastmod: LAUNCH_DATE,
        priority: "0.4",
      });
    }
  } else if (cleanId === "transactional") {
    entries = published
      .filter((a) => a.type === "transactional")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.releaseAt || LAUNCH_DATE,
        priority: a.requiresImage ? "0.9" : "0.8",
      }));
  } else if (cleanId === "informational") {
    entries = published
      .filter((a) => a.type === "informational")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.releaseAt || LAUNCH_DATE,
        priority: "0.7",
      }));
  } else {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(buildUrlset(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
