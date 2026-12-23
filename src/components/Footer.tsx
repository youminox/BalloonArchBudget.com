import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#e4e4df] bg-[#0A0A0A] text-white">
      <div className="wrap py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-tight"
          >
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-[#0028D8] via-[#FF1E8A] to-[#FF5A00]"
            />
            {SITE_DOMAIN}
          </Link>
          <p className="text-xs leading-relaxed text-white/65">
            Independent US guide for DIY party hosts and professional balloon event stylists. Accurate arch balloon counts, COGS pricing formulas, and hands-on Amazon hardware comparisons.
          </p>
          <p className="text-[11px] text-white/45">
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </p>
        </div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/55">
            Gear &amp; Hardware Hubs
          </p>
          <ul className="mt-3 space-y-2 text-xs text-white/80">
            {CLUSTERS.slice(2, 6).map((c) => (
              <li key={c.id}>
                <Link href={`/category/${c.id}/`} className="hover:text-[#FF1E8A] transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/55">
            Pricing, Math &amp; Rigging
          </p>
          <ul className="mt-3 space-y-2 text-xs text-white/80">
            <li>
              <Link href="/#calculator" className="hover:text-[#FF5A00] transition-colors">
                Interactive Balloon Arch Calculator
              </Link>
            </li>
            {[CLUSTERS[0], CLUSTERS[1], CLUSTERS[6], CLUSTERS[7]].map((c) => (
              <li key={c.id}>
                <Link href={`/category/${c.id}/`} className="hover:text-[#FF5A00] transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/55">
            Trust, Legal &amp; Ownership
          </p>
          <ul className="mt-3 space-y-2 text-xs text-white/80">
            <li>
              <Link href="/about/" className="hover:text-white transition-colors">
                About &amp; Editorial Methodology
              </Link>
            </li>
            <li>
              <Link href="/affiliate-disclosure/" className="hover:text-white transition-colors">
                Amazon Affiliate Disclosure
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy/" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service/" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/carlos-eden-lingan-borja/" className="hover:text-white transition-colors">
                Site Owner (Charlie Lingan)
              </Link>
            </li>
            <li>
              <Link href="/contact/" className="hover:text-white transition-colors">
                Legal Notice &amp; Contact
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-[11px] text-white/50">
            {LEGAL_OWNER.location} ·{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/55">
          <span>
            © 2026 {SITE_DOMAIN}. This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-white/35 underline-offset-2 hover:text-[#FF5A00] transition-colors"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . All rights reserved.
          </span>
          <span className="text-white/45">100% Independent US Balloon Styling &amp; Budgeting Resource</span>
        </div>
      </div>
    </footer>
  );
}
