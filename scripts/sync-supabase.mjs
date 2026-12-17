#!/usr/bin/env node
/**
 * Syncs currently published BalloonArchBudget.com article summaries to Supabase (`balloonarchbudget_articles`)
 * via the `balloonarchbudget-chat` Edge Function `sync_articles` action.
 */
import fs from "node:fs";
import path from "node:path";

const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/balloonarchbudget-chat";
const SYNC_KEY = "bab-sync-2026";
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

const CLUSTER_NAMES = {
  "balloon-arch-cost-and-pricing": "Balloon Arch Cost, Budgets & Business Pricing",
  "balloon-count-and-sizing-math": "Balloon Count Formulas, Sizing Ratios & Sizers",
  "electric-balloon-pumps": "Electric Balloon Pumps, Digital Timers & Inflators",
  "professional-balloons-and-kits": "Pro Latex Brands, Foil Numbers & Garland Kits",
  "arch-frames-and-backdrop-stands": "Metal Arch Frames, Chiara Panels & Column Stands",
  "shimmer-walls-lighting-and-props": "Shimmer Walls, Spandex Covers, Neon & Uplighting",
  "rigging-adhesives-and-outdoor-care": "Rigging Hooks, Adhesives, Shine & Weather Care",
  "event-styling-blueprints": "Wedding, Baby Shower, Corporate & Milestone Blueprints",
};

const todayIso = new Date().toISOString().slice(0, 10);
const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
const rows = files.map((f) => {
  const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
  const isActive =
    a.seoStatus === "indexed" ||
    (a.seoStatus === "vault" && Boolean(a.releaseAt) && todayIso >= a.releaseAt);
  return {
    slug: a.slug,
    title: a.title,
    category: a.cluster,
    category_name: CLUSTER_NAMES[a.cluster] || a.cluster,
    excerpt: a.metaDescription,
    featured_image: a.heroImage || null,
    read_time: `${a.readTimeMinutes} min read`,
    search_text: `${a.title} ${a.primaryKeyword} ${(a.secondaryKeywords || []).join(" ")} ${(a.amazonBrandsModels || []).join(" ")}`.toLowerCase(),
    active: isActive,
  };
});

const CHUNK = 100;
let synced = 0;
for (let i = 0; i < rows.length; i += CHUNK) {
  const slice = rows.slice(i, i + CHUNK);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-sync-key": SYNC_KEY,
    },
    body: JSON.stringify({ action: "sync_articles", articles: slice }),
  });
  const json = await res.json();
  if (!res.ok || !json.ok) {
    console.error("Sync failed on chunk", i, json);
    process.exit(1);
  }
  synced += json.synced || slice.length;
  console.log(`Synced ${synced} / ${rows.length} articles to Supabase...`);
}
console.log(
  `SUPABASE SYNC COMPLETE: ${synced} articles registered (${rows.filter((r) => r.active).length} active today, ${rows.filter((r) => !r.active).length} in vault).`
);
