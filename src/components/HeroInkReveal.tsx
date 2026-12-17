"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface Plume {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  hueStop: number; // 0 = cobalt, 0.5 = magenta, 1 = tangerine
  isDroplet: boolean;
}

const ACCENT_DOTS = ["#00E676", "#FACC15", "#0EA5E9"];

export default function HeroInkReveal({
  activeCount,
  imageReviewCount,
}: {
  activeCount: number;
  imageReviewCount: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const plumesRef = useRef<Plume[]>([]);
  const pointerRef = useRef({ x: 0, y: 0, active: false, lastX: 0, lastY: 0, dotIdx: 0 });
  const [cursorDot, setCursorDot] = useState<{ x: number; y: number; color: string; show: boolean }>({
    x: 0,
    y: 0,
    color: ACCENT_DOTS[0],
    show: false,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    // Offscreen mask canvas so we can paint an organic multi-color smoke core + soft outer halo
    // and dynamically invert the oversized wordmark inside the smoke boundary at 60fps.
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    const inkCanvas = document.createElement("canvas");
    const inkCtx = inkCanvas.getContext("2d");

    const seedAmbientWave = () => {
      if (!width || !height) return;
      const cy = height * 0.52;
      const steps = 11;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = width * (0.14 + t * 0.68);
        const y = cy + Math.sin(t * Math.PI * 1.35 - 0.5) * (height * 0.14) - (t - 0.45) * (height * 0.16);
        plumesRef.current.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          radius: Math.max(58, Math.min(width * 0.085, 118)) * (0.85 + Math.random() * 0.35),
          life: 0,
          maxLife: prefersReduced ? 999999 : 260 + i * 16,
          hueStop: t,
          isDroplet: false,
        });
      }
      // Signature floating detached ink droplets around the ribbon (Craftline visual motif)
      const droplets: [number, number, number, number][] = [
        [0.14, 0.72, 16, 0.05],
        [0.21, 0.77, 11, 0.12],
        [0.37, 0.68, 17, 0.48],
        [0.52, 0.73, 12, 0.65],
        [0.68, 0.76, 15, 0.92],
        [0.63, 0.85, 9, 0.96],
      ];
      for (const [rx, ry, rad, stop] of droplets) {
        plumesRef.current.push({
          x: width * rx,
          y: height * ry,
          vx: 0,
          vy: 0,
          radius: rad,
          life: 0,
          maxLife: 999999,
          hueStop: stop,
          isDroplet: true,
        });
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(460, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      maskCanvas.width = width;
      maskCanvas.height = height;
      inkCanvas.width = width;
      inkCanvas.height = height;

      if (plumesRef.current.length === 0) {
        seedAmbientWave();
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const spawnAt = (x: number, y: number, speed: number) => {
      const stop = Math.max(0, Math.min(1, x / Math.max(width, 1)));
      const baseR = Math.max(46, Math.min(width * 0.078, 108));
      plumesRef.current.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65 - 0.15,
        radius: baseR * (0.75 + Math.min(speed / 45, 0.45)),
        life: 0,
        maxLife: 115 + Math.random() * 45,
        hueStop: stop,
        isDroplet: false,
      });

      if (Math.random() < 0.24) {
        const angle = Math.random() * Math.PI * 2;
        const dist = baseR * (0.95 + Math.random() * 0.65);
        plumesRef.current.push({
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist,
          vx: Math.cos(angle) * 0.55,
          vy: Math.sin(angle) * 0.55,
          radius: 7 + Math.random() * 11,
          life: 0,
          maxLife: 95 + Math.random() * 35,
          hueStop: stop,
          isDroplet: true,
        });
      }

      if (plumesRef.current.length > 72) {
        plumesRef.current.splice(0, plumesRef.current.length - 72);
      }
    };

    const drawWordmark = (
      targetCtx: CanvasRenderingContext2D,
      fillStyle: string
    ) => {
      const line1 = "BALLOON ARCH";
      const line2 = "BUDGET";
      const fontSize = Math.max(44, Math.min(width * 0.112, 148));
      targetCtx.save();
      targetCtx.fillStyle = fillStyle;
      targetCtx.textAlign = "center";
      targetCtx.textBaseline = "middle";
      targetCtx.font = `900 ${fontSize}px var(--font-display), "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;

      const centerY = height * 0.52;
      const lineGap = fontSize * 0.92;
      targetCtx.fillText(line1, width / 2, centerY - lineGap * 0.48);
      targetCtx.fillText(line2, width / 2, centerY + lineGap * 0.52);
      targetCtx.restore();
    };

    const render = () => {
      if (!maskCtx || !inkCtx) return;

      // Update plumes
      if (!prefersReduced) {
        const next: Plume[] = [];
        for (const p of plumesRef.current) {
          p.life += 1;
          if (!p.isDroplet) {
            p.x += p.vx;
            p.y += p.vy;
          }
          if (p.life < p.maxLife) {
            next.push(p);
          }
        }
        plumesRef.current = next;
        // Keep subtle living ink ribbon if user hasn't hovered recently
        if (plumesRef.current.filter((p) => !p.isDroplet).length < 6) {
          seedAmbientWave();
        }
      }

      // 1. Clear main canvas with matte studio off-white (#F8F8F6)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#F8F8F6";
      ctx.fillRect(0, 0, width, height);

      // 2. Draw soft outer translucent grey halo (#EAECEF) behind active ink mask
      ctx.save();
      for (const p of plumesRef.current) {
        const progress = p.life / p.maxLife;
        const alpha = p.maxLife > 10000 ? 0.85 : Math.sin(Math.min(1, progress) * Math.PI);
        if (alpha <= 0.02) continue;
        const r = p.radius * (p.isDroplet ? 1.2 : 1.18);
        ctx.fillStyle = `rgba(232, 235, 239, ${(alpha * 0.9).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 3. Draw base deep jet-black wordmark directly onto studio canvas
      drawWordmark(ctx, "#0A0A0A");

      // 4. Build sharp organic ink-smoke alpha mask on maskCanvas
      maskCtx.clearRect(0, 0, width, height);
      for (const p of plumesRef.current) {
        const progress = p.life / p.maxLife;
        const alpha = p.maxLife > 10000 ? 1 : Math.min(1, Math.sin(progress * Math.PI) * 1.45);
        if (alpha <= 0.03) continue;
        const rad = p.radius * (p.isDroplet ? 1 : 0.72 + Math.sin(progress * Math.PI) * 0.38);
        const grad = maskCtx.createRadialGradient(p.x, p.y, rad * 0.35, p.x, p.y, rad);
        grad.addColorStop(0, `rgba(0,0,0,${alpha.toFixed(3)})`);
        grad.addColorStop(0.76, `rgba(0,0,0,${(alpha * 0.92).toFixed(3)})`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        maskCtx.fillStyle = grad;
        maskCtx.beginPath();
        maskCtx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        maskCtx.fill();
      }

      // 5. Paint fluid cobalt -> electric magenta -> tangerine smoke + crisp inverted WHITE wordmark inside inkCanvas
      inkCtx.globalCompositeOperation = "source-over";
      inkCtx.clearRect(0, 0, width, height);

      const smokeGrad = inkCtx.createLinearGradient(width * 0.08, height * 0.65, width * 0.88, height * 0.25);
      smokeGrad.addColorStop(0, "#0028D8");
      smokeGrad.addColorStop(0.24, "#1B5BFF");
      smokeGrad.addColorStop(0.52, "#E6007A");
      smokeGrad.addColorStop(0.74, "#FF1E8A");
      smokeGrad.addColorStop(0.92, "#FF5A00");
      smokeGrad.addColorStop(1, "#C84B00");
      inkCtx.fillStyle = smokeGrad;
      inkCtx.fillRect(0, 0, width, height);

      // Add organic dark pigment depth pockets inside the ink cloud
      for (let i = 0; i < plumesRef.current.length; i += 3) {
        const p = plumesRef.current[i];
        const pocket = inkCtx.createRadialGradient(
          p.x - p.radius * 0.2,
          p.y + p.radius * 0.15,
          2,
          p.x,
          p.y,
          p.radius * 0.75
        );
        pocket.addColorStop(0, "rgba(10, 8, 22, 0.52)");
        pocket.addColorStop(1, "rgba(10, 8, 22, 0)");
        inkCtx.fillStyle = pocket;
        inkCtx.beginPath();
        inkCtx.arc(p.x, p.y, p.radius * 0.75, 0, Math.PI * 2);
        inkCtx.fill();
      }

      // Crisp inverted WHITE wordmark strictly inside the smoke layer
      drawWordmark(inkCtx, "#FFFFFF");

      // Clip inkCanvas to the organic maskCanvas silhouette
      inkCtx.globalCompositeOperation = "destination-in";
      inkCtx.drawImage(maskCanvas, 0, 0);

      // Composite masked ink + white inverted text onto main canvas
      ctx.drawImage(inkCanvas, 0, 0, width, height);

      rafId = window.requestAnimationFrame(render);
    };

    const handleMove = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const dx = x - pointerRef.current.lastX;
      const dy = y - pointerRef.current.lastY;
      const dist = Math.hypot(dx, dy);

      if (dist > 8 || !pointerRef.current.active) {
        pointerRef.current.lastX = x;
        pointerRef.current.lastY = y;
        pointerRef.current.active = true;
        pointerRef.current.dotIdx = (pointerRef.current.dotIdx + 1) % 24;
        spawnAt(x, y, dist);
        setCursorDot({
          x,
          y,
          color: ACCENT_DOTS[Math.floor(pointerRef.current.dotIdx / 8) % ACCENT_DOTS.length],
          show: true,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => handleMove(e.clientX, e.clientY);
    const onPointerLeave = () => {
      pointerRef.current.active = false;
      setCursorDot((prev) => ({ ...prev, show: false }));
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const openStylistChat = () => {
    window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT));
  };

  return (
    <section
      aria-label="BalloonArchBudget Interactive Studio Hero"
      className="px-3 pt-3 sm:px-5 sm:pt-4 lg:px-6"
    >
      <div
        ref={containerRef}
        className="relative mx-auto max-w-[1440px] min-h-[78vh] sm:min-h-[84vh] rounded-[28px] border border-[#e4e4df] bg-[#F8F8F6] overflow-hidden shadow-[0_24px_60px_-38px_rgba(10,10,10,0.22)] select-none"
      >
        {/* GPU-composited Ink Reveal Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full pointer-events-none"
        />

        {/* Accessible Semantic H1 for SEO & Screen Readers (visually represented by the giant ink-reveal wordmark) */}
        <h1 className="sr-only">
          BalloonArchBudget.com — Interactive Balloon Arch Calculator, Pro Pricing Math &amp; Amazon Equipment Comparisons
        </h1>

        {/* Interactive colored micro-cursor dot following active pointer */}
        {cursorDot.show && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-20 h-3 w-3 rounded-full shadow-sm transition-colors duration-200"
            style={{
              backgroundColor: cursorDot.color,
              transform: `translate3d(${cursorDot.x + 12}px, ${cursorDot.y - 12}px, 0)`,
            }}
          />
        )}

        {/* Top-Left Editorial Tagline & High-Contrast Black Pill CTA (Craftline Signature Layout) */}
        <div className="relative z-10 flex items-start justify-between p-6 sm:p-10 lg:p-12">
          <div className="max-w-xs sm:max-w-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6b6b66]">
              US BALLOON DECOR STUDIO · {activeCount} LIVE GUIDES
            </p>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-snug text-[#1c1c1a]">
              Where balloon arch guesswork gets{" "}
              <strong className="font-bold text-[#0A0A0A]">brushed</strong> off the quote sheet.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href="#calculator"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm hover:bg-[#0028D8] transition-colors"
              >
                Calculate Arch Budget
                <span aria-hidden="true">›</span>
              </a>
              <a
                href="#gear-reviews"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d6d6d0] bg-white/85 backdrop-blur-sm px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors"
              >
                {imageReviewCount} Gear Reviews
              </a>
            </div>
          </div>

          {/* Top-Right Minimalist Vertical Stacked Navigation (Craftline Signature Layout) */}
          <nav
            aria-label="Primary studio sections"
            className="hidden sm:flex flex-col items-end gap-2 text-xs font-medium text-[#1f1f1c]"
          >
            <a
              href="#calculator"
              className="group inline-flex items-center gap-2.5 hover:text-[#0028D8] transition-colors"
            >
              <span className="h-[2px] w-3.5 rounded-full bg-[#b5b5ae] group-hover:w-5 group-hover:bg-[#0028D8] transition-all" />
              Calculator
            </a>
            <a
              href="#gear-reviews"
              className="group inline-flex items-center gap-2.5 hover:text-[#FF1E8A] transition-colors"
            >
              <span className="h-[2px] w-3.5 rounded-full bg-[#b5b5ae] group-hover:w-5 group-hover:bg-[#FF1E8A] transition-all" />
              Gear Reviews
            </a>
            <a
              href="#silo-hubs"
              className="group inline-flex items-center gap-2.5 hover:text-[#FF5A00] transition-colors"
            >
              <span className="h-[2px] w-3.5 rounded-full bg-[#b5b5ae] group-hover:w-5 group-hover:bg-[#FF5A00] transition-all" />
              Silo Hubs
            </a>
            <button
              type="button"
              onClick={openStylistChat}
              className="group inline-flex items-center gap-2.5 hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <span className="h-[2px] w-3.5 rounded-full bg-[#b5b5ae] group-hover:w-5 group-hover:bg-[#0A0A0A] transition-all" />
              Stylist AI
            </button>
          </nav>
        </div>

        {/* Bottom Corner Utility Bar (Craftline Corner Anchors) */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-6 sm:p-10 lg:p-12 pointer-events-none">
          <Link
            href="#silo-hubs"
            className="pointer-events-auto inline-flex items-center gap-2.5 text-xs font-semibold text-[#2a2a26] hover:text-[#0028D8] transition-colors"
          >
            <span className="h-[2px] w-4 rounded-full bg-[#8f8f88]" />
            Browse 8 Hubs
          </Link>

          <a
            href="#calculator"
            className="pointer-events-auto inline-flex items-center gap-2 text-xs font-medium text-[#6b6b66] hover:text-[#0A0A0A] transition-colors"
          >
            <span>Roam to unveil</span>
            <span aria-hidden="true" className="text-sm leading-none">
              ↕
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
