import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & Editorial Methodology",
  description:
    "How BalloonArchBudget.com researches balloon arch counts, US decorator pricing formulas, and hands-on Amazon balloon equipment comparisons.",
  alternates: { canonical: `${SITE_URL}/about/` },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  return (
    <div className="wrap py-12 max-w-4xl space-y-8">
      <Breadcrumbs items={[{ name: "About & Editorial Methodology" }]} />

      <header className="space-y-3">
        <div className="h-[4px] w-16 rounded-full ink-hairline" />
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0028D8]">
          Editorial Independence &amp; Methodology
        </p>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0A0A0A]">
          About {SITE_DOMAIN} &amp; How We Research Balloon Equipment
        </h1>
      </header>

      <div className="rounded-3xl border border-[#e4e4df] bg-white p-7 sm:p-9 space-y-6 text-sm sm:text-[15px] leading-relaxed text-[#2a2a26]">
        <p>
          <strong>{SITE_DOMAIN}</strong> is an independent United States resource built for DIY event
          hosts, party planners, and professional balloon decor entrepreneurs decorating birthdays,
          weddings, baby showers, graduations, and corporate activations. Our mission is simple:
          replace vague guesswork with verifiable balloon-per-foot geometry, honest wholesale COGS
          pricing math, and objective comparisons of real brands sold on Amazon.
        </p>

        <h2 className="text-xl font-display font-extrabold text-[#0A0A0A]">
          How We Research &amp; Evaluate Products
        </h2>
        <ul className="space-y-2.5 list-disc pl-5">
          <li>
            <strong>Real Models Only:</strong> We never publish vague generic lists. Every product
            comparison examines verified Amazon brands and exact models (such as Lagenda B322,
            Lagenda B231, Idaodan 600W, Tuftex, Sempertex, Kalisan, Anagram, Fomcet, Toolterritary,
            EMART, Art3d, U&apos;King, UGlu Dashes, and 3M Command).
          </li>
          <li>
            <strong>Technical Benchmarks Over Hype:</strong> We evaluate pumps on motor wattage,
            thermal shut-off duty cycles, timer precision, and nozzle fit; metal arch stands on tube
            gauge, base footprint, and wind ballast compatibility; and latex balloons on wall
            uniformity, neck length, opacity, and outdoor oxidation resistance.
          </li>
          <li>
            <strong>Honest Trade-Offs &amp; Zero Fake Ratings:</strong> Every reviewed model lists
            real limitations alongside strengths, and we strictly prohibit fabricated star ratings or
            synthetic review scores.
          </li>
          <li>
            <strong>Transparent Pricing &amp; Affiliate Standards:</strong> Our interactive calculator
            models real US wholesale material prices and labor hours. Commercial links to Amazon use{" "}
            <code>rel=&quot;nofollow sponsored&quot;</code> and are clearly disclosed at the top of
            every review.
          </li>
        </ul>

        <h2 className="text-xl font-display font-extrabold text-[#0A0A0A]">
          Publisher &amp; Ownership
        </h2>
        <p>
          {SITE_NAME} ({SITE_DOMAIN}) is owned and published by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>.
          For editorial corrections, product specification updates, or business inquiries, contact{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0028D8] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          or visit our{" "}
          <Link href="/contact/" className="font-semibold text-[#0028D8] underline">
            Legal Notice &amp; Contact page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
