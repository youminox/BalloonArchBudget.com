"use client";

import { useMemo } from "react";
import { buildAmazonSearchUrl, detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";

export interface ReviewProductDTO {
  rank: number;
  brandModel: string;
  name: string;
  badge: string;
  bestFor: string;
  priceTier: string;
  keySpecs: string[];
  analysis: string;
  pros: string[];
  cons: string[];
  amazonQueryUS: string;
  amazonQueryES: string;
}

export default function TransactionalProductCards({
  products,
}: {
  products: ReviewProductDTO[];
}) {
  const region: AmazonStoreRegion = useMemo(() => detectUserAmazonRegion(), []);

  return (
    <div className="space-y-6 my-8">
      {products.map((item) => {
        const href = buildAmazonSearchUrl(item.amazonQueryUS, item.amazonQueryES, region);
        return (
          <article
            key={`${item.rank}-${item.brandModel}`}
            id={`model-${item.rank}`}
            className="rounded-3xl border border-[#e4e4df] bg-white p-6 sm:p-7 shadow-xs hover:border-[#0A0A0A]/40 transition-colors"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e4e4df] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0A0A0A] text-xs font-extrabold text-white">
                    #{item.rank}
                  </span>
                  <span className="rounded-full bg-[#0028D8]/10 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0028D8]">
                    {item.badge}
                  </span>
                  <span className="rounded-full bg-[#F8F8F6] border border-[#e4e4df] px-2.5 py-0.5 text-[11px] font-semibold text-[#575752]">
                    {item.priceTier}
                  </span>
                </div>
                <h3 className="mt-2.5 text-xl sm:text-2xl font-display font-extrabold text-[#0A0A0A]">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#FF1E8A]">
                  Best For: {item.bestFor}
                </p>
              </div>

              <a
                href={href}
                target="_blank"
                rel="nofollow sponsored"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#FF5A00] transition-colors shrink-0"
              >
                Check Price on Amazon →
              </a>
            </div>

            {/* Key Specs Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {item.keySpecs.map((spec) => (
                <span
                  key={spec}
                  className="rounded-xl border border-[#e4e4df] bg-[#F8F8F6] px-3 py-1.5 text-xs font-medium text-[#2a2a26]"
                >
                  {spec}
                </span>
              ))}
            </div>

            {/* Deep Individual Analysis */}
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#2a2a26]">
              {item.analysis}
            </p>

            {/* Pros & Cons Grid */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                  Verified Strengths
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[#1c2b22]">
                  {item.pros.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="font-bold text-emerald-600">+</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-rose-800">
                  Real Trade-Offs
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[#2b1c20]">
                  {item.cons.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <span className="font-bold text-rose-600">−</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-[#e4e4df]">
              <span className="text-xs text-[#6b6b66]">
                Model verified in Amazon catalog: <strong className="text-[#0A0A0A]">{item.brandModel}</strong>
              </span>
              <a
                href={href}
                target="_blank"
                rel="nofollow sponsored"
                className="text-xs font-bold text-[#0028D8] hover:underline"
              >
                View {item.brandModel} Availability ({region === "ES" ? "Amazon.es" : "Amazon.com"}) →
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
