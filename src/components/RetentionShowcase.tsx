"use client";

import { useState } from "react";
import Link from "next/link";

const SIZE_METRICS = [
  {
    inch: '5"',
    share: "36%",
    role: "Gap-Filling Mini Clusters",
    note: "Hides 50-lb line, frame joints, and adds organic texture without inflating budget.",
    color: "#0028D8",
  },
  {
    inch: '11"',
    share: "48%",
    role: "Structural Core Quads",
    note: "Under-inflated to 8.5\"–10\" for round spheres and maximum heat tolerance.",
    color: "#FF1E8A",
  },
  {
    inch: '17"',
    share: "12%",
    role: "Mid-Scale Organic Volume",
    note: "Bridges 11\" quads and focal jumbos so silhouettes read cleanly in event photos.",
    color: "#FF5A00",
  },
  {
    inch: '24"',
    share: "4%",
    role: "Focal Statement Anchors",
    note: "3–5 strategically spaced jumbos double perceived value on high-ticket installs.",
    color: "#0A0A0A",
  },
];

export default function RetentionShowcase() {
  const [env, setEnv] = useState<"indoor" | "outdoor">("outdoor");

  return (
    <section className="wrap py-16 space-y-10" data-reveal>
      {/* Part 1: Pro Organic Size Ratio Counters (prunex1.com NutritionCounters adaptation) */}
      <div className="rounded-3xl border border-[#e4e4df] bg-white p-6 sm:p-10 shadow-xs">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF1E8A]">
            Organic Garland Geometry
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold text-[#0A0A0A]">
            The 36 / 48 / 12 / 4 Professional Size Ratio Formula
          </h2>
          <p className="mt-2 text-sm text-[#575752]">
            Amateur arches look uniform and rigid because they rely on 100% 11-inch balloons. US boutique stylists balance four diameters so every foot carries depth, clean shadows, and hidden rigging mechanics.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SIZE_METRICS.map((m) => (
            <div
              key={m.inch}
              className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between">
                  <span
                    className="font-display text-4xl font-extrabold"
                    style={{ color: m.color }}
                  >
                    {m.share}
                  </span>
                  <span className="rounded-full bg-white border border-[#e4e4df] px-3 py-0.5 text-xs font-bold text-[#0A0A0A]">
                    {m.inch} Latex
                  </span>
                </div>
                <p className="mt-3 text-sm font-display font-bold text-[#0A0A0A]">{m.role}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#575752]">{m.note}</p>
              </div>
              <div className="mt-4 h-1.5 w-full rounded-full bg-[#e4e4df] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: m.share, backgroundColor: m.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Part 2: Interactive Indoor vs. Outdoor 90°F+ Heat Setup Switcher (prunex1.com DayNightSlider adaptation) */}
      <div className="rounded-3xl border border-[#e4e4df] bg-[#0A0A0A] text-white p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A00]">
              Field Physics &amp; Failure Prevention
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-display font-extrabold">
              Indoor Ballroom vs. 90°F Outdoor Direct-Sun Rigging
            </h2>
          </div>

          <div className="inline-flex rounded-full bg-white/10 p-1 self-start">
            <button
              type="button"
              onClick={() => setEnv("indoor")}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                env === "indoor" ? "bg-white text-[#0A0A0A]" : "text-white/75 hover:text-white"
              }`}
            >
              Indoor Venue (70°F)
            </button>
            <button
              type="button"
              onClick={() => setEnv("outdoor")}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                env === "outdoor" ? "bg-[#FF5A00] text-white" : "text-white/75 hover:text-white"
              }`}
            >
              Outdoor Sun (90°F+)
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {env === "indoor" ? (
            <>
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <p className="text-[11px] font-bold uppercase text-[#00E676]">Inflation Target</p>
                <p className="mt-2 font-display text-lg font-bold">90%–95% Rated Diameter</p>
                <p className="mt-1.5 text-xs text-white/70">
                  11&quot; Tuftex or Sempertex inflated to 9.5&quot;–10&quot; lasts 7 to 14 days in climate-controlled venues.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <p className="text-[11px] font-bold uppercase text-[#00E676]">Mini Cluster Lock</p>
                <p className="mt-2 font-display text-lg font-bold">UGlu Dashes + 260Q Ties</p>
                <p className="mt-1.5 text-xs text-white/70">
                  High-tack UGlu dashes stay locked cleanly indoors without softening or dropping 5&quot; accents.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <p className="text-[11px] font-bold uppercase text-[#00E676]">Wall Rigging</p>
                <p className="mt-2 font-display text-lg font-bold">3M Command / Ceiling Magnets</p>
                <p className="mt-1.5 text-xs text-white/70">
                  Zero-damage drywall hooks and neodymium drop-ceiling magnets keep venue security deposits intact.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <p className="text-[11px] font-bold uppercase text-[#00E676]">Base Ballast</p>
                <p className="mt-2 font-display text-lg font-bold">15–20 lb Flat Steel Plates</p>
                <p className="mt-1.5 text-xs text-white/70">
                  Low-profile flat steel bases prevent guest tripping on hardwood or carpeted event floors.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <p className="text-[11px] font-bold uppercase text-[#FF5A00]">Inflation Target</p>
                <p className="mt-2 font-display text-lg font-bold">Under-Inflate 20% (8.5&quot;)</p>
                <p className="mt-1.5 text-xs text-white/70">
                  Air expands rapidly in direct sunlight; soft-wall under-inflation prevents thermal bursts before guests arrive.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <p className="text-[11px] font-bold uppercase text-[#FF5A00]">Mini Cluster Lock</p>
                <p className="mt-2 font-display text-lg font-bold">100% Mechanical 260Q Ties</p>
                <p className="mt-1.5 text-xs text-white/70">
                  Skip standard glue dots above 85°F—tie 5&quot; duplets onto 260Q bands wrapped around the structural core.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <p className="text-[11px] font-bold uppercase text-[#FF5A00]">Color &amp; Oxidation</p>
                <p className="mt-2 font-display text-lg font-bold">Light Shades + Hi-Shine Mist</p>
                <p className="mt-1.5 text-xs text-white/70">
                  Dark black/navy latex absorbs heat 2× faster; light matte palettes + silicone shine delay chalky oxidation.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <p className="text-[11px] font-bold uppercase text-[#FF5A00]">Wind Ballast</p>
                <p className="mt-2 font-display text-lg font-bold">40–60 lb Sandbags / Stakes</p>
                <p className="mt-1.5 text-xs text-white/70">
                  Chiara spandex panels act like wind sails—double-weight every foot with heavy sandbags or lawn stakes.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-xs">
          <span className="text-white/65">
            Want full outdoor weather formulas, wind ballast specs, and adhesive tests?
          </span>
          <Link
            href="/category/rigging-adhesives-and-outdoor-care/"
            className="font-bold text-[#FF5A00] hover:underline"
          >
            Explore Rigging &amp; Outdoor Care Hub →
          </Link>
        </div>
      </div>
    </section>
  );
}
