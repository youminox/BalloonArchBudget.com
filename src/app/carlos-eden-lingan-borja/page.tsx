import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — BalloonArchBudget.com Owner",
  description:
    "Meet Carlos Eden Lingan Borja (Charlie Lingan), founder, legal owner, and editorial director of BalloonArchBudget.com—covering balloon arch calculators, COGS pricing formulas, and pro gear reviews.",
  alternates: { canonical: CANONICAL_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description:
      "Official publisher identity, editorial standards, and direct contact for BalloonArchBudget.com, owned by Carlos Eden Lingan Borja (Charlie Lingan).",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: `Carlos Eden Lingan Borja — Publisher of ${SITE_DOMAIN}`,
  url: CANONICAL_URL,
  description: `Official ownership and editorial accountability statement for ${SITE_DOMAIN}, founded and directed by Carlos Eden Lingan Borja (Charlie Lingan).`,
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Digital Entrepreneur & Editorial Director",
    worksFor: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  },
};

export default function OwnerProfilePage() {
  return (
    <div className="wrap py-12 max-w-5xl space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      <Breadcrumbs items={[{ name: "Carlos Eden Lingan Borja" }]} />

      {/* Layout Variant 3: High-contrast dark ink editorial hero with compliance standards */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0A0A0A] text-white p-8 sm:p-11 border border-[#222220]">
        <div
          aria-hidden="true"
          className="h-1.5 w-24 rounded-full ink-hairline mb-6"
        />
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div className="space-y-4">
            <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF5A00]">
              BalloonArchBudget.com Publisher &amp; Legal Ownership
            </span>
            <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white leading-[1.08]">
              CARLOS EDEN LINGAN BORJA
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              <strong className="text-white">{SITE_DOMAIN}</strong> is legally owned and editorially
              directed by{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              . Serving as founder, publisher, and accountable editorial director, he oversees every
              balloon arch sizing formula, decorator margin sheet, and Amazon equipment evaluation
              published across {SITE_NAME}.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/5 p-5 space-y-3 text-xs">
            <span className="block font-bold uppercase tracking-[0.16em] text-white/60">
              Editorial Governance &amp; Disclosures
            </span>
            <ul className="space-y-2 text-white/85">
              <li className="flex items-start gap-2.5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#0028D8]" />
                <span>
                  Published under Google E-E-A-T accountability standards for event budgeting guides
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#FF1E8A]" />
                <span>
                  Operated in full alignment with Google AdSense publisher transparency requirements
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#FF5A00]" />
                <span>
                  Disclosed per the Amazon Associates Operating Agreement on all gear reviews
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Main Bento Grid: Balloon Niche Mission on Left, Trajectory + Contact Cards on Right */}
      <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] items-start">
        <article className="rounded-3xl border border-[#e4e4df] bg-white p-7 sm:p-9 space-y-6 text-sm sm:text-[15px] leading-relaxed text-[#2a2a26]">
          <div className="space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#0028D8]">
              Decorator Math &amp; Hardware Benchmarks
            </span>
            <h2 className="text-2xl font-display font-extrabold text-[#0A0A0A]">
              How BalloonArchBudget.com Brings Decorator Math to Balloon Arch Planning
            </h2>
          </div>

          <p>
            Estimating a balloon installation without clear cluster geometry leads to predictable
            headaches: DIY hosts run out of 5-inch and 11-inch accents midway through assembly,
            lightweight frames buckle during outdoor setups, and emerging stylists underprice
            multi-hour garlands once latex waste, transport, and strike labor are counted.
          </p>

          <p>
            {SITE_DOMAIN} was built to give party hosts and working event decorators reliable
            numbers before they spend a dollar. Our interactive balloon arch calculator translates
            arch span, column profile, and organic size ratios into realistic bag counts for Tuftex
            and Sempertex latex, while our hands-on comparisons break down real Amazon options
            across Lagenda digital timer pumps, dual-nozzle inflators, steel Chiara backdrop stands,
            sequin shimmer walls, and venue-safe rigging hardware.
          </p>

          <p>
            Rather than publishing generic roundups, every guide on {SITE_NAME} pairs exact
            specifications—motor duty cycles, latex opacity, frame wall gauge, and ballast needs—with
            honest trade-offs so readers invest in balloon gear matched to their actual event
            schedule and budget.
          </p>

          <div className="grid gap-4 sm:grid-cols-3 pt-2">
            <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-4">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#0028D8]">
                Arch Cluster Math
              </h3>
              <p className="mt-1.5 text-xs text-[#575752]">
                Tested balloons-per-foot ratios and US wholesale COGS breakdowns for paid quotes.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-4">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#FF1E8A]">
                Verified Pro Gear
              </h3>
              <p className="mt-1.5 text-xs text-[#575752]">
                Side-by-side specs on Lagenda pumps, Chiara stands, Tuftex latex, and shimmer walls.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-4">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A00]">
                Honest Trade-Offs
              </h3>
              <p className="mt-1.5 text-xs text-[#575752]">
                Transparent Amazon affiliate disclosures with zero sponsored ranking overrides.
              </p>
            </div>
          </div>
        </article>

        <aside className="space-y-6">
          {/* Professional Business Trajectory Credential Card (ZERO external links to brands) */}
          <div className="rounded-3xl border border-[#e4e4df] bg-white p-7 space-y-5">
            <div className="space-y-1.5">
              <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF1E8A]">
                Founder Background
              </span>
              <h2 className="text-xl font-display font-extrabold text-[#0A0A0A]">
                Business Experience Behind BalloonArchBudget.com: You Minox, Venzzio &amp; Proflimsa
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-[#2a2a26]">
              The cost discipline behind {SITE_DOMAIN} comes from Charlie Lingan&apos;s background as
              a digital entrepreneur who has built and managed real commercial brands spanning online
              publishing platforms, consumer commerce, and operational service businesses.
            </p>

            <div className="space-y-3">
              <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] px-4 py-3.5">
                <h3 className="font-display text-sm font-extrabold text-[#0A0A0A]">You Minox</h3>
                <p className="mt-0.5 text-xs text-[#575752]">
                  Digital venture hub focused on interactive web calculators, niche media systems,
                  and practical buying tools like {SITE_NAME}.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] px-4 py-3.5">
                <h3 className="font-display text-sm font-extrabold text-[#0A0A0A]">Venzzio</h3>
                <p className="mt-0.5 text-xs text-[#575752]">
                  Consumer-facing brand strategy, product positioning, and merchandising experience
                  that shapes how we evaluate hardware value.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] px-4 py-3.5">
                <h3 className="font-display text-sm font-extrabold text-[#0A0A0A]">Proflimsa</h3>
                <p className="mt-0.5 text-xs text-[#575752]">
                  Established operational and service-sector business grounding our realistic view
                  of labor hours, margins, and commercial equipment durability.
                </p>
              </div>
            </div>
          </div>

          {/* Direct Official Contact Card */}
          <div className="rounded-3xl border border-[#e4e4df] bg-white p-7 space-y-4">
            <div className="space-y-1.5">
              <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5A00]">
                Publisher Desk
              </span>
              <h2 className="text-xl font-display font-extrabold text-[#0A0A0A]">
                Reach the BalloonArchBudget.com Publisher for Calculator &amp; Spec Corrections
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-[#2a2a26]">
              If you spot a balloon pack count change, want to flag an updated pump or Chiara stand
              specification, or have editorial, legal, or commercial inquiries regarding{" "}
              {SITE_DOMAIN}, write directly to our official inbox.
            </p>

            <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-4 space-y-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#575752]">
                Official Publisher Email
              </span>
              <div className="font-display text-base font-extrabold text-[#0A0A0A]">
                <a
                  href="mailto:info@charlielingan.com"
                  className="text-[#0028D8] underline underline-offset-2 hover:text-[#FF1E8A] transition-colors"
                >
                  info@charlielingan.com
                </a>
              </div>
              <span className="block text-xs text-[#575752]">
                Legal Owner: {LEGAL_OWNER.name} · {LEGAL_OWNER.location}
              </span>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Full-Width Contextual Band with SINGLE external dofollow link to charlielingan.com */}
      <section className="rounded-3xl border border-[#e4e4df] bg-white p-7 sm:p-9 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#e4e4df] pb-5">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#0028D8]">
              Founder Reference
            </span>
            <h2 className="mt-1 text-xl sm:text-2xl font-display font-extrabold text-[#0A0A0A]">
              Official Publisher Portfolio Connected to BalloonArchBudget.com
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link
              href="/about/"
              className="rounded-full border border-[#e4e4df] bg-[#F8F8F6] px-4 py-2 text-[#0A0A0A] hover:border-[#0028D8] transition-colors"
            >
              Editorial Methodology
            </Link>
            <Link
              href="/affiliate-disclosure/"
              className="rounded-full border border-[#e4e4df] bg-[#F8F8F6] px-4 py-2 text-[#0A0A0A] hover:border-[#0028D8] transition-colors"
            >
              Affiliate Disclosure
            </Link>
            <Link
              href="/contact/"
              className="rounded-full border border-[#e4e4df] bg-[#F8F8F6] px-4 py-2 text-[#0A0A0A] hover:border-[#0028D8] transition-colors"
            >
              Legal Notice
            </Link>
          </div>
        </div>

        <p className="text-sm sm:text-[15px] leading-relaxed text-[#2a2a26]">
          Every pricing worksheet and balloon equipment comparison on {SITE_DOMAIN} is backed by
          named, verifiable ownership rather than an anonymous content team. To review additional
          calculator projects, brand ventures, and official publisher announcements directly from
          the founder, visit{" "}
          <a
            href="https://charlielingan.com"
            target="_blank"
            rel="noopener"
            className="font-semibold text-[#0028D8] underline decoration-[#0028D8]/40 underline-offset-2 hover:text-[#FF1E8A] transition-colors"
          >
            Charlie Lingan
          </a>
          .
        </p>
      </section>
    </div>
  );
}
