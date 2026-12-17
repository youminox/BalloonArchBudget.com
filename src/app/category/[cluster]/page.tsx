import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { getAmazonProductsForCluster } from "@/lib/amazon";
import { getPublishedArticlesByCluster, toArticleCardDTO } from "@/lib/articles";
import { CLUSTERS, getClusterMeta, SITE_URL } from "@/lib/site";

export const revalidate = 86400;
export const dynamicParams = false;

const PER_PAGE = 24;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = getClusterMeta(cluster);
  if (!meta) return {};
  const url = `${SITE_URL}/category/${meta.id}/`;
  return {
    title: `${meta.name} — Guides & Reviews`,
    description: meta.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = getClusterMeta(cluster);
  if (!meta) notFound();

  const allPublished = getPublishedArticlesByCluster(meta.id).map(toArticleCardDTO);
  const totalPages = Math.max(1, Math.ceil(allPublished.length / PER_PAGE));
  const items = allPublished.slice(0, PER_PAGE);
  const affiliateBundle = getAmazonProductsForCluster(meta.id);

  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: meta.name, item: `${SITE_URL}/category/${meta.id}/` },
    ],
  };

  return (
    <div className="wrap py-10 space-y-10">
      <JsonLd data={ld} />
      <Breadcrumbs items={[{ name: meta.name }]} />

      <header className="rounded-3xl border border-[#e4e4df] bg-white p-7 sm:p-10">
        <div className="h-[4px] w-16 rounded-full ink-hairline mb-4" />
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0028D8]">
          Topical Hub · {allPublished.length} Published Guides
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-display font-extrabold text-[#0A0A0A]">
          {meta.name}
        </h1>
        <p className="mt-3 max-w-3xl text-sm sm:text-base text-[#575752] leading-relaxed">
          {meta.description}
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="group rounded-3xl border border-[#e4e4df] bg-white overflow-hidden hover:border-[#0A0A0A] hover:shadow-md transition-all flex flex-col"
          >
            {art.requiresImage && art.heroImage && (
              <div className="relative aspect-[16/9] bg-[#eaecef] overflow-hidden">
                <img
                  src={art.heroImage}
                  alt={art.heroAlt || art.title}
                  width={960}
                  height={540}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            )}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <span className={art.type === "transactional" ? "text-[#FF5A00]" : "text-[#0028D8]"}>
                    {art.type === "transactional" ? "Gear Comparison" : "Tutorial & Formula"}
                  </span>
                  <span className="text-[#6b6b66]">{art.readTimeMinutes} min</span>
                </div>
                <h2 className="mt-2 font-display text-lg font-bold text-[#0A0A0A] group-hover:text-[#0028D8] leading-snug">
                  {art.title}
                </h2>
                <p className="mt-2 text-xs text-[#575752] line-clamp-3 leading-relaxed">
                  {art.metaDescription}
                </p>
              </div>
              <span className="mt-4 pt-3 border-t border-[#e4e4df] text-xs font-bold text-[#0A0A0A] group-hover:text-[#FF1E8A]">
                Read Full Guide →
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Clean Crawlable HTML Pagination */}
      {totalPages > 1 && (
        <nav aria-label="Category pagination" className="flex items-center justify-center gap-2">
          <span className="rounded-full bg-[#0A0A0A] px-4 py-2 text-xs font-bold text-white">
            Page 1
          </span>
          {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) => (
            <Link
              key={p}
              href={`/category/${meta.id}/page/${p}/`}
              className="rounded-full border border-[#d6d6d0] bg-white px-4 py-2 text-xs font-bold text-[#0A0A0A] hover:border-[#0A0A0A]"
            >
              Page {p}
            </Link>
          ))}
        </nav>
      )}

      <AmazonAffiliateBox
        heading={affiliateBundle.heading}
        items={affiliateBundle.items}
        customSearchQueryUS={affiliateBundle.customSearchQueryUS}
        customSearchQueryES={affiliateBundle.customSearchQueryES}
      />
    </div>
  );
}
