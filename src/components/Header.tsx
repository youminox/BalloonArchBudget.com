"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { OPEN_CHAT_EVENT } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const openChat = () => {
    setMenuOpen(false);
    window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e4e4df]/90 bg-[#F8F8F6]/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-extrabold tracking-tight text-[#0A0A0A]"
        >
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-[#0028D8] via-[#FF1E8A] to-[#FF5A00]"
          />
          <span>{SITE_DOMAIN}</span>
        </Link>

        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-6 text-xs font-semibold text-[#2a2a26]">
          <Link href="/#calculator" className="hover:text-[#0028D8] transition-colors">
            Arch Calculator
          </Link>
          <Link href="/category/electric-balloon-pumps/" className="hover:text-[#FF1E8A] transition-colors">
            Electric Pumps
          </Link>
          <Link href="/category/professional-balloons-and-kits/" className="hover:text-[#FF5A00] transition-colors">
            Balloons &amp; Kits
          </Link>
          <Link href="/category/arch-frames-and-backdrop-stands/" className="hover:text-[#0028D8] transition-colors">
            Arch Frames
          </Link>
          <Link href="/category/balloon-arch-cost-and-pricing/" className="hover:text-[#FF1E8A] transition-colors">
            Pricing Math
          </Link>
          <Link href="/about/" className="hover:text-[#0A0A0A] transition-colors">
            Methodology
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openChat}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#0028D8] transition-colors cursor-pointer"
          >
            Ask Stylist AI
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center rounded-xl border border-[#d6d6d0] bg-white px-3 py-2 text-xs font-bold text-[#0A0A0A]"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-[#e4e4df] bg-white px-4 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl border border-[#e4e4df] bg-[#F8F8F6] px-3 py-2.5 text-xs font-semibold text-[#0A0A0A]"
              >
                {c.shortName}
              </Link>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-[#e4e4df]">
            <Link
              href="/#calculator"
              onClick={() => setMenuOpen(false)}
              className="text-xs font-bold text-[#0028D8]"
            >
              Open Arch Calculator →
            </Link>
            <button
              type="button"
              onClick={openChat}
              className="rounded-full bg-[#0A0A0A] px-4 py-2 text-xs font-bold text-white"
            >
              Ask Stylist AI
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
