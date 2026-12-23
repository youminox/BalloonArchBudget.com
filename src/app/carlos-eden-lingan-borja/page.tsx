import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Site Owner & Publisher",
  description:
    "Official ownership, editorial governance, and publisher contact page for BalloonArchBudget.com, founded and directed by Carlos Eden Lingan Borja (Charlie Lingan).",
  alternates: { canonical: CANONICAL_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description:
      "Meet Carlos Eden Lingan Borja (Charlie Lingan), legal owner and editorial director of BalloonArchBudget.com.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: `Carlos Eden Lingan Borja — Site Owner of ${SITE_DOMAIN}`,
  url: CANONICAL_URL,
  description: `Official publisher identification and editorial accountability statement for ${SITE_DOMAIN}, owned by Carlos Eden Lingan Borja (Charlie Lingan).`,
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

      {/* Layout Variant 3: High-contrast dark ink editorial hero with compliance tags */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0A0A0A] text-white p-8 sm:p-11 border border-[#222220]">
        <div
          aria-hidden="true"
          className="h-1.5 w-24 rounded-full ink-hairline mb-6"
        />
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF5A00]">
              Official Publisher &amp; Editorial Ownership
            </p>
            <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white leading-[1.08]">
              CARLOS EDEN LINGAN BORJA
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              <strong className="text-white">{SITE_DOMAIN}</strong> is owned, operated, and
              editorially directed by{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              . He is the founder, legal owner, and accountable editorial lead behind every
              balloon count formula, decorator pricing worksheet, and equipment guide published on
              this domain.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/5 p-5 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-[0.16em] text-white/60">
              Transparency &amp; Policy Alignment
            </p>
            <ul className="space-y-2 text-white/85">
              <li className="flex items-start gap-2.5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#0028D8]" />
                <span>Aligned with Google E-E-A-T authorship &amp; publisher standards</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#FF1E8A]" />
                <span>Compliant with Google AdSense publisher transparency policies</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#FF5A00]" />
                <span>Operated under the Amazon Associates Operating Agreement</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Main Bento Grid: Niche Mission on Left, Trajectory + Contact Cards on Right */}
      <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] items-start">
        <article className="rounded-3xl border border-[#e4e4df] bg-white p-7 sm:p-9 space-y-6 text-sm sm:text-[15px] leading-relaxed text-[#2a2a26]">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0028D8]">
              Project Mission &amp; Niche Purpose
            </p>
            <h2 className="text-2xl font-display font-extrabold text-[#0A0A0A]">
              Why {SITE_DOMAIN} Was Built for Balloon Decorators &amp; DIY Hosts
            </h2>
          </div>

          <p>
            Planning a balloon arch or pricing a paid event installation often turns into costly
            trial and error. Party hosts routinely under-order 5-inch filler clusters or buy
            fragile backdrop stands that tip outdoors, while new decorators struggle to turn raw
            bag counts and setup hours into sustainable client quotes.
          </p>

          <p>
            {SITE_NAME} was created to replace guesswork with transparent math and field-relevant
            gear specifications. Our interactive balloon arch calculator models real arch lengths,
            organic sizing ratios, and density multipliers so readers know exactly how many bags of
            Tuftex or Sempertex latex to order before checking out. Alongside the calculators, we
            publish decorator COGS pricing frameworks and side-by-side Amazon equipment
            comparisons covering Lagenda digital timer pumps, dual-nozzle inflators, metal Chiara
            arch frames, sequin shimmer walls, and damage-free venue rigging adhesives.
          </p>

          <p>
            Every specification table and buying guide is structured to save event stylists both
            budget and installation time. We highlight practical limitations alongside product
            strengths so readers can choose hardware suited to their real event volume rather than
            overpaying for features they do not need.
          </p>

          <div className="grid gap-4 sm:grid-cols-3 pt-2">
            <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0028D8]">
                Math First
              </p>
              <p className="mt-1.5 text-xs text-[#575752]">
                Verifiable balloon-per-foot geometry and realistic wholesale material costs.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF1E8A]">
                Real Hardware
              </p>
              <p className="mt-1.5 text-xs text-[#575752]">
                Concrete specs on pumps, latex wall thickness, frame gauges, and wind ballast.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A00]">
                Clear Disclosures
              </p>
              <p className="mt-1.5 text-xs text-[#575752]">
                Editorial verdicts stay independent from advertising and affiliate referrals.
              </p>
            </div>
          </div>
        </article>

        <aside className="space-y-6">
          {/* Professional Business Trajectory Credential Card (ZERO external links to brands) */}
          <div className="rounded-3xl border border-[#e4e4df] bg-white p-7 space-y-5">
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF1E8A]">
                Business Trajectory
              </p>
              <h2 className="text-xl font-display font-extrabold text-[#0A0A0A]">
                Entrepreneurial &amp; Brand Track Record
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-[#2a2a26]">
              Beyond specialized publishing, Carlos Eden Lingan Borja is a digital entrepreneur
              with hands-on experience founding, scaling, and operating commercial brands across
              digital products and real-world service ventures.
            </p>

            <div className="space-y-3">
              <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] px-4 py-3.5">
                <p className="font-display text-sm font-extrabold text-[#0A0A0A]">You Minox</p>
                <p className="mt-0.5 text-xs text-[#575752]">
                  Digital ventures, web publishing architecture, and audience-first online tools.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] px-4 py-3.5">
                <p className="font-display text-sm font-extrabold text-[#0A0A0A]">Venzzio</p>
                <p className="mt-0.5 text-xs text-[#575752]">
                  Brand development, commercial positioning, and consumer-focused operations.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] px-4 py-3.5">
                <p className="font-display text-sm font-extrabold text-[#0A0A0A]">Proflimsa</p>
                <p className="mt-0.5 text-xs text-[#575752]">
                  Established commercial operations and practical service execution.
                </p>
              </div>
            </div>
          </div>

          {/* Direct Official Contact Card */}
          <div className="rounded-3xl border border-[#e4e4df] bg-white p-7 space-y-4">
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5A00]">
                Direct Official Contact
              </p>
              <h2 className="text-xl font-display font-extrabold text-[#0A0A0A]">
                Questions, Corrections &amp; Inquiries
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-[#2a2a26]">
              Readers, balloon stylists, product manufacturers, and advertisers are welcome to
              reach out directly for calculator feedback, editorial updates, legal notices, or
              commercial inquiries.
            </p>

            <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-4 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#575752]">
                Direct Email
              </p>
              <p className="font-display text-base font-extrabold text-[#0A0A0A]">
                <a
                  href="mailto:info@charlielingan.com"
                  className="text-[#0028D8] underline underline-offset-2 hover:text-[#FF1E8A] transition-colors"
                >
                  info@charlielingan.com
                </a>
              </p>
              <p className="text-xs text-[#575752]">
                Owner: {LEGAL_OWNER.name} · {LEGAL_OWNER.location}
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Full-Width Contextual Band with SINGLE external dofollow link to charlielingan.com */}
      <section className="rounded-3xl border border-[#e4e4df] bg-white p-7 sm:p-9 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#e4e4df] pb-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0028D8]">
              Personal Hub &amp; Portfolio
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-display font-extrabold text-[#0A0A0A]">
              Broader Digital Work &amp; Accountability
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
          {SITE_DOMAIN} is part of an independent network of calculator-driven buyer guides built
          on clear ownership and practical product data. To explore additional publishing projects,
          entrepreneurial background, and official updates directly from the founder, visit{" "}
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
