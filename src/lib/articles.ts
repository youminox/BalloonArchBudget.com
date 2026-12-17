import "server-only";
import fs from "node:fs";
import path from "node:path";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  proTip?: string;
  subheading?: string;
  subParagraphs?: string[];
}

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ProductReviewItem {
  rank: number;
  brandModel: string;
  name: string;
  badge: string;
  bestFor: string;
  priceTier: string;
  keySpecs: string[];
  analysis: string;
  pros: string[];
  cons: string[];
  amazonQueryUS: string;
  amazonQueryES: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BalloonArticle {
  id: number;
  type: "informational" | "transactional";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  metaDescription: string;
  seoStatus: "indexed" | "vault";
  releaseAt: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  wordCount: number;
  readTimeMinutes: number;
  directAnswer: string;
  requiresImage: boolean;
  heroImage: string | null;
  heroAlt: string | null;
  amazonBrandsModels: string[];
  comparisonTable: ComparisonTable;
  sections: ArticleSection[];
  products?: ProductReviewItem[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
    checklist: string[];
  };
  faqs: FaqItem[];
  amazonProductFocus: string;
  relatedSlugs: string[];
}

/** Lightweight client-safe summary DTO — never serializes full article bodies to client bundles. */
export interface ArticleCardDTO {
  id: number;
  type: "informational" | "transactional";
  cluster: string;
  slug: string;
  title: string;
  metaDescription: string;
  releaseAt: string;
  wordCount: number;
  readTimeMinutes: number;
  requiresImage: boolean;
  heroImage: string | null;
  heroAlt: string | null;
  amazonBrandsModels: string[];
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");
const PUBLIC_DIR = path.join(process.cwd(), "public");

let cacheMap: Map<string, BalloonArticle> | null = null;
let cacheList: BalloonArticle[] | null = null;

function ensureCache(): void {
  if (cacheMap && cacheList) return;
  cacheMap = new Map<string, BalloonArticle>();
  cacheList = [];
  if (!fs.existsSync(ARTICLES_DIR)) return;

  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
      const parsed = JSON.parse(raw) as BalloonArticle;
      if (parsed && parsed.slug) {
        cacheMap.set(parsed.slug, parsed);
        cacheList.push(parsed);
      }
    } catch {
      // skip malformed files
    }
  }
  cacheList.sort((a, b) => a.id - b.id);
}

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Dynamically evaluates whether an article is published & indexable for the current ISR cycle.
 * - Day-1 "indexed" articles are always published.
 * - Scheduled "vault" articles unlock automatically once todayIso >= article.releaseAt
 *   (unless paused via VAULT_DRIP_DISABLED="true" or VAULT_PAUSE_UNTIL="YYYY-MM-DD").
 */
export function isArticlePublished(
  article: Pick<BalloonArticle, "seoStatus" | "releaseAt">,
  todayIso: string = getTodayIso()
): boolean {
  const status = article.seoStatus ?? "indexed";
  if (status === "indexed") return true;
  if (status !== "vault" || !article.releaseAt) return false;
  if (process.env.VAULT_DRIP_DISABLED === "true") return false;
  const pauseUntil = (process.env.VAULT_PAUSE_UNTIL || "").trim();
  if (pauseUntil && todayIso < pauseUntil) return false;
  return todayIso >= article.releaseAt;
}

export function toArticleCardDTO(a: BalloonArticle): ArticleCardDTO {
  return {
    id: a.id,
    type: a.type,
    cluster: a.cluster,
    slug: a.slug,
    title: a.title,
    metaDescription: a.metaDescription,
    releaseAt: a.releaseAt,
    wordCount: a.wordCount,
    readTimeMinutes: a.readTimeMinutes,
    requiresImage: a.requiresImage,
    heroImage: a.heroImage,
    heroAlt: a.heroAlt,
    amazonBrandsModels: (a.amazonBrandsModels || []).slice(0, 4),
  };
}

/** Returns ALL articles stored in the repo (indexed + vault) for route rendering. */
export function getAllRenderableArticles(): BalloonArticle[] {
  ensureCache();
  return cacheList || [];
}

/** Returns ONLY currently published & indexable articles for hubs, sitemaps, and interlinking. */
export function getPublishedArticles(todayIso: string = getTodayIso()): BalloonArticle[] {
  ensureCache();
  return (cacheList || []).filter((a) => isArticlePublished(a, todayIso));
}

export function getArticleBySlug(slug: string): BalloonArticle | null {
  ensureCache();
  return cacheMap?.get(slug) || null;
}

export function getPublishedArticlesByCluster(
  cluster: string,
  todayIso: string = getTodayIso()
): BalloonArticle[] {
  return getPublishedArticles(todayIso).filter((a) => a.cluster === cluster);
}

/**
 * Strictly returns ONLY published transactional articles that have a real generated WebP photo on disk.
 * Feeds the featured Home photo gallery with zero placeholders and zero photo-less cards.
 */
export function getPublishedImageTransactionalArticles(
  todayIso: string = getTodayIso()
): ArticleCardDTO[] {
  return getPublishedArticles(todayIso)
    .filter((a) => {
      if (a.type !== "transactional" || !a.requiresImage || !a.heroImage) return false;
      const diskPath = path.join(PUBLIC_DIR, a.heroImage.replace(/^\//, ""));
      return fs.existsSync(diskPath) && fs.statSync(diskPath).size > 1000;
    })
    .map(toArticleCardDTO);
}

/**
 * Returns ONLY currently published related articles so active pages never link to noindex vault URLs,
 * and newly unlocked vault articles immediately earn internal links from their cluster peers.
 */
export function getRelatedPublishedArticles(
  article: BalloonArticle,
  limit = 6,
  todayIso: string = getTodayIso()
): ArticleCardDTO[] {
  const published = getPublishedArticles(todayIso);
  const bySlug = new Map(published.map((a) => [a.slug, a]));
  const picked: BalloonArticle[] = [];
  const seen = new Set<string>([article.slug]);

  for (const slug of article.relatedSlugs || []) {
    const candidate = bySlug.get(slug);
    if (candidate && !seen.has(candidate.slug)) {
      picked.push(candidate);
      seen.add(candidate.slug);
    }
    if (picked.length >= limit) return picked.map(toArticleCardDTO);
  }

  const sameCluster = published.filter((a) => a.cluster === article.cluster && !seen.has(a.slug));
  if (sameCluster.length > 0) {
    const start = (article.id * 3) % sameCluster.length;
    for (let i = 0; i < sameCluster.length && picked.length < limit; i++) {
      const c = sameCluster[(start + i) % sameCluster.length];
      if (!seen.has(c.slug)) {
        picked.push(c);
        seen.add(c.slug);
      }
    }
  }

  if (picked.length < limit) {
    for (const c of published) {
      if (!seen.has(c.slug)) {
        picked.push(c);
        seen.add(c.slug);
      }
      if (picked.length >= limit) break;
    }
  }

  return picked.map(toArticleCardDTO);
}
