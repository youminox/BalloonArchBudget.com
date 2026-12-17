import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, explaining cookies, analytics, Google AdSense, Amazon Associates, and AI chat data handling.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="wrap py-12 max-w-4xl space-y-8">
      <Breadcrumbs items={[{ name: "Privacy Policy" }]} />
      <header className="space-y-3">
        <div className="h-[4px] w-16 rounded-full ink-hairline" />
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0A0A0A]">
          Privacy Policy — {SITE_DOMAIN}
        </h1>
        <p className="text-xs text-[#6b6b66]">Effective Date: December 17, 2026</p>
      </header>

      <div className="rounded-3xl border border-[#e4e4df] bg-white p-7 sm:p-9 space-y-5 text-sm leading-relaxed text-[#2a2a26]">
        <p>
          This Privacy Policy describes how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>{" "}
          (contact email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0028D8] underline">
            {LEGAL_OWNER.email}
          </a>
          ), collects, uses, and protects information when you visit our website.
        </p>

        <h2 className="text-lg font-display font-bold text-[#0A0A0A]">
          1. Information We Collect Automatically
        </h2>
        <p>
          Our interactive Balloon Arch Calculator runs directly in your browser and does not store
          personal financial records on our servers. Like most websites, standard technical data
          (browser type, device viewport, referring URL, and approximate timezone used to route
          Amazon store links accurately between Amazon.com and Amazon.es) may be processed locally or
          in aggregate server logs.
        </p>

        <h2 className="text-lg font-display font-bold text-[#0A0A0A]">
          2. Online AI Stylist Chat Data
        </h2>
        <p>
          If you voluntarily use the optional Balloon Stylist AI chat widget on {SITE_DOMAIN}, your
          questions, anonymous session identifier, and the assistant&apos;s responses are stored
          securely so we can deliver answers, improve accuracy, and respond to user inquiries. Please
          do not submit sensitive personal, payment, or health information inside the chat window.
        </p>

        <h2 className="text-lg font-display font-bold text-[#0A0A0A]">
          3. Third-Party Advertising (Google AdSense) &amp; Affiliate Cookies
        </h2>
        <p>
          {SITE_DOMAIN} uses Google AdSense to display advertisements and participates in the Amazon
          Services LLC Associates Program. Third-party vendors, including Google and Amazon, use
          cookies to serve ads or attribute affiliate referrals based on your prior visits to this or
          other websites. You may opt out of personalized advertising through Google Ads Settings or
          your browser cookie controls.
        </p>

        <h2 className="text-lg font-display font-bold text-[#0A0A0A]">
          4. Your Privacy Rights &amp; Contact
        </h2>
        <p>
          Depending on your jurisdiction (including US state privacy laws and GDPR), you may request
          access to or deletion of any chat or contact records associated with you by emailing{" "}
          <strong>{LEGAL_OWNER.name}</strong> at{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0028D8] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
