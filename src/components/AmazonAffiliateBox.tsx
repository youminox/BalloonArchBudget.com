"use client";

import { useMemo } from "react";
import {
  buildAmazonSearchUrl,
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonAffiliateBox({
  heading,
  items,
  customSearchQueryUS,
  customSearchQueryES,
}: {
  heading: string;
  items: AmazonProductRecommendation[];
  customSearchQueryUS?: string;
  customSearchQueryES?: string;
}) {
  const region: AmazonStoreRegion = useMemo(() => detectUserAmazonRegion(), []);

  return (
    <section
      aria-label="Recommended Amazon Balloon Equipment"
      className="my-10 rounded-3xl border border-[#e4e4df] bg-white p-6 sm:p-7 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#e4e4df] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5A00]">
            Verified Amazon Picks ({region === "ES" ? "Amazon.es" : "Amazon.com"})
          </span>
          <h3 className="mt-1 text-xl font-display font-bold text-[#0A0A0A]">{heading}</h3>
        </div>
        <p className="text-[11px] text-[#6b6b66]">
          Affiliate disclosure: We earn from qualifying Amazon purchases.
        </p>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {items.slice(0, 3).map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-4 hover:border-[#0A0A0A] transition-colors"
          >
            <div>
              <span className="inline-block rounded-full bg-[#0A0A0A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                {item.badge}
              </span>
              <p className="mt-2.5 text-xs font-bold uppercase tracking-wide text-[#0028D8]">
                {item.brandModel}
              </p>
              <h4 className="mt-1 text-sm font-display font-bold text-[#0A0A0A] leading-snug">
                {item.title}
              </h4>
              <p className="mt-1.5 text-xs text-[#575752] leading-relaxed">{item.subtitle}</p>
              <ul className="mt-3 space-y-1.5 text-[11px] text-[#2a2a26]">
                {item.features.map((f) => (
                  <li key={f} className="flex items-start gap-1.5">
                    <span aria-hidden="true" className="text-[#FF1E8A] font-bold">
                      •
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={buildAmazonUrl(item, region)}
              target="_blank"
              rel="nofollow sponsored"
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0A0A0A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0028D8] transition-colors"
            >
              {item.ctaLabel}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        ))}
      </div>

      {customSearchQueryUS && (
        <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl bg-[#F8F8F6] px-4 py-3 border border-[#e4e4df]">
          <p className="text-xs text-[#575752]">
            Comparing live US prices and multipack bundles for{" "}
            <strong className="text-[#0A0A0A]">{customSearchQueryUS}</strong>?
          </p>
          <a
            href={buildAmazonSearchUrl(
              customSearchQueryUS,
              customSearchQueryES || customSearchQueryUS,
              region
            )}
            target="_blank"
            rel="nofollow sponsored"
            className="shrink-0 text-xs font-bold text-[#0028D8] hover:underline"
          >
            Compare All Models on Amazon →
          </a>
        </div>
      )}
    </section>
  );
}
