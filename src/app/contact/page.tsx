import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Official legal ownership notice and contact details for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <div className="wrap py-12 max-w-4xl space-y-8">
      <Breadcrumbs items={[{ name: "Legal Notice & Contact" }]} />
      <header className="space-y-3">
        <div className="h-[4px] w-16 rounded-full ink-hairline" />
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0A0A0A]">
          Legal Notice &amp; Contact — {SITE_DOMAIN}
        </h1>
      </header>

      <div className="rounded-3xl border border-[#e4e4df] bg-white p-7 sm:p-9 space-y-6 text-sm leading-relaxed text-[#2a2a26]">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0028D8]">
              Site Owner &amp; Publisher
            </p>
            <p className="mt-2 font-display text-lg font-extrabold text-[#0A0A0A]">
              {LEGAL_OWNER.name}
            </p>
            <p className="mt-1 text-xs text-[#575752]">Domiciled in {LEGAL_OWNER.location}</p>
          </div>
          <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF1E8A]">
              Official Contact Email
            </p>
            <p className="mt-2 font-display text-lg font-extrabold text-[#0A0A0A]">
              <a href={`mailto:${LEGAL_OWNER.email}`} className="hover:text-[#0028D8] underline">
                {LEGAL_OWNER.email}
              </a>
            </p>
            <p className="mt-1 text-xs text-[#575752]">Domain: {SITE_DOMAIN}</p>
          </div>
        </div>

        <p>
          {SITE_DOMAIN} is owned and managed by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong>. For technical corrections to our Balloon Arch
          Calculator, product specification updates, copyright notices, privacy requests, or
          partnership inquiries, email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0028D8] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
