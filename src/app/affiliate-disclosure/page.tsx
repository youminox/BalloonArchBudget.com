import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
  robots: { index: true, follow: true },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="wrap py-12 max-w-4xl space-y-8">
      <Breadcrumbs items={[{ name: "Amazon Affiliate Disclosure" }]} />
      <header className="space-y-3">
        <div className="h-[4px] w-16 rounded-full ink-hairline" />
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0A0A0A]">
          Amazon Affiliate Disclosure
        </h1>
      </header>

      <div className="rounded-3xl border border-[#e4e4df] bg-white p-7 sm:p-9 space-y-5 text-sm leading-relaxed text-[#2a2a26]">
        <div className="rounded-2xl border-l-4 border-[#FF5A00] bg-[#F8F8F6] p-5 font-semibold text-[#0A0A0A]">
          As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
        </div>

        <p>
          <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}), participates in the Amazon
          Services LLC Associates Program and Amazon EU Associates Programme, affiliate advertising
          programs designed to provide a means for sites to earn advertising fees by advertising and
          linking to <strong>Amazon.com</strong> and <strong>Amazon.es</strong>.
        </p>

        <h2 className="text-lg font-display font-bold text-[#0A0A0A]">
          Does This Cost You Anything Extra?
        </h2>
        <p>
          No. Clicking an affiliate link on {SITE_DOMAIN} never increases the price you pay on
          Amazon. Any commission earned comes strictly from Amazon&apos;s referral fee and helps keep
          our interactive Balloon Arch Calculator and technical guides 100% free to use.
        </p>

        <h2 className="text-lg font-display font-bold text-[#0A0A0A]">
          Editorial Independence
        </h2>
        <p>
          We compare real balloon pumps, professional latex brands, metal arch stands, shimmer walls,
          lighting, and rigging adhesives based on technical specifications, load ratings, and value
          for US decorators. Brands cannot pay to alter rankings or suppress honest trade-offs. All
          outgoing Amazon affiliate links carry <code>rel=&quot;nofollow sponsored&quot;</code> in
          full compliance with Google Search Essentials and FTC guidelines.
        </p>

        <p>
          Questions regarding our affiliate disclosures may be sent to{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0028D8] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
