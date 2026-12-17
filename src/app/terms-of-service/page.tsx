import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing access and use of calculators, pricing guides, and reviews on ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
  robots: { index: true, follow: true },
};

export default function TermsOfServicePage() {
  return (
    <div className="wrap py-12 max-w-4xl space-y-8">
      <Breadcrumbs items={[{ name: "Terms of Service" }]} />
      <header className="space-y-3">
        <div className="h-[4px] w-16 rounded-full ink-hairline" />
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0A0A0A]">
          Terms of Service — {SITE_DOMAIN}
        </h1>
        <p className="text-xs text-[#6b6b66]">Last Updated: December 17, 2026</p>
      </header>

      <div className="rounded-3xl border border-[#e4e4df] bg-white p-7 sm:p-9 space-y-5 text-sm leading-relaxed text-[#2a2a26]">
        <p>
          By accessing or using <strong>{SITE_DOMAIN}</strong>, operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}, email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0028D8] underline">
            {LEGAL_OWNER.email}
          </a>
          ), you agree to these Terms of Service.
        </p>

        <h2 className="text-lg font-display font-bold text-[#0A0A0A]">
          1. Informational &amp; Estimating Purpose
        </h2>
        <p>
          All balloon arch count estimates, material budgets, client pricing benchmarks, rigging
          tutorials, and equipment comparisons published on {SITE_DOMAIN} are provided for
          educational and planning purposes. Actual material prices, shipping rates, venue safety
          regulations, and weather conditions vary by US city and supplier; you remain solely
          responsible for verifying venue compliance, outdoor wind ballasting, and final client
          contracts.
        </p>

        <h2 className="text-lg font-display font-bold text-[#0A0A0A]">
          2. Third-Party Retailers &amp; Pricing Changes
        </h2>
        <p>
          Product availability, specifications, and prices on Amazon.com and Amazon.es change
          frequently. {SITE_DOMAIN} does not sell products directly and makes no warranty regarding
          third-party merchant fulfillment, shipping times, or manufacturer warranties.
        </p>

        <h2 className="text-lg font-display font-bold text-[#0A0A0A]">
          3. Intellectual Property
        </h2>
        <p>
          All original text, comparison tables, calculator logic, layout designs, and visual assets
          published on {SITE_DOMAIN} belong to {LEGAL_OWNER.name} unless otherwise credited. You may
          link to our guides freely, but bulk scraping, republication, or commercial redistribution
          without written permission is prohibited.
        </p>
      </div>
    </div>
  );
}
