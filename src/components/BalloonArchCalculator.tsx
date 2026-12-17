"use client";

import { useMemo, useState } from "react";
import {
  buildAmazonSearchUrl,
  CATALOG,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

type DesignType =
  | "organic-half-arch"
  | "full-doorway-arch"
  | "circle-ring-7ft"
  | "chiara-trio"
  | "spiral-columns"
  | "ceiling-cloud"
  | "balloon-wall";

type SizeMix = "standard-2" | "pro-organic-4" | "couture-5";
type DensityLevel = "light" | "lush" | "couture";
type FinishType = "matte-standard" | "reflex-chrome" | "double-stuffed";
type PumpSpeed = "hand" | "dual-600w" | "lagenda-digital";

const DESIGN_META: Record<
  DesignType,
  {
    label: string;
    defaultFeet: number;
    minFeet: number;
    maxFeet: number;
    unitLabel: string;
    multiplier: number;
    frameHardwareCost: number;
    frameName: string;
    frameQueryUS: string;
    frameQueryES: string;
  }
> = {
  "organic-half-arch": {
    label: "Organic Half-Arch / Demi-Garland",
    defaultFeet: 12,
    minFeet: 6,
    maxFeet: 24,
    unitLabel: "Linear Feet",
    multiplier: 1.0,
    frameHardwareCost: 14,
    frameName: "3M Command Clips + 50-lb Monofilament",
    frameQueryUS: "3M Command outdoor clips 50lb fishing line balloon garland rigging",
    frameQueryES: "ganchos 3M Command hilo nylon guirnalda globos",
  },
  "full-doorway-arch": {
    label: "Full Doorway / Stage Entrance Arch",
    defaultFeet: 18,
    minFeet: 12,
    maxFeet: 30,
    unitLabel: "Arch Span (ft)",
    multiplier: 1.12,
    frameHardwareCost: 48,
    frameName: "Heavy-Duty Metal Arch Frame + Water Weights",
    frameQueryUS: "heavy duty metal balloon arch stand frame kit with water weight bags",
    frameQueryES: "soporte arco globos metalico resistente bolsas peso",
  },
  "circle-ring-7ft": {
    label: "7.2ft Round Circle / Moon Gate Ring",
    defaultFeet: 16,
    minFeet: 10,
    maxFeet: 24,
    unitLabel: "Wrapped Arc Length (ft)",
    multiplier: 1.08,
    frameHardwareCost: 59,
    frameName: "Fomcet 7.2ft Round Circle Metal Arch Stand",
    frameQueryUS: "Fomcet 7.2ft round metal circle balloon arch stand heavy duty",
    frameQueryES: "arco circular metalico 2.2m globos soporte boda",
  },
  "chiara-trio": {
    label: "Set of 3 Chiara Backdrop Panels + Garland",
    defaultFeet: 15,
    minFeet: 10,
    maxFeet: 26,
    unitLabel: "Garland Length Across Panels (ft)",
    multiplier: 1.15,
    frameHardwareCost: 115,
    frameName: "Fomcet / Toolterritary Set of 3 Chiara Stands + Spandex",
    frameQueryUS: "Fomcet set of 3 metal Chiara arch backdrop stand with spandex covers",
    frameQueryES: "soporte arco metalico Chiara juego de 3 fundas spandex",
  },
  "spiral-columns": {
    label: "Pair of 6ft–8ft Classic Spiral Columns",
    defaultFeet: 14,
    minFeet: 10,
    maxFeet: 20,
    unitLabel: "Combined Column Height (ft)",
    multiplier: 1.25,
    frameHardwareCost: 46,
    frameName: "2-Pack Steel-Base Telescoping Balloon Column Kit",
    frameQueryUS: "2 pack balloon column stand kit heavy steel base telescoping",
    frameQueryES: "kit 2 columnas globos base acero telescopico",
  },
  "ceiling-cloud": {
    label: "Floating Ceiling Cloud Installation",
    defaultFeet: 12,
    minFeet: 6,
    maxFeet: 24,
    unitLabel: "Cloud Span (ft)",
    multiplier: 1.35,
    frameHardwareCost: 28,
    frameName: "Neodymium Drop-Ceiling Magnets + Monofilament",
    frameQueryUS: "neodymium drop ceiling magnetic hooks balloon cloud rigging",
    frameQueryES: "imanes techo falso ganchos colgar globos",
  },
  "balloon-wall": {
    label: "Photo Booth Balloon Wall Grid",
    defaultFeet: 16,
    minFeet: 8,
    maxFeet: 30,
    unitLabel: "Wall Width + Height Factor (ft)",
    multiplier: 1.65,
    frameHardwareCost: 89,
    frameName: "EMART 8.5x10 ft Heavy-Duty Pipe & Drape Stand",
    frameQueryUS: "EMART 8.5x10 ft heavy duty pipe and drape backdrop stand flat base",
    frameQueryES: "EMART soporte fondo fotografico resistente base plana",
  },
};

const DENSITY_PER_FT: Record<DensityLevel, { label: string; bpf: number; note: string }> = {
  light: { label: "Light Accent (~10/ft)", bpf: 10, note: "Airy framing around signage or florals" },
  lush: { label: "Lush Organic (~15/ft)", bpf: 15, note: "US pro standard for weddings & showers" },
  couture: { label: "Couture Dense (~21/ft)", bpf: 21, note: "Full multi-depth editorial coverage" },
};

const SIZE_RATIOS: Record<
  SizeMix,
  { label: string; r5: number; r11: number; r17: number; r24: number; r36: number }
> = {
  "standard-2": {
    label: 'Classic 2-Size (5" + 11")',
    r5: 0.35,
    r11: 0.65,
    r17: 0,
    r24: 0,
    r36: 0,
  },
  "pro-organic-4": {
    label: 'Pro Organic 4-Size (5" + 11" + 17" + 24")',
    r5: 0.36,
    r11: 0.48,
    r17: 0.12,
    r24: 0.04,
    r36: 0,
  },
  "couture-5": {
    label: 'Editorial 5-Size (5" + 11" + 17" + 24" + 36")',
    r5: 0.34,
    r11: 0.44,
    r17: 0.13,
    r24: 0.06,
    r36: 0.03,
  },
};

const FINISH_COST_MULT: Record<FinishType, { label: string; latexMult: number; doubleStuffFactor: number }> = {
  "matte-standard": { label: "Pro Matte Latex (Tuftex / Sempertex)", latexMult: 1.0, doubleStuffFactor: 1.0 },
  "reflex-chrome": { label: "Reflex / Mirror Chrome Accent Mix", latexMult: 1.42, doubleStuffFactor: 1.0 },
  "double-stuffed": { label: "Custom Double-Stuffed Luxury Palette", latexMult: 1.95, doubleStuffFactor: 1.85 },
};

const PUMP_SPEED_BPH: Record<PumpSpeed, { label: string; balloonsPerHour: number }> = {
  hand: { label: "Manual Hand Pump (~55/hr)", balloonsPerHour: 55 },
  "dual-600w": { label: "600W Dual-Nozzle DIY Pump (~165/hr)", balloonsPerHour: 165 },
  "lagenda-digital": { label: "Lagenda B322 Digital Timer (~280/hr)", balloonsPerHour: 280 },
};

export default function BalloonArchCalculator() {
  const [design, setDesign] = useState<DesignType>("organic-half-arch");
  const [feet, setFeet] = useState<number>(12);
  const [sizeMix, setSizeMix] = useState<SizeMix>("pro-organic-4");
  const [density, setDensity] = useState<DensityLevel>("lush");
  const [colors, setColors] = useState<number>(4);
  const [finish, setFinish] = useState<FinishType>("matte-standard");
  const [mode, setMode] = useState<"diy" | "pro">("pro");
  const [includeHardwarePurchase, setIncludeHardwarePurchase] = useState<boolean>(false);
  const [pumpSpeed, setPumpSpeed] = useState<PumpSpeed>("dual-600w");
  const [hourlyRate, setHourlyRate] = useState<number>(55);
  const [deliveryStrikeFee, setDeliveryStrikeFee] = useState<number>(95);
  const [targetMarginPct, setTargetMarginPct] = useState<number>(70);

  const region: AmazonStoreRegion = useMemo(() => detectUserAmazonRegion(), []);

  const handleDesignChange = (next: DesignType) => {
    setDesign(next);
    setFeet(DESIGN_META[next].defaultFeet);
  };

  const result = useMemo(() => {
    const dMeta = DESIGN_META[design];
    const dens = DENSITY_PER_FT[density];
    const ratio = SIZE_RATIOS[sizeMix];
    const fin = FINISH_COST_MULT[finish];

    // Base visible balloons + 8% professional pop/safety buffer
    const visibleBalloons = Math.round(feet * dens.bpf * dMeta.multiplier);
    const totalWithBuffer = Math.ceil(visibleBalloons * 1.08);

    const count5 = Math.round(totalWithBuffer * ratio.r5);
    const count11 = Math.round(totalWithBuffer * ratio.r11);
    const count17 = Math.round(totalWithBuffer * ratio.r17);
    const count24 = Math.round(totalWithBuffer * ratio.r24);
    const count36 = Math.max(0, totalWithBuffer - (count5 + count11 + count17 + count24));

    // Actual physical latex shells required (accounts for double-stuffing)
    const physicalShells = Math.ceil(totalWithBuffer * fin.doubleStuffFactor);

    // Wholesale US pro latex unit costs (Tuftex / Sempertex average landed prices)
    const unit5 = 0.09 * fin.latexMult;
    const unit11 = 0.18 * fin.latexMult;
    const unit17 = 0.62 * fin.latexMult;
    const unit24 = 1.95 * fin.latexMult;
    const unit36 = 4.5 * fin.latexMult;

    const latexCost =
      count5 * unit5 +
      count11 * unit11 +
      count17 * unit17 +
      count24 * unit24 +
      count36 * unit36;

    // Color complexity pack padding (more colors means opening more retail/wholesale bags)
    const bags5 = count5 > 0 ? Math.max(colors, Math.ceil((count5 * fin.doubleStuffFactor) / 50)) : 0;
    const bags11 = count11 > 0 ? Math.max(colors, Math.ceil((count11 * fin.doubleStuffFactor) / 50)) : 0;
    const bags17 = count17 > 0 ? Math.ceil((count17 * fin.doubleStuffFactor) / 25) : 0;
    const bags24 = count24 > 0 ? Math.ceil((count24 * fin.doubleStuffFactor) / 10) : 0;
    const bags36 = count36 > 0 ? Math.ceil((count36 * fin.doubleStuffFactor) / 5) : 0;

    // Rigging consumables (UGlu dashes, 260Qs, 50-lb monofilament, shine spray)
    const consumablesCost = Math.round((12 + feet * 0.85) * 100) / 100;
    const hardwareCost = includeHardwarePurchase ? dMeta.frameHardwareCost : Math.round(dMeta.frameHardwareCost * 0.18);

    const diyTotalBudget = Math.round(latexCost + consumablesCost + (includeHardwarePurchase ? dMeta.frameHardwareCost : 0));

    // Labor hours: inflation + cluster tying + framing/rigging + transport load
    const bph = PUMP_SPEED_BPH[pumpSpeed].balloonsPerHour;
    const doubleStuffPenalty = finish === "double-stuffed" ? 1.45 : 1.0;
    const inflationHours = (totalWithBuffer / bph) * doubleStuffPenalty;
    const riggingHours = 0.65 + feet * 0.065;
    const totalHours = Math.round((inflationHours + riggingHours) * 10) / 10;

    const directLaborCost = Math.round(totalHours * hourlyRate);
    const totalProCOGS = Math.round(latexCost + consumablesCost + hardwareCost + directLaborCost);

    // Suggested US professional retail client price based on target gross margin on materials+labor + delivery/strike
    const marginDecimal = Math.min(0.85, Math.max(0.45, targetMarginPct / 100));
    const baseServicePrice = Math.round(
      (latexCost + consumablesCost + hardwareCost) / (1 - marginDecimal) + directLaborCost * 1.35
    );
    const suggestedClientQuote = Math.max(
      Math.round(feet * 22 + deliveryStrikeFee),
      Math.round((baseServicePrice + deliveryStrikeFee) / 5) * 5
    );
    const pricePerFoot = Math.round(suggestedClientQuote / Math.max(1, feet));
    const estimatedNetProfit = suggestedClientQuote - (Math.round(latexCost + consumablesCost + hardwareCost) + Math.round(deliveryStrikeFee * 0.25));

    return {
      visibleBalloons,
      totalWithBuffer,
      physicalShells,
      count5,
      count11,
      count17,
      count24,
      count36,
      bags5,
      bags11,
      bags17,
      bags24,
      bags36,
      latexCost: Math.round(latexCost),
      consumablesCost: Math.round(consumablesCost),
      hardwareCost,
      diyTotalBudget,
      totalHours,
      directLaborCost,
      totalProCOGS,
      suggestedClientQuote,
      pricePerFoot,
      estimatedNetProfit,
      dMeta,
    };
  }, [
    design,
    feet,
    sizeMix,
    density,
    colors,
    finish,
    includeHardwarePurchase,
    pumpSpeed,
    hourlyRate,
    deliveryStrikeFee,
    targetMarginPct,
  ]);

  const frameAmazonUrl = buildAmazonSearchUrl(
    result.dMeta.frameQueryUS,
    result.dMeta.frameQueryES,
    region
  );
  const pumpRec = pumpSpeed === "lagenda-digital" ? CATALOG.LAGENDA_B322 : CATALOG.IDAODAN_600W;
  const pumpAmazonUrl = buildAmazonSearchUrl(pumpRec.queryUS, pumpRec.queryES, region);
  const balloonRec = finish === "matte-standard" ? CATALOG.TUFTEX_LATEX : CATALOG.SEMPERTEX_LATEX;
  const balloonAmazonUrl = buildAmazonSearchUrl(balloonRec.queryUS, balloonRec.queryES, region);

  return (
    <section id="calculator" className="wrap py-16 sm:py-20 scroll-mt-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0028D8]">
            Interactive US Balloon Arch &amp; Quote Calculator
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-display font-extrabold text-[#0A0A0A]">
            Estimate Exact Balloon Counts, Budget &amp; Pro Client Pricing
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#575752]">
            Dial in your arch design, length, size mix, color palette, and density. Switch between DIY Party Budget and Professional Decorator Quote to calculate wholesale COGS, labor hours, and per-foot client rates.
          </p>
        </div>

        {/* Mode Toggle */}
        <div
          role="tablist"
          aria-label="Calculator Mode"
          className="inline-flex rounded-full border border-[#d6d6d0] bg-white p-1 self-start lg:self-auto shadow-xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "diy"}
            onClick={() => setMode("diy")}
            className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              mode === "diy" ? "bg-[#0A0A0A] text-white" : "text-[#575752] hover:text-[#0A0A0A]"
            }`}
          >
            DIY Party Budget
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "pro"}
            onClick={() => setMode("pro")}
            className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              mode === "pro" ? "bg-[#0A0A0A] text-white" : "text-[#575752] hover:text-[#0A0A0A]"
            }`}
          >
            Pro Decorator Quote
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] items-start">
        {/* LEFT: Configuration Controls */}
        <div className="rounded-3xl border border-[#e4e4df] bg-white p-6 sm:p-8 shadow-sm space-y-6">
          {/* 1. Design Selector */}
          <div>
            <label
              htmlFor="calc-design"
              className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
            >
              1. Arch / Installation Structure
            </label>
            <select
              id="calc-design"
              value={design}
              onChange={(e) => handleDesignChange(e.target.value as DesignType)}
              className="mt-2 w-full rounded-2xl border border-[#d6d6d0] bg-[#F8F8F6] px-4 py-3 text-sm font-semibold text-[#0A0A0A] focus:border-[#0028D8] focus:outline-none"
            >
              {Object.entries(DESIGN_META).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.label}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Length Slider + Color Count */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="calc-feet"
                  className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                >
                  2. {result.dMeta.unitLabel}
                </label>
                <span className="rounded-full bg-[#0A0A0A] px-3 py-0.5 text-xs font-bold text-white">
                  {feet} ft
                </span>
              </div>
              <input
                id="calc-feet"
                type="range"
                min={result.dMeta.minFeet}
                max={result.dMeta.maxFeet}
                step={1}
                value={feet}
                onChange={(e) => setFeet(Number(e.target.value))}
                className="mt-3 w-full accent-[#0028D8] cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-[11px] text-[#6b6b66]">
                <span>{result.dMeta.minFeet} ft</span>
                <span>{Math.round((result.dMeta.minFeet + result.dMeta.maxFeet) / 2)} ft</span>
                <span>{result.dMeta.maxFeet} ft</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  3. Palette Colors
                </span>
                <span className="text-xs font-semibold text-[#FF1E8A]">{colors} Colors</span>
              </div>
              <div className="mt-2.5 grid grid-cols-5 gap-2">
                {[2, 3, 4, 5, 6].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColors(c)}
                    className={`rounded-xl border py-2 text-xs font-bold transition-colors cursor-pointer ${
                      colors === c
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                        : "border-[#e4e4df] bg-[#F8F8F6] text-[#0A0A0A] hover:border-[#0A0A0A]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Balloon Size Mix */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
              4. Balloon Size Ratio Mix
            </span>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
              {(Object.entries(SIZE_RATIOS) as [SizeMix, (typeof SIZE_RATIOS)[SizeMix]][]).map(
                ([key, cfg]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSizeMix(key)}
                    className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                      sizeMix === key
                        ? "border-[#0028D8] bg-[#0028D8]/5 shadow-xs"
                        : "border-[#e4e4df] bg-[#F8F8F6] hover:border-[#a8a8a0]"
                    }`}
                  >
                    <p className="text-xs font-bold text-[#0A0A0A]">{cfg.label}</p>
                    <p className="mt-1 text-[11px] text-[#575752]">
                      {Math.round(cfg.r5 * 100)}% 5&quot; · {Math.round(cfg.r11 * 100)}% 11&quot;
                      {cfg.r17 > 0 ? ` · ${Math.round(cfg.r17 * 100)}% 17"` : ""}
                    </p>
                  </button>
                )
              )}
            </div>
          </div>

          {/* 5. Fullness Density + Latex Finish */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                5. Decoration Density
              </span>
              <div className="mt-2 space-y-2">
                {(Object.entries(DENSITY_PER_FT) as [DensityLevel, (typeof DENSITY_PER_FT)[DensityLevel]][]).map(
                  ([key, d]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setDensity(key)}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        density === key
                          ? "border-[#FF1E8A] bg-[#FF1E8A]/5"
                          : "border-[#e4e4df] bg-[#F8F8F6] hover:border-[#a8a8a0]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#0A0A0A]">{d.label}</span>
                        {density === key && (
                          <span className="h-2 w-2 rounded-full bg-[#FF1E8A]" />
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#575752]">{d.note}</p>
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="calc-finish"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                >
                  6. Latex Grade &amp; Finish
                </label>
                <select
                  id="calc-finish"
                  value={finish}
                  onChange={(e) => setFinish(e.target.value as FinishType)}
                  className="mt-2 w-full rounded-xl border border-[#d6d6d0] bg-[#F8F8F6] px-3.5 py-2.5 text-xs font-semibold text-[#0A0A0A]"
                >
                  {Object.entries(FINISH_COST_MULT).map(([key, f]) => (
                    <option key={key} value={key}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="calc-pump"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
                >
                  7. Inflator Speed (Time Estimate)
                </label>
                <select
                  id="calc-pump"
                  value={pumpSpeed}
                  onChange={(e) => setPumpSpeed(e.target.value as PumpSpeed)}
                  className="mt-2 w-full rounded-xl border border-[#d6d6d0] bg-[#F8F8F6] px-3.5 py-2.5 text-xs font-semibold text-[#0A0A0A]"
                >
                  {Object.entries(PUMP_SPEED_BPH).map(([key, p]) => (
                    <option key={key} value={key}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-center gap-2.5 pt-1 text-xs font-medium text-[#2a2a26] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeHardwarePurchase}
                  onChange={(e) => setIncludeHardwarePurchase(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#0A0A0A]"
                />
                Include full arch frame / rigging hardware purchase (${result.dMeta.frameHardwareCost})
              </label>
            </div>
          </div>

          {/* Pro Pricing Levers */}
          {mode === "pro" && (
            <div className="rounded-2xl border border-[#e4e4df] bg-[#F8F8F6] p-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="calc-rate" className="block text-[11px] font-bold uppercase text-[#575752]">
                  Labor Rate ($/hr)
                </label>
                <input
                  id="calc-rate"
                  type="number"
                  min={20}
                  max={180}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Math.max(15, Number(e.target.value) || 0))}
                  className="mt-1.5 w-full rounded-xl border border-[#d6d6d0] bg-white px-3 py-2 text-sm font-bold text-[#0A0A0A]"
                />
              </div>
              <div>
                <label htmlFor="calc-delivery" className="block text-[11px] font-bold uppercase text-[#575752]">
                  Delivery + Strike ($)
                </label>
                <input
                  id="calc-delivery"
                  type="number"
                  min={0}
                  max={600}
                  value={deliveryStrikeFee}
                  onChange={(e) => setDeliveryStrikeFee(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1.5 w-full rounded-xl border border-[#d6d6d0] bg-white px-3 py-2 text-sm font-bold text-[#0A0A0A]"
                />
              </div>
              <div>
                <label htmlFor="calc-margin" className="block text-[11px] font-bold uppercase text-[#575752]">
                  Target Margin ({targetMarginPct}%)
                </label>
                <input
                  id="calc-margin"
                  type="range"
                  min={50}
                  max={82}
                  value={targetMarginPct}
                  onChange={(e) => setTargetMarginPct(Number(e.target.value))}
                  className="mt-3 w-full accent-[#FF5A00] cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: Live Results Dashboard */}
        <div className="rounded-3xl bg-[#0A0A0A] text-white p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5A00]">
                {mode === "pro" ? "Suggested US Client Quote" : "Estimated DIY Material Budget"}
              </p>
              <p className="mt-1 text-4xl sm:text-5xl font-display font-extrabold tracking-tight">
                ${mode === "pro" ? result.suggestedClientQuote.toLocaleString() : result.diyTotalBudget.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-white/70">
                {mode === "pro"
                  ? `≈ $${result.pricePerFoot}/ft client rate · Est. Net Profit ~$${result.estimatedNetProfit.toLocaleString()}`
                  : `Latex ($${result.latexCost}) + Rigging ($${result.consumablesCost})${includeHardwarePurchase ? ` + Frame ($${result.dMeta.frameHardwareCost})` : ""}`}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 px-4 py-3 text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/70">Total Balloons</p>
              <p className="text-2xl font-display font-extrabold text-white">
                {result.totalWithBuffer}
              </p>
              <p className="text-[10px] text-[#00E676]">Incl. 8% pop buffer</p>
            </div>
          </div>

          {/* Size-by-Size Breakdown */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/65 mb-3">
              Exact Count &amp; Bags to Order ({colors} Colors)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { size: '5" Minis', count: result.count5, bags: result.bags5, unit: "50-ct" },
                { size: '11" Core', count: result.count11, bags: result.bags11, unit: "50-ct" },
                { size: '17" Mid', count: result.count17, bags: result.bags17, unit: "25-ct" },
                { size: '24" Jumbo', count: result.count24, bags: result.bags24, unit: "10-ct" },
                { size: '36" Statement', count: result.count36, bags: result.bags36, unit: "5-ct" },
              ]
                .filter((row) => row.count > 0)
                .map((row) => (
                  <div
                    key={row.size}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5"
                  >
                    <p className="text-[11px] font-semibold text-white/70">{row.size}</p>
                    <p className="mt-0.5 text-lg font-display font-bold text-white">
                      {row.count} pcs
                    </p>
                    <p className="text-[10px] text-white/55">
                      Order {row.bags}× {row.unit} bags
                    </p>
                  </div>
                ))}
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5">
                <p className="text-[11px] font-semibold text-white/70">Build + Rigging</p>
                <p className="mt-0.5 text-lg font-display font-bold text-[#FACC15]">
                  {result.totalHours} hrs
                </p>
                <p className="text-[10px] text-white/55">
                  {finish === "double-stuffed" ? `${result.physicalShells} latex shells` : "Single-layer fill"}
                </p>
              </div>
            </div>
          </div>

          {/* Cost Accounting Line Items */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-white/70">Wholesale Pro Latex Balloons</span>
              <span className="font-bold">${result.latexCost}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/70">Rigging (UGlu, 260Qs, 50-lb Line, Shine)</span>
              <span className="font-bold">${result.consumablesCost}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/70">
                {includeHardwarePurchase ? "Frame Hardware (Full Purchase)" : "Frame Amortization Reserve (18%)"}
              </span>
              <span className="font-bold">${result.hardwareCost}</span>
            </div>
            {mode === "pro" && (
              <>
                <div className="flex justify-between">
                  <span className="text-white/70">Direct Labor ({result.totalHours} hrs × ${hourlyRate}/hr)</span>
                  <span className="font-bold">${result.directLaborCost}</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2 text-white">
                  <span className="font-semibold">Total True Job COGS</span>
                  <span className="font-bold">${result.totalProCOGS}</span>
                </div>
              </>
            )}
          </div>

          {/* Contextual Matched Amazon Gear Links */}
          <div className="space-y-2.5 pt-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/65">
              Matched Amazon Gear For This Setup
            </p>
            <div className="grid gap-2">
              <a
                href={frameAmazonUrl}
                target="_blank"
                rel="nofollow sponsored"
                className="flex items-center justify-between rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#0A0A0A] hover:bg-[#FF1E8A] hover:text-white transition-colors"
              >
                <span className="truncate pr-2">Frame: {result.dMeta.frameName}</span>
                <span className="shrink-0">Amazon →</span>
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={pumpAmazonUrl}
                  target="_blank"
                  rel="nofollow sponsored"
                  className="flex items-center justify-between rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-[11px] font-semibold text-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
                >
                  <span className="truncate">{pumpRec.brandModel}</span>
                  <span>↗</span>
                </a>
                <a
                  href={balloonAmazonUrl}
                  target="_blank"
                  rel="nofollow sponsored"
                  className="flex items-center justify-between rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-[11px] font-semibold text-white hover:bg-white hover:text-[#0A0A0A] transition-colors"
                >
                  <span className="truncate">{balloonRec.brandModel}</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
            <p className="text-[10px] text-white/45">
              As an Amazon Associate, BalloonArchBudget.com earns from qualifying purchases.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
