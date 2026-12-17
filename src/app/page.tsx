import type { Metadata } from "next";
import Link from "next/link";
import HeroInkReveal from "@/components/HeroInkReveal";
import BalloonArchCalculator from "@/components/BalloonArchCalculator";
import RetentionShowcase from "@/components/RetentionShowcase";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import JsonLd from "@/components/JsonLd";
import { CATALOG } from "@/lib/amazon";
import {
  getPublishedArticles,
  getPublishedImageTransactionalArticles,
  toArticleCardDTO,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Balloon Arch Calculator, Pro Pricing & Amazon Gear Reviews`,
  description:
    "Calculate exact balloon counts by arch length, size ratio, and density. Compare DIY budgets vs. pro US client quotes and read real Amazon reviews of Lagenda pumps, Tuftex, Sempertex, and Chiara arch frames.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const MARQUEE_ROW_1 = [
  "14–18 Balloons/Ft Organic Standard",
  "Tuftex & Sempertex Tested",
  "Lagenda B322 & B231 Digital Sizing",
  "DIY Cost vs. Pro US Client Quote",
  "Fomcet & EMART Load-Tested Stands",
  "8% Pop Buffer Included",
  "UGlu Dashes vs. 3M Command",
];

const MARQUEE_ROW_2 = [
  "Weddings & Chiara Backdrops",
  "Baby Showers & Gender Reveals",
  "Graduation Stage Arches",
  "Corporate Branded Columns",
  "Milestone Birthdays",
  "Double-Stuffed Color Recipes",
  "90°F Outdoor Sun Protocols",
];

const HOME_FAQS = [
  {
    q: "How many balloons do you need per foot for an organic balloon arch?",
    a: "A lush professional organic garland requires 14 to 16 balloons per linear foot across 5-inch, 11-inch, 17-inch, and 24-inch sizes, plus an 8% pop buffer. Light accent garlands drop to 10 balloons/ft, while dense couture photo-wall builds reach 20 to 22 balloons/ft.",
  },
  {
    q: "How much does a professional balloon arch cost in the United States?",
    a: "US professional balloon stylists typically charge $22 to $35 per linear foot for single-layer organic garlands and $35 to $50+ per foot for custom double-stuffed palettes, Chiara backdrop rentals, and outdoor rigging, plus a $75 to $175 delivery and strike fee.",
  },
  {
    q: "Should I buy a $20 600W Amazon pump or a Lagenda digital timer inflator?",
    a: "If you build 1 to 4 arches a year for family parties, a $20 Idaodan or BOMPOW 600W dual-nozzle pump saves hours. Once you book paid weekly events, a Lagenda B231 or dual-nozzle Lagenda B322 digital timer pays for itself in 2 jobs by eliminating manual sizer-box labor.",
  },
  {
    q: "Why do pro decorators prefer Tuftex and Sempertex over cheap assorted kits?",
    a: "Commercial latex brands like Tuftex (USA) and Sempertex (Colombia) feature thicker, uniform walls and longer tying necks, cutting mid-build pop rates dramatically and holding round shapes under 600W electric air pressure and outdoor heat.",
  },
];

export default function HomePage() {
  const published = getPublishedArticles();
  const imageReviews = getPublishedImageTransactionalArticles();
  const latestInformational = published
    .filter((a) => a.type === "informational")
    .slice(0, 8)
    .map(toArticleCardDTO);

  const countByCluster = new Map<string, number>();
  for (const art of published) {
    countByCluster.set(art.cluster, (countByCluster.get(art.cluster) || 0) + 1);
  }

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
        inLanguage: "en-US",
        description:
          "Interactive balloon arch count and budget calculator, pro decorator pricing formulas, and hands-on Amazon balloon equipment comparisons.",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        email: LEGAL_OWNER.email,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={ld} />

      {/* 1. Craftline Ink-Reveal Interactive Hero Canvas */}
      <HeroInkReveal
        activeCount={published.length}
        imageReviewCount={imageReviews.length}
      />

      {/* 2. Dual Counter-Directional 60fps Marquee Ribbon (prunex1.com retention cadence) */}
      <div className="mt-6 border-y border-[#e4e4df] bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm sm:text-base font-bold text-[#0A0A0A]/85"
              aria-hidden={k === 1}
            >
              {MARQUEE_ROW_1.map((item) => (
                <span key={item} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[1px] bg-gradient-to-tr from-[#0028D8] to-[#FF1E8A]" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2.5" aria-hidden="true">
          {[0, 1].map((k) => (
            <div className="marquee-track text-[11px] font-bold uppercase tracking-[0.18em] text-[#6b6b66]" key={k}>
              {MARQUEE_ROW_2.map((item) => (
                <span key={item} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A00]" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Interactive Balloon Arch & Pro Quote Calculator */}
      <BalloonArchCalculator />

      {/* 4. Featured Photo Gallery — EXCLUSIVELY populated by Transactional Articles with Real <100 KB WebP Photos */}
      <section id="gear-reviews" className="wrap py-14 scroll-mt-20" data-reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A00]">
              Visual Equipment Lab · Real Brand &amp; Model Benchmarks
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-display font-extrabold text-[#0A0A0A]">
              Featured Balloon Gear &amp; Hardware Comparisons
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#575752]">
              Every visual guide below analyzes real Amazon models across pumps, commercial latex, Chiara stands, shimmer walls, wireless uplights, and venue-safe rigging.
            </p>
          </div>
          <Link
            href="/category/electric-balloon-pumps/"
            className="text-xs font-bold uppercase tracking-wider text-[#0028D8] hover:underline shrink-0"
          >
            Browse All Gear Hubs →
          </Link>
        </div>

        {imageReviews.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {imageReviews.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="group rounded-3xl border border-[#e4e4df] bg-white overflow-hidden shadow-xs hover:shadow-lg hover:border-[#0A0A0A] transition-all flex flex-col"
              >
                <div className="relative aspect-[16/9] bg-[#eaecef] overflow-hidden">
                  <img
                    src={art.heroImage!}
                    alt={art.heroAlt || art.title}
                    width={960}
                    height={540}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0A0A0A]/85 backdrop-blur-xs px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    {art.cluster.replace(/-/g, " ").slice(0, 22)}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0A0A0A] group-hover:text-[#0028D8] transition-colors leading-snug line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#575752] line-clamp-2 leading-relaxed">
                      {art.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#e4e4df] text-[11px] font-bold">
                    <span className="text-[#FF1E8A]">Compare Models →</span>
                    <span className="text-[#6b6b66]">{art.readTimeMinutes} min</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 5. Interactive Size Ratio Counters & Indoor vs Outdoor Heat Switcher */}
      <RetentionShowcase />

      {/* 6. 8 Topical Silo Hubs (<= 2 Clicks from Home) */}
      <section id="silo-hubs" className="wrap py-14 scroll-mt-20" data-reveal>
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0028D8]">
            Zero-Overlap Topical Architecture
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-display font-extrabold text-[#0A0A0A]">
            Explore All 8 Balloon Arch &amp; Event Styling Hubs
          </h2>
          <p className="mt-2 text-sm text-[#575752]">
            Jump straight into pricing spreadsheets, count calculators, pump benchmarks, latex brand tests, frame reviews, and step-by-step rigging guides.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c) => {
            const liveCount = countByCluster.get(c.id) || 0;
            return (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                className="group rounded-3xl border border-[#e4e4df] bg-white p-6 hover:border-[#0A0A0A] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: c.accent }}
                    />
                    <span className="rounded-full bg-[#F8F8F6] border border-[#e4e4df] px-2.5 py-0.5 text-[10px] font-bold text-[#0A0A0A]">
                      {liveCount} Live Guides
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0A0A0A] group-hover:text-[#0028D8] transition-colors leading-snug">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#575752]">{c.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A] group-hover:text-[#FF1E8A]">
                  Open Hub →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. Latest Published Informational Guides (Typographic Editorial Cards) */}
      {latestInformational.length > 0 && (
        <section className="wrap py-12" data-reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF1E8A]">
                Tutorials, Formulas &amp; Business Pricing
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-display font-extrabold text-[#0A0A0A]">
                Essential Balloon Arch Tutorials &amp; Costing Playbooks
              </h2>
            </div>
            <Link
              href="/category/balloon-arch-cost-and-pricing/"
              className="text-xs font-bold uppercase tracking-wider text-[#0028D8] hover:underline"
            >
              All Cost &amp; Math Guides →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {latestInformational.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="group rounded-2xl border border-[#e4e4df] bg-white p-5 hover:border-[#0A0A0A] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="h-[3px] w-10 rounded-full ink-hairline mb-3" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6b6b66]">
                    {art.cluster.replace(/-/g, " ")}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0A0A0A] group-hover:text-[#0028D8] leading-snug">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#575752] line-clamp-3 leading-relaxed">
                    {art.metaDescription}
                  </p>
                </div>
                <span className="mt-4 text-[11px] font-bold text-[#0A0A0A] group-hover:text-[#FF5A00]">
                  Read Playbook ({art.readTimeMinutes} min) →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 8. Core Decorator Toolkit Amazon Box */}
      <div className="wrap">
        <AmazonAffiliateBox
          heading="Core Pro Balloon Arch Starter Kit (Verified US Amazon Models)"
          items={[CATALOG.LAGENDA_B322, CATALOG.TUFTEX_LATEX, CATALOG.FOMCET_CHIARA_TRIO]}
          customSearchQueryUS="professional balloon arch kit Lagenda pump Tuftex Chiara arch stand"
          customSearchQueryES="kit profesional arco globos inflador electrico soporte Chiara"
        />
      </div>

      {/* 9. E-E-A-T Editorial Methodology & Home FAQs */}
      <section className="wrap py-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]" data-reveal>
        <div className="rounded-3xl border border-[#e4e4df] bg-white p-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0028D8]">
              How We Research &amp; Benchmark
            </p>
            <h2 className="mt-2 text-2xl font-display font-extrabold text-[#0A0A0A]">
              Real Spec Sheets, Honest COGS Math &amp; Zero Fake Star Ratings
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#575752]">
              Every equipment comparison on {SITE_DOMAIN} evaluates concrete US Amazon models on motor wattage, duty cycle, steel tube gauge, base plate stability, latex neck elasticity, and per-event amortization—not vague marketing copy.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/about/"
              className="rounded-full bg-[#0A0A0A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0028D8] transition-colors"
            >
              Read Editorial Methodology
            </Link>
            <Link
              href="/affiliate-disclosure/"
              className="rounded-full border border-[#d6d6d0] bg-[#F8F8F6] px-5 py-2.5 text-xs font-bold text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors"
            >
              Affiliate Disclosure
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-[#e4e4df] bg-white p-7 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A00]">
            Quick Answers
          </p>
          <h2 className="text-2xl font-display font-extrabold text-[#0A0A0A]">
            Balloon Arch Budgeting &amp; Equipment FAQs
          </h2>
          <div className="pt-2 divide-y divide-[#e4e4df]">
            {HOME_FAQS.map((item) => (
              <details key={item.q} className="faq-item py-3.5 group">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-display font-bold text-[#0A0A0A]">
                  <span>{item.q}</span>
                  <span className="faq-plus shrink-0 text-lg font-normal text-[#6b6b66] transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#575752]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
