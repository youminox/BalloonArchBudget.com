#!/usr/bin/env node
/**
 * Automated Photorealistic Image Pipeline (< 100 KB WebP) for BalloonArchBudget.com
 * STRICT SAFETY LOCK:
 *  - HARD CAP: MAX_PROJECT_IMAGES = 20 across the entire project.
 *  - Refuses any non-transactional or requiresImage !== true item.
 *  - Calls Supabase Edge Function `balloonarchbudget-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 *  - Compresses via `sharp` strictly < 100 KB (< 102,400 bytes).
 *  - Tracks unique visual signatures in data/used-image-prompts.json for 0% similarity.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/balloonarchbudget-images";
const TOKEN = "bab-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
const MAX_PROJECT_IMAGES = 20; // HARD PROJECT CAP

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level editorial framing across a bright US event styling workshop",
  "50mm shallow depth-of-field close-up highlighting hardware build quality and natural latex texture",
  "three-quarter elevated documentary angle capturing full arch geometry and base plates",
  "low-angle wide interior shot showcasing dramatic arch height and ceiling clearance",
  "40mm clean diagonal angle from the side of an event prep workbench",
  "85mm tight macro detail focusing on matte balloon clusters, nozzles, and steel fasteners",
  "wide-medium venue showcase framing both backdrop hardware and soft-focus party decor",
  "overhead-tilted studio flatlay organizing decorator rigging tools and sizer templates",
  "natural three-quarter side shot along a sunlit outdoor patio ceremony setup",
  "balanced symmetrical front-center framing highlighting layered Chiara arch proportions",
];

const LIGHTINGS = [
  "soft diffused morning daylight streaming through tall venue windows",
  "crisp neutral 5000K studio worklight with clean natural shadows",
  "warm golden late-afternoon sunlight grazing matte organic balloon surfaces",
  "bright overcast northern window illumination with accurate true-to-life color",
  "warm evening banquet hall ambient glow accented by subtle uplighting",
  "clean sunlit loft daylight highlighting brushed gold metal and pastel latex",
  "soft indoor gallery lighting with gentle specular highlights on metallic balloons",
  "natural backyard garden shade with crisp separation and balanced highlights",
];

const SETTINGS = [
  "modern white-walled US event design studio with concrete floors",
  "sunlit suburban wedding reception terrace with stone pavers",
  "bright minimalist baby shower loft with light oak hardwood flooring",
  "organized commercial balloon decorator prep bay with metal storage racks",
  "upscale hotel ballroom entrance foyer during pre-event setup",
  "airy conservatory sunroom prepared for an afternoon bridal celebration",
  "clean residential dining room table setup before a milestone birthday",
  "modern corporate atrium lobby with glass walls and brushed steel accents",
  "garden courtyard tent entrance with neatly manicured greenery",
  "contemporary photo studio corner prepared for a graduation portrait backdrop",
];

const PALETTES = [
  "warm ivory cream, muted sage eucalyptus green, champagne brushed gold",
  "terracotta rust, warm sand beige, dusty peach, natural matte wood",
  "crisp alabaster white, jet black steel, bright cobalt blue, warm amber",
  "dusty blush rose, pearl white, rose gold chrome, soft linen",
  "deep navy blue, metallic silver, slate grey, cool white",
  "sunlit butter yellow, soft lavender lilac, pastel sky blue, clean white",
  "emerald forest green, rich satin gold, warm charcoal, off-white",
  "soft mocha taupe, warm caramel, ivory, matte black hardware",
  "coral tangerine, electric magenta accent, crisp white gallery wall",
  "pearl lilac, iridescent silver sequin shimmer, cool champagne",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function loadPlan() {
  const lines = fs.readFileSync(SEO_PLAN_PATH, "utf8").split("\n").filter(Boolean);
  return lines.map((l) => JSON.parse(l));
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function pickUniqueCombo(item, usedList) {
  const usedSignatures = new Set(usedList.map((u) => u.signature));
  for (let offset = 0; offset < 200; offset++) {
    const idx = item.id * 3 + offset;
    const camera = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
    const lighting = LIGHTINGS[(idx + 2) % LIGHTINGS.length];
    const setting = SETTINGS[(idx + 4) % SETTINGS.length];
    const palette = PALETTES[(idx + 7) % PALETTES.length];
    const signature = `${camera}|${lighting}|${setting}|${palette}`;
    if (!usedSignatures.has(signature)) {
      return { camera, lighting, setting, palette, signature };
    }
  }
  throw new Error(`Unable to find unique visual signature for ${item.slug}`);
}

async function compressUnder100KB(buffer, outPath) {
  let width = 960;
  let quality = 74;

  for (let attempt = 0; attempt < 12; attempt++) {
    const out = await sharp(buffer)
      .resize({ width, height: Math.round((width * 9) / 16), fit: "cover", withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (out.length < MAX_BYTES) {
      fs.writeFileSync(outPath, out);
      return out.length;
    }

    if (quality > 42) {
      quality -= 8;
    } else {
      width = Math.max(640, Math.round(width * 0.88));
      quality = Math.max(34, quality - 4);
    }
  }

  const finalBuf = await sharp(buffer)
    .resize({ width: 640, height: 360, fit: "cover", withoutEnlargement: true })
    .webp({ quality: 32, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, finalBuf);
  return finalBuf.length;
}

export async function generateImageForItem(item, { force = false } = {}) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: Refusing image generation for non-photo item: ${item?.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  const alreadyExists = fs.existsSync(outPath) && fs.statSync(outPath).size > 2000 && fs.statSync(outPath).size < MAX_BYTES;
  if (!force && alreadyExists) {
    return { slug: item.slug, skipped: true, bytes: fs.statSync(outPath).size };
  }

  const currentCount = countExistingImages();
  if (!alreadyExists && currentCount >= MAX_PROJECT_IMAGES) {
    throw new Error(
      `HARD CAP REACHED: Refusing OpenAI call. Already generated ${currentCount} / ${MAX_PROJECT_IMAGES} project images.`
    );
  }

  const used = loadUsedPrompts();
  if (!alreadyExists && used.length >= MAX_PROJECT_IMAGES) {
    throw new Error(
      `HARD CAP REACHED in used-image-prompts.json (${used.length} / ${MAX_PROJECT_IMAGES}).`
    );
  }

  const combo = pickUniqueCombo(item, used);
  const subject = item.uniqueVisualBrief || item.title;
  const prompt = `${subject}, photographed inside a ${combo.setting}, ${combo.camera}, ${combo.lighting}, distinct color palette of ${combo.palette}`;

  let resJson = null;
  let lastErr = null;

  for (let retry = 0; retry < 3; retry++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-bab-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      resJson = await res.json();
      if (res.ok && resJson?.ok && resJson?.b64_json) {
        break;
      }
      lastErr = new Error(resJson?.error || `HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
    }
    await new Promise((r) => setTimeout(r, 1800 * (retry + 1)));
  }

  if (!resJson?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuffer = Buffer.from(resJson.b64_json, "base64");
  const finalBytes = await compressUnder100KB(rawBuffer, outPath);

  if (finalBytes >= MAX_BYTES) {
    throw new Error(`Image for ${item.slug} exceeded 100 KB (${finalBytes} bytes)`);
  }

  const latestUsed = loadUsedPrompts().filter((u) => u.slug !== item.slug);
  latestUsed.push({
    slug: item.slug,
    subject,
    setting: combo.setting,
    camera: combo.camera,
    lighting: combo.lighting,
    palette: combo.palette,
    signature: combo.signature,
    bytes: finalBytes,
    model: "gpt-image-2.5-flare",
    quality: "low",
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(latestUsed);

  return { slug: item.slug, skipped: false, bytes: finalBytes };
}

// CLI execution: node scripts/generate-image.mjs [--slug <slug>] | [--all]
if (path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1] || "")) {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf("--slug");
  const runAll = args.includes("--all");
  const plan = loadPlan();

  if (slugIdx >= 0 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const item = plan.find((p) => p.slug === slug);
    if (!item) {
      console.error(`Slug not found in plan: ${slug}`);
      process.exit(1);
    }
    const res = await generateImageForItem(item);
    console.log(`IMAGE OK: ${res.slug}.webp (${(res.bytes / 1024).toFixed(1)} KB, skipped=${res.skipped})`);
  } else if (runAll) {
    const targets = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
    if (targets.length !== MAX_PROJECT_IMAGES) {
      console.error(`Plan mismatch: expected ${MAX_PROJECT_IMAGES} requiresImage items, found ${targets.length}`);
      process.exit(1);
    }
    for (const item of targets) {
      const res = await generateImageForItem(item);
      console.log(`IMAGE [${targets.indexOf(item) + 1}/${targets.length}]: ${res.slug}.webp (${(res.bytes / 1024).toFixed(1)} KB, skipped=${res.skipped})`);
    }
  } else {
    console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all");
  }
}
