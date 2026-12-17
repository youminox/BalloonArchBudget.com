import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import TransactionalProductCards from "@/components/TransactionalProductCards";
import { getAmazonProductsForCluster } from "@/lib/amazon";
import {
  getAllRenderableArticles,
  getArticleBySlug,
  getRelatedPublishedArticles,
  isArticlePublished,
} from "@/lib/articles";
import { getClusterMeta, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllRenderableArticles().map((a) => ({ slug: a.slug }));
}

function formatDate(iso: string): string {
  try {
    return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const published = isArticlePublished(article);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const hasPhoto = Boolean(article.requiresImage && article.heroImage);

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: published
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.releaseAt,
      modifiedTime: article.updatedAt || article.releaseAt,
      ...(hasPhoto && article.heroImage
        ? {
            images: [
              {
                url: `${SITE_URL}${article.heroImage}`,
                width: 960,
                height: 540,
                alt: article.heroAlt || article.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const cluster = getClusterMeta(article.cluster);
  const clusterName = cluster?.name || article.cluster.replace(/-/g, " ");
  const related = getRelatedPublishedArticles(article, 6);
  const affiliateBundle = getAmazonProductsForCluster(
    article.cluster,
    article.amazonProductFocus
  );
  const hasHeroPhoto = Boolean(
    article.type === "transactional" && article.requiresImage && article.heroImage
  );

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const tocItems: { id: string; label: string }[] = [
    ...(article.type === "transactional" && article.comparisonTable?.rows?.length
      ? [{ id: "comparison-table", label: "Quick Model Comparison Table" }]
      : []),
    ...(article.type === "transactional" && article.products?.length
      ? [{ id: "model-reviews", label: "In-Depth Amazon Model Reviews" }]
      : []),
    ...article.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(article.buyersGuide ? [{ id: "buyers-guide", label: article.buyersGuide.heading }] : []),
    ...(article.faqs?.length ? [{ id: "faqs", label: "Frequently Asked Questions" }] : []),
  ];

  const jsonLdGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: clusterName,
          item: `${SITE_URL}/category/${article.cluster}/`,
        },
        { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
      ],
    },
    {
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "en-US",
      datePublished: article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      mainEntityOfPage: canonicalUrl,
      author: {
        "@type": "Organization",
        name: `${SITE_NAME} Editorial Team`,
        url: `${SITE_URL}/about/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      ...(hasHeroPhoto && article.heroImage
        ? { image: `${SITE_URL}${article.heroImage}` }
        : {}),
    },
  ];

  if (article.type === "transactional" && article.products && article.products.length > 0) {
    jsonLdGraph.push({
      "@type": "ItemList",
      "@id": `${canonicalUrl}#itemlist`,
      name: article.title,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p) => ({
        "@type": "ListItem",
        position: p.rank,
        name: p.name,
        url: `${canonicalUrl}#model-${p.rank}`,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": jsonLdGraph }} />

      {/* Header Section: Variant A (Split Hero with Real <100 KB Photo) vs Variant B (Editorial Typographic No-Photo) */}
      <section className="border-b border-[#e4e4df] bg-white">
        <div className="wrap py-8 sm:py-12">
          <Breadcrumbs
            items={[
              { name: clusterName, href: `/category/${article.cluster}/` },
              { name: article.title },
            ]}
          />

          {/* Clear Top Affiliate Disclosure for Commercial Compliance */}
          <div className="mt-4 rounded-xl border border-[#e4e4df] bg-[#F8F8F6] px-4 py-2 text-[11px] text-[#575752]">
            <strong className="text-[#0A0A0A]">Affiliate Disclosure:</strong> As an Amazon
            Associate, {SITE_DOMAIN} earns from qualifying purchases at no extra cost to you.{" "}
            <Link href="/affiliate-disclosure/" className="underline hover:text-[#0028D8]">
              Learn how we test &amp; fund our lab.
            </Link>
          </div>

          <div
            className={`mt-6 grid gap-8 items-center ${
              hasHeroPhoto ? "lg:grid-cols-[1.15fr_0.85fr]" : "max-w-4xl"
            }`}
          >
            <div>
              {!hasHeroPhoto && <div className="h-[4px] w-16 rounded-full ink-hairline mb-4" />}
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/category/${article.cluster}/`}
                  className="rounded-full bg-[#0A0A0A] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#0028D8] transition-colors"
                >
                  {cluster?.shortName || clusterName}
                </Link>
                <span className="rounded-full border border-[#e4e4df] bg-[#F8F8F6] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#575752]">
                  {article.type === "transactional"
                    ? "Amazon Brand & Model Comparison"
                    : "Technical Guide & Formula"}
                </span>
              </div>

              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[2.65rem] font-display font-extrabold leading-[1.08] text-[#0A0A0A]">
                {article.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6b6b66]">
                <span>
                  By{" "}
                  <Link href="/about/" className="font-semibold text-[#0A0A0A] hover:text-[#0028D8]">
                    {article.author || `${SITE_NAME} Editorial Team`}
                  </Link>
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.releaseAt}>
                  Updated {formatDate(article.updatedAt || article.releaseAt)}
                </time>
                <span aria-hidden="true">·</span>
                <span>{article.readTimeMinutes} min read</span>
                <span aria-hidden="true">·</span>
                <span>{article.wordCount.toLocaleString()} words</span>
              </div>

              {/* Direct Answer / Quick Verdict Box (Featured Snippet & Retention) */}
              <div className="mt-6 rounded-2xl border-l-4 border-[#0028D8] bg-[#F8F8F6] p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0028D8]">
                  {article.type === "transactional" ? "Quick Verdict" : "Direct Answer & Key Takeaway"}
                </p>
                <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#1c1c1a]">
                  {article.directAnswer}
                </p>
              </div>
            </div>

            {hasHeroPhoto && article.heroImage && (
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-[#e4e4df] bg-[#eaecef] shadow-lg">
                <img
                  src={article.heroImage}
                  alt={article.heroAlt || article.title}
                  width={960}
                  height={540}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Desktop TOC Sidebar */}
      <div className="wrap py-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] items-start">
        <article className="min-w-0">
          {/* Mobile Collapsible TOC */}
          {tocItems.length > 2 && (
            <details className="mb-8 rounded-2xl border border-[#e4e4df] bg-white p-4 lg:hidden">
              <summary className="cursor-pointer font-display text-sm font-bold text-[#0A0A0A]">
                Jump to Section ({tocItems.length})
              </summary>
              <ol className="mt-3 space-y-2 text-xs text-[#575752]">
                {tocItems.map((t, idx) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="hover:text-[#0028D8] font-medium">
                      {idx + 1}. {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          {/* Above-the-Fold Comparison Table (especially prominent for Transactional) */}
          {article.comparisonTable && article.comparisonTable.rows?.length > 0 && (
            <section id="comparison-table" className="mb-10 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-display font-extrabold text-[#0A0A0A] mb-3">
                {article.comparisonTable.caption}
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-[#e4e4df] bg-white shadow-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#0A0A0A] text-white">
                      {article.comparisonTable.headers.map((h) => (
                        <th key={h} className="px-4 py-3 font-display font-bold whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e4e4df]">
                    {article.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-[#F8F8F6]/70" : "bg-white"}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 align-top leading-snug ${
                              cIdx === 0 ? "font-bold text-[#0A0A0A]" : "text-[#3a3a35]"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Transactional Individual Real Amazon Brand & Model Reviews */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="model-reviews" className="mb-10 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0A0A0A]">
                Detailed Amazon Model Breakdowns &amp; Head-to-Head Findings
              </h2>
              <p className="mt-2 text-sm text-[#575752]">
                Each model below is evaluated on verified hardware specs, field durability, real-world inflation or load limits, and total cost per event compared against its direct Amazon competitors.
              </p>
              <TransactionalProductCards products={article.products} />
            </section>
          )}

          {/* Structured Editorial Sections */}
          <div className="space-y-9">
            {article.sections.map((sec, idx) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24">
                <h2 className="text-2xl font-display font-extrabold text-[#0A0A0A]">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-[#2a2a26]">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 rounded-2xl border border-[#e4e4df] bg-white p-5 text-sm text-[#2a2a26]">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#FF1E8A]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.proTip && (
                  <div className="mt-4 rounded-2xl border border-[#0028D8]/20 bg-[#0028D8]/[0.04] p-4 text-xs sm:text-sm text-[#1c1c1a]">
                    <span className="font-display font-bold text-[#0028D8] uppercase tracking-wider text-[11px]">
                      Pro Decorator Note:{" "}
                    </span>
                    {sec.proTip}
                  </div>
                )}

                {sec.subheading && (
                  <div className="mt-5">
                    <h3 className="text-lg font-display font-bold text-[#0A0A0A]">
                      {sec.subheading}
                    </h3>
                    {sec.subParagraphs?.map((sp, spIdx) => (
                      <p key={spIdx} className="mt-2.5 text-[15px] leading-relaxed text-[#2a2a26]">
                        {sp}
                      </p>
                    ))}
                  </div>
                )}

                {/* Contextual mid-article Amazon card on Informational pages */}
                {article.type === "informational" && idx === 1 && (
                  <AmazonAffiliateBox
                    heading={affiliateBundle.heading}
                    items={affiliateBundle.items}
                    customSearchQueryUS={affiliateBundle.customSearchQueryUS}
                    customSearchQueryES={affiliateBundle.customSearchQueryES}
                  />
                )}
              </section>
            ))}
          </div>

          {/* Buyer's Guide (Transactional) */}
          {article.buyersGuide && (
            <section
              id="buyers-guide"
              className="mt-10 rounded-3xl border border-[#e4e4df] bg-white p-6 sm:p-8 scroll-mt-24"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5A00]">
                Buying Criteria Checklist
              </p>
              <h2 className="mt-1.5 text-2xl font-display font-extrabold text-[#0A0A0A]">
                {article.buyersGuide.heading}
              </h2>
              <div className="mt-3 space-y-3.5 text-[15px] leading-relaxed text-[#2a2a26]">
                {article.buyersGuide.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {article.buyersGuide.checklist?.length > 0 && (
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 text-xs sm:text-sm">
                  {article.buyersGuide.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-xl border border-[#e4e4df] bg-[#F8F8F6] p-3 text-[#1c1c1a]"
                    >
                      <span className="font-bold text-[#0028D8]">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {/* Ensure Transactional pages also have contextual accessory kit */}
          {article.type === "transactional" && (
            <AmazonAffiliateBox
              heading={affiliateBundle.heading}
              items={affiliateBundle.items}
              customSearchQueryUS={affiliateBundle.customSearchQueryUS}
              customSearchQueryES={affiliateBundle.customSearchQueryES}
            />
          )}

          {/* Interactive FAQ Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section
              id="faqs"
              className="mt-10 rounded-3xl border border-[#e4e4df] bg-white p-6 sm:p-8 scroll-mt-24"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF1E8A]">
                Common Questions
              </p>
              <h2 className="mt-1 text-2xl font-display font-extrabold text-[#0A0A0A]">
                Frequently Asked Questions
              </h2>
              <div className="mt-4 divide-y divide-[#e4e4df]">
                {article.faqs.map((faq) => (
                  <details key={faq.question} className="faq-item py-4">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-sm sm:text-base font-bold text-[#0A0A0A]">
                      <span>{faq.question}</span>
                      <span className="faq-plus shrink-0 text-lg text-[#6b6b66] transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#575752]">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Author & Editorial Methodology Box */}
          <aside className="mt-10 rounded-3xl border border-[#e4e4df] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0028D8]">
                Editorial Review &amp; Spec Verification
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#0A0A0A]">
                {article.author || `${SITE_NAME} Editorial Team`} · Published by {LEGAL_OWNER.name}
              </p>
              <p className="mt-1 text-xs text-[#575752] max-w-xl">
                Our guides cross-check manufacturer technical specifications, US event rental pricing standards, and real Amazon customer failure modes without paid brand placements.
              </p>
            </div>
            <Link
              href="/about/"
              className="shrink-0 rounded-full border border-[#0A0A0A] px-4 py-2 text-xs font-bold text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
            >
              Our Methodology
            </Link>
          </aside>

          {/* Dynamically Filtered Related Published Guides (0 links to future noindex vault pages) */}
          {related.length > 0 && (
            <section className="mt-12">
              <div className="flex items-end justify-between gap-3 mb-5">
                <h2 className="text-2xl font-display font-extrabold text-[#0A0A0A]">
                  Related Guides in {cluster?.shortName || clusterName}
                </h2>
                <Link
                  href={`/category/${article.cluster}/`}
                  className="text-xs font-bold text-[#0028D8] hover:underline"
                >
                  Open Full Hub →
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/${rel.slug}/`}
                    className="group rounded-2xl border border-[#e4e4df] bg-white p-5 hover:border-[#0A0A0A] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF1E8A]">
                        {rel.type === "transactional" ? "Gear Comparison" : "Playbook"}
                      </span>
                      <h3 className="mt-1.5 font-display text-sm font-bold text-[#0A0A0A] group-hover:text-[#0028D8] leading-snug">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="mt-3 text-[11px] font-bold text-[#575752] group-hover:text-[#0A0A0A]">
                      Read Guide ({rel.readTimeMinutes} min) →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Sticky Desktop Sidebar: TOC + Calculator Shortcut */}
        <aside className="hidden lg:block sticky top-24 space-y-5">
          {tocItems.length > 0 && (
            <div className="rounded-3xl border border-[#e4e4df] bg-white p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6b6b66]">
                On This Page
              </p>
              <ol className="mt-3 space-y-2 text-xs text-[#2a2a26]">
                {tocItems.map((t, idx) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className="hover:text-[#0028D8] transition-colors leading-snug block"
                    >
                      <span className="text-[#8f8f88] mr-1.5">{idx + 1}.</span>
                      {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="rounded-3xl bg-[#0A0A0A] text-white p-5 space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF5A00]">
              Free Event Tool
            </p>
            <p className="font-display text-base font-bold leading-snug">
              Need exact balloon counts &amp; client pricing?
            </p>
            <p className="text-xs text-white/70">
              Calculate 5&quot;–36&quot; bag counts, labor hours, and suggested US quotes in 15 seconds.
            </p>
            <Link
              href="/#calculator"
              className="inline-flex w-full items-center justify-center rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#0A0A0A] hover:bg-[#FF1E8A] hover:text-white transition-colors"
            >
              Open Arch Calculator →
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
