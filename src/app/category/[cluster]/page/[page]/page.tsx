import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getPublishedArticlesByCluster, toArticleCardDTO } from "@/lib/articles";
import { CLUSTERS, getClusterMeta, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

const PER_PAGE = 24;

export function generateStaticParams() {
  const params: { cluster: string; page: string }[] = [];
  for (const c of CLUSTERS) {
    const totalPossiblePages = Math.max(
      1,
      Math.ceil((c.transactionalTarget + c.informationalTarget) / PER_PAGE)
    );
    for (let p = 2; p <= totalPossiblePages; p++) {
      params.push({ cluster: c.id, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const meta = getClusterMeta(cluster);
  const pageNum = Number(page);
  if (!meta || !Number.isInteger(pageNum) || pageNum < 2) return {};

  const published = getPublishedArticlesByCluster(meta.id);
  const totalPages = Math.max(1, Math.ceil(published.length / PER_PAGE));
  const hasItems = pageNum <= totalPages;

  return {
    title: `${meta.name} — Page ${pageNum}`,
    description: `${meta.description} Archive page ${pageNum}.`,
    alternates: { canonical: `${SITE_URL}/category/${meta.id}/page/${pageNum}/` },
    robots: hasItems ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function CategoryPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const meta = getClusterMeta(cluster);
  const pageNum = Number(page);
  if (!meta || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const allPublished = getPublishedArticlesByCluster(meta.id).map(toArticleCardDTO);
  const totalPages = Math.max(1, Math.ceil(allPublished.length / PER_PAGE));
  const start = (pageNum - 1) * PER_PAGE;
  const items = allPublished.slice(start, start + PER_PAGE);

  if (items.length === 0) {
    return (
      <div className="wrap py-16 space-y-4">
        <Breadcrumbs items={[{ name: meta.name, href: `/category/${meta.id}/` }, { name: `Page ${pageNum}` }]} />
        <h1 className="text-3xl font-display font-extrabold text-[#0A0A0A]">
          {meta.name} — Page {pageNum}
        </h1>
        <p className="text-sm text-[#575752]">
          More guides in this hub unlock automatically on our publishing schedule. Browse all currently published guides on page 1.
        </p>
        <Link
          href={`/category/${meta.id}/`}
          className="inline-flex rounded-full bg-[#0A0A0A] px-5 py-2.5 text-xs font-bold text-white"
        >
          ← Back to {meta.shortName} Page 1
        </Link>
      </div>
    );
  }

  return (
    <div className="wrap py-10 space-y-8">
      <Breadcrumbs
        items={[
          { name: meta.name, href: `/category/${meta.id}/` },
          { name: `Page ${pageNum}` },
        ]}
      />
      <header className="rounded-3xl border border-[#e4e4df] bg-white p-7">
        <h1 className="text-3xl font-display font-extrabold text-[#0A0A0A]">
          {meta.name} — Page {pageNum} of {totalPages}
        </h1>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="group rounded-3xl border border-[#e4e4df] bg-white p-6 hover:border-[#0A0A0A] transition-colors flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0028D8]">
                {art.type === "transactional" ? "Gear Comparison" : "Tutorial & Formula"}
              </span>
              <h2 className="mt-2 font-display text-lg font-bold text-[#0A0A0A] group-hover:text-[#0028D8]">
                {art.title}
              </h2>
              <p className="mt-2 text-xs text-[#575752] line-clamp-3">{art.metaDescription}</p>
            </div>
            <span className="mt-4 text-xs font-bold text-[#0A0A0A]">Read Guide →</span>
          </Link>
        ))}
      </div>

      <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
        <Link
          href={`/category/${meta.id}/`}
          className="rounded-full border border-[#d6d6d0] bg-white px-4 py-2 text-xs font-bold text-[#0A0A0A]"
        >
          Page 1
        </Link>
        {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) => (
          <Link
            key={p}
            href={`/category/${meta.id}/page/${p}/`}
            className={`rounded-full px-4 py-2 text-xs font-bold ${
              p === pageNum
                ? "bg-[#0A0A0A] text-white"
                : "border border-[#d6d6d0] bg-white text-[#0A0A0A]"
            }`}
          >
            Page {p}
          </Link>
        ))}
      </nav>
    </div>
  );
}
