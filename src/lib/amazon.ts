export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  brandModel: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType:
    | "pump"
    | "balloons"
    | "frame"
    | "backdrop"
    | "lighting"
    | "rigging"
    | "sizer"
    | "business";
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate URL with automatic geolocation store support:
 * - USA & Americas / Global (US): amazon.com with tag=charlielingan-20
 * - Spain & Europe (ES): amazon.es with tag=charlielingan-21
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(
  queryUS: string,
  queryES: string,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${encodeURIComponent(queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  LAGENDA_B322: {
    id: "lagenda-b322",
    badge: "Pro Digital Timer Pump",
    brandModel: "Lagenda B322 Dual-Nozzle",
    title: "Lagenda B322 Dual-Nozzle Digital Timer Electric Balloon Inflator",
    subtitle:
      "Commercial dual-outlet air pump with 0.1-second programmable timer, foot pedal, and counter for identical quad sizing.",
    features: [
      "Dual nozzles inflate 2 matched 11-inch latex balloons in ~2.5 seconds",
      "Memory presets eliminate manual sizer-box bottlenecks on 200+ balloon installs",
      "Handles double-stuffed latex and 260 twisting balloons with nozzle tips",
    ],
    categoryType: "pump",
    queryUS: "Lagenda B322 dual nozzle electric balloon pump digital timer",
    queryES: "Lagenda B322 inflador globos electrico profesional temporizador",
    ctaLabel: "Check Lagenda B322 on Amazon",
  },
  LAGENDA_B231: {
    id: "lagenda-b231",
    badge: "Best Compact Pro Pump",
    brandModel: "Lagenda B231 Single-Nozzle",
    title: "Lagenda B231 Portable Digital Timer Balloon Pump",
    subtitle:
      "High-pressure single-nozzle commercial inflator built for 5-inch accents, double-stuffed balloons, and mobile gig bags.",
    features: [
      "Precision digital timer with touch-on and continuous operating modes",
      "High air pressure easily stretches thick Tuftex and Sempertex 5-inch latex",
      "Compact carry handle fits inside standard event decorator tool totes",
    ],
    categoryType: "pump",
    queryUS: "Lagenda B231 electric balloon pump digital timer",
    queryES: "Lagenda B231 inflador globos electrico temporizador",
    ctaLabel: "View Lagenda B231 on Amazon",
  },
  IDAODAN_600W: {
    id: "idaodan-600w",
    badge: "Best Budget DIY Pump",
    brandModel: "Idaodan 600W Dual-Nozzle",
    title: "Idaodan 600W Dual-Nozzle Portable Electric Balloon Air Pump",
    subtitle:
      "Amazon's top-rated affordable 600W inflator for birthday arches, baby showers, and occasional 100–160 balloon garlands.",
    features: [
      "110V–120V 600W motor with push-down semi-automatic and continuous modes",
      "Includes two screw-on narrow extension tips for smaller latex necks",
      "Built-in cord compartment and lightweight 2.2 lb body under $25",
    ],
    categoryType: "pump",
    queryUS: "Idaodan 600W dual nozzle electric balloon pump",
    queryES: "bomba inflador globos electrica 600W doble boquilla",
    ctaLabel: "See Idaodan 600W on Amazon",
  },
  TUFTEX_LATEX: {
    id: "tuftex-latex",
    badge: "Pro USA Latex Standard",
    brandModel: "Tuftex 11\" & 17\" Latex",
    title: "Tuftex Commercial 11-Inch & 17-Inch Professional Latex Balloons",
    subtitle:
      "Thick, USA-manufactured natural latex known for rich matte opacity, long tying necks, and low outdoor pop rates.",
    features: [
      "Uniform wall thickness resists splitting during high-speed electric inflation",
      "Curated designer shades (Cameo, Willow, Burnt Orange, Sand) for luxury weddings",
      "Pairs cleanly for custom double-stuffed muted color recipes",
    ],
    categoryType: "balloons",
    queryUS: "Tuftex 11 inch 17 inch latex balloons professional",
    queryES: "globos latex profesional Sempertex Tuftex 28cm",
    ctaLabel: "Shop Tuftex Balloons on Amazon",
  },
  SEMPERTEX_LATEX: {
    id: "sempertex-latex",
    badge: "Best Stretch & Chrome",
    brandModel: "Sempertex Reflex & Matte",
    title: "Sempertex 5\", 11\" & 18\" Reflex & Pastel Matte Professional Balloons",
    subtitle:
      "Decorator-favorite Colombian latex celebrated for ultra-round spheres, soft-stretch 5-inch minis, and mirror Reflex metallics.",
    features: [
      "Soft elasticity makes tying 5-inch accent clusters fast without finger fatigue",
      "Reflex chrome line keeps bright specular shine longer than budget foils",
      "Consistent color matching across 5\", 11\", 18\", and 24\" sizes",
    ],
    categoryType: "balloons",
    queryUS: "Sempertex latex balloons 5 inch 11 inch pastel matte reflex",
    queryES: "globos Sempertex pastel mate reflex profesional",
    ctaLabel: "Compare Sempertex on Amazon",
  },
  PARTYWOO_GARLAND_KIT: {
    id: "partywoo-garland-kit",
    badge: "Best All-in-One DIY Kit",
    brandModel: "PartyWoo Double-Stuffed Kit",
    title: "PartyWoo 140–155 Pc Double-Stuffed Organic Balloon Garland Kit",
    subtitle:
      "Pre-proportioned multi-size DIY kit (5\", 10\", 12\", 18\") in trendy sage, boho neutral, and pastel palettes.",
    features: [
      "Includes pre-matched 4-size ratios plus decorating strip and glue dots",
      "Double-stuffed color layers deliver boutique matte tones without manual stuffing",
      "Covers an 8ft to 12ft lush organic garland right out of the box",
    ],
    categoryType: "balloons",
    queryUS: "PartyWoo double stuffed balloon garland arch kit",
    queryES: "PartyWoo kit arco guirnalda globos",
    ctaLabel: "Check PartyWoo Kits on Amazon",
  },
  ANAGRAM_FOIL_NUMBERS: {
    id: "anagram-foil-numbers",
    badge: "Top 40\" Foil Numbers",
    brandModel: "Anagram 40\" Jumbo Foil",
    title: "Anagram 40-Inch Jumbo Foil Number & Orbz 4D Sphere Balloons",
    subtitle:
      "Self-sealing commercial mylar numbers and seamless spherical Orbz balloons that anchor milestone birthday and grad arches.",
    features: [
      "Reliable self-sealing valves hold air-fill inflation for 2+ weeks",
      "Built-in top and bottom rigging tabs secure tightly to organic garlands",
      "Thick metallic film resists creasing and seam leaks under warm lighting",
    ],
    categoryType: "balloons",
    queryUS: "Anagram 40 inch jumbo foil number balloon gold silver",
    queryES: "Anagram globo numero gigante foil 100cm",
    ctaLabel: "Shop Anagram Foils on Amazon",
  },
  FOMCET_CHIARA_TRIO: {
    id: "fomcet-chiara-trio",
    badge: "Best Chiara Panel Trio",
    brandModel: "Fomcet Set of 3 Chiara Arches",
    title: "Fomcet Set of 3 Gold Metal Chiara Arch Backdrop Stands (7.2ft / 6.6ft / 6ft)",
    subtitle:
      "Graduated powder-coated steel arch frames engineered for double-sided spandex covers and heavy organic balloon cascades.",
    features: [
      "Three staggered heights create layered focal depth for weddings & baby showers",
      "Tool-free numbered snap-lock tubes assemble in under 12 minutes",
      "Reinforced crossbar base plates accept sandbags or water weights outdoors",
    ],
    categoryType: "frame",
    queryUS: "Fomcet set of 3 metal Chiara arch backdrop stand 7.2ft 6.6ft 6ft",
    queryES: "soporte arco metalico Chiara juego de 3 bodas globos",
    ctaLabel: "View Fomcet Chiara Stands on Amazon",
  },
  FOMCET_CIRCLE_ARCH: {
    id: "fomcet-circle-arch",
    badge: "Top 7.2ft Circle Frame",
    brandModel: "Fomcet 7.2ft Round Arch",
    title: "Fomcet 7.2ft Heavy-Duty Metal Round Circle Balloon Arch Stand",
    subtitle:
      "Full 7.2-foot circular moon-gate ring frame with wide rectangular base feet for full-wrap or asymmetric garlands.",
    features: [
      "Thickened tubular steel resists sagging under 180+ air-filled balloons",
      "Includes two heavy water weight bags and carry storage tote",
      "Smooth powder-coated gold/white finish prevents latex punctures",
    ],
    categoryType: "frame",
    queryUS: "Fomcet 7.2ft round metal circle balloon arch stand heavy duty",
    queryES: "arco circular metalico 2.2m globos soporte boda",
    ctaLabel: "Check 7.2ft Circle Arches on Amazon",
  },
  EMART_PIPE_DRAPE: {
    id: "emart-pipe-drape",
    badge: "Heavy-Duty Pipe & Drape",
    brandModel: "EMART 8.5x10 ft Stand",
    title: "EMART 8.5x10 ft Heavy-Duty Pipe and Drape Backdrop Stand (Flat Steel Base)",
    subtitle:
      "Commercial flat-plate aluminum backdrop frame that supports sequin shimmer walls, velvet drapes, and overhead garlands.",
    features: [
      "Low-profile flat steel bases prevent guest tripping vs. bulky tripod legs",
      "Telescoping height (4.3–8.5 ft) and width (5–10 ft) fit every venue wall",
      "Holds heavy 24-pack shimmer wall grids plus 16ft balloon garlands",
    ],
    categoryType: "frame",
    queryUS: "EMART 8.5x10 ft heavy duty pipe and drape backdrop stand flat base",
    queryES: "EMART soporte fondo fotografico resistente base plana acero",
    ctaLabel: "Compare EMART Pipe & Drape on Amazon",
  },
  ART3D_SHIMMER_WALL: {
    id: "art3d-shimmer-wall",
    badge: "Best Sequin Shimmer Wall",
    brandModel: "Art3d 24-Pack Sequin Panels",
    title: "Art3d 24-Pack Snap-Together Sequin Shimmer Wall Backdrop Panels",
    subtitle:
      "Live-motion reflective 12x12-inch sequin grid panels (4x6 ft coverage per box) built for luxury photo booth balloon frames.",
    features: [
      "Snap-lock back grid assembles cleanly and hangs directly on pipe-and-drape bars",
      "High-reflectivity polymeric sequins catch wireless LED uplighting evenly",
      "Includes spare sequins and zip ties for fast multi-event reuse",
    ],
    categoryType: "backdrop",
    queryUS: "Art3d 24 pack sequin shimmer wall backdrop panels gold",
    queryES: "panel pared lentejuelas shimmer wall 24 piezas fondo",
    ctaLabel: "See Shimmer Wall Panels on Amazon",
  },
  UKING_LED_UPLIGHTS: {
    id: "uking-led-uplights",
    badge: "Best Wireless Uplights",
    brandModel: "U'King Battery Par Uplights",
    title: "U'King Wireless Battery-Powered RGBWA+UV LED Event Uplights",
    subtitle:
      "Cord-free rechargeable LED wash par cans that illuminate shimmer walls, Chiara covers, and evening outdoor arches without trip hazards.",
    features: [
      "True warm white + amber + RGB color mixing matches custom latex palettes",
      "Rechargeable lithium battery runs 6–12 hours per event with IR remote & DMX",
      "Compact wedge housing tucks cleanly behind cylinder cake plinths",
    ],
    categoryType: "lighting",
    queryUS: "U'King wireless battery LED uplights par can event lighting",
    queryES: "U'King foco LED bateria inalambrico iluminacion eventos",
    ctaLabel: "Shop U'King LED Uplights on Amazon",
  },
  UGLU_DASHES: {
    id: "uglu-dashes",
    badge: "Pro Adhesive Standard",
    brandModel: "UGlu Dashes 1000-ct Roll",
    title: "Pro Tapes UGlu Dashes 1000-Count Balloon & Wall Rigging Adhesive Roll",
    subtitle:
      "High-tack acid-free gel adhesive dashes trusted by US balloon artists for securing 5-inch accents and lightweight garlands.",
    features: [
      "Significantly stronger shear hold in warm rooms than cheap clear glue dots",
      "Peels cleanly off sealed paint, glass, and acrylic backdrops without residue",
      "1000-dash dispenser box brings rigging cost under $0.03 per attachment point",
    ],
    categoryType: "rigging",
    queryUS: "UGlu Dashes 1000 count roll balloon adhesive Pro Tapes",
    queryES: "UGlu Dashes puntos pegamento profesional globos",
    ctaLabel: "Check UGlu Dashes on Amazon",
  },
  COMMAND_OUTDOOR_CLIPS: {
    id: "command-outdoor-clips",
    badge: "Zero-Damage Wall Rigging",
    brandModel: "3M Command Outdoor Clips",
    title: "3M Command Outdoor Light Clips & Utility Hooks for Balloon Garlands",
    subtitle:
      "Venue-safe stretch-release wall anchors paired with 260 twisting balloons or 50-lb monofilament line for drywall and glass.",
    features: [
      "Weather-resistant foam adhesive strips hold reliably from -20°F to 125°F",
      "Removes cleanly without pulling drywall paper or venue security deposits",
      "Pair with 260Q tying loops for zero-sag ceiling and wall swags",
    ],
    categoryType: "rigging",
    queryUS: "3M Command outdoor light clips utility hooks balloon garland",
    queryES: "3M Command ganchos adhesivos exteriores sin danos pared",
    ctaLabel: "Shop 3M Command Clips on Amazon",
  },
  HI_SHINE_SPRAY: {
    id: "hi-shine-spray",
    badge: "Outdoor Oxidation Shield",
    brandModel: "Hi-Shine Balloon Shine Spray",
    title: "Hi-Shine Silicone Balloon Gloss & Anti-Oxidation Spray + Ultra Hi-Float",
    subtitle:
      "Protects outdoor latex garlands from chalky UV oxidation while restoring deep glossy color for weddings and daytime events.",
    features: [
      "Non-greasy fine mist prevents dull velvet haze on dark navy, black, and emerald latex",
      "Zero wiping required—sprays evenly over finished arches in 60 seconds",
      "Extends photo-ready sheen for multi-day indoor corporate installations",
    ],
    categoryType: "rigging",
    queryUS: "balloon shine spray anti oxidation glossy outdoor latex",
    queryES: "spray brillo globos latex anti oxidacion profesional",
    ctaLabel: "View Balloon Shine Sprays on Amazon",
  },
  ZIBI_SIZER_BOX: {
    id: "zibi-sizer-box",
    badge: "Essential Sizing Cube",
    brandModel: "Zibi 11-Hole Folding Sizer",
    title: "Zibi 11-Hole Collapsible Balloon Sizer Box (2\" to 10\" Precision Holes)",
    subtitle:
      "Flat-folding multi-diameter calibration cube that locks classic arches, columns, and organic quad clusters to exact inch specs.",
    features: [
      "11 laser-accurate circular cutouts from 2 inches through 10 inches",
      "Folds completely flat in seconds for mobile event load-ins",
      "Eliminates uneven lopsided spiral arches when paired with 600W DIY pumps",
    ],
    categoryType: "sizer",
    queryUS: "collapsible balloon sizer box cube 11 holes measuring tool",
    queryES: "caja medidora globos plegable calibrador profesional",
    ctaLabel: "Compare Balloon Sizer Boxes on Amazon",
  },
  CRICUT_EXPLORE_3: {
    id: "cricut-explore-3",
    badge: "Custom Backdrop Decals",
    brandModel: "Cricut Explore 3 + Oracal 631",
    title: "Cricut Explore 3 Vinyl Cutter & Oracal 631 Removable Matte Vinyl Bundle",
    subtitle:
      "Cuts crisp custom names, monograms, and corporate logos for Chiara arch covers and acrylic welcome signs at high profit margin.",
    features: [
      "Adds $65–$140 upsell per Chiara arch booking for under $4 in vinyl cost",
      "Oracal 631 removable matte vinyl adheres cleanly without tearing paint",
      "Handles long smart-vinyl banners up to 12 ft wide without cutting mats",
    ],
    categoryType: "business",
    queryUS: "Cricut Explore 3 machine Oracal 631 removable matte vinyl",
    queryES: "Cricut Explore 3 vinilo adhesivo removible mate",
    ctaLabel: "Check Cricut Explore 3 on Amazon",
  },
  BOSCH_LASER_MEASURE: {
    id: "bosch-laser-measure",
    badge: "Pro Venue Survey Tool",
    brandModel: "Bosch GLM165-40 Laser Meter",
    title: "Bosch GLM165-40 165-Ft Digital Laser Distance Measure for Site Surveys",
    subtitle:
      "Measures venue ceiling heights, doorway spans, and stage widths in 2 seconds so your balloon arch quotes never underestimate footage.",
    features: [
      "1/16-inch accuracy across 165 ft eliminates guessing tall ballroom ceilings",
      "Backlit display reads cleanly inside dimly lit banquet halls and tents",
      "Saves 15+ minutes per site walkthrough and prevents under-quoted garlands",
    ],
    categoryType: "business",
    queryUS: "Bosch GLM165-40 laser distance measure 165 ft",
    queryES: "Bosch medidor laser distancias profesional",
    ctaLabel: "See Bosch Laser Measure on Amazon",
  },
};

export function getAmazonProductsForCluster(
  cluster: string,
  amazonProductFocus?: string
): {
  heading: string;
  items: AmazonProductRecommendation[];
  customSearchQueryUS: string;
  customSearchQueryES: string;
} {
  const focus = (amazonProductFocus || "").trim();

  switch (cluster) {
    case "electric-balloon-pumps":
      return {
        heading: "Top-Rated Electric Balloon Pumps & Precision Inflators on Amazon",
        items: [CATALOG.LAGENDA_B322, CATALOG.LAGENDA_B231, CATALOG.IDAODAN_600W],
        customSearchQueryUS: focus || "electric balloon pump dual nozzle digital timer",
        customSearchQueryES: "inflador globos electrico doble boquilla temporizador",
      };
    case "professional-balloons-and-kits":
      return {
        heading: "Verified Pro Latex Brands, Foil Numbers & Garland Kits on Amazon",
        items: [CATALOG.TUFTEX_LATEX, CATALOG.SEMPERTEX_LATEX, CATALOG.PARTYWOO_GARLAND_KIT],
        customSearchQueryUS: focus || "Tuftex Sempertex professional balloon garland kit",
        customSearchQueryES: "globos latex profesional Sempertex kit arco",
      };
    case "arch-frames-and-backdrop-stands":
      return {
        heading: "Heavy-Duty Chiara Arches, Circle Frames & Pipe-and-Drape Stands",
        items: [CATALOG.FOMCET_CHIARA_TRIO, CATALOG.FOMCET_CIRCLE_ARCH, CATALOG.EMART_PIPE_DRAPE],
        customSearchQueryUS: focus || "metal Chiara arch backdrop stand round balloon arch frame",
        customSearchQueryES: "soporte arco metalico Chiara globos resistente",
      };
    case "shimmer-walls-lighting-and-props":
      return {
        heading: "Shimmer Wall Panels, Wireless Event Uplights & Backdrop Props",
        items: [CATALOG.ART3D_SHIMMER_WALL, CATALOG.UKING_LED_UPLIGHTS, CATALOG.FOMCET_CHIARA_TRIO],
        customSearchQueryUS: focus || "sequin shimmer wall backdrop wireless LED uplights",
        customSearchQueryES: "pared lentejuelas shimmer wall focos LED bateria eventos",
      };
    case "rigging-adhesives-and-outdoor-care":
      return {
        heading: "Venue-Safe Balloon Rigging Adhesives, Hooks & Oxidation Protection",
        items: [CATALOG.UGLU_DASHES, CATALOG.COMMAND_OUTDOOR_CLIPS, CATALOG.HI_SHINE_SPRAY],
        customSearchQueryUS: focus || "UGlu Dashes 3M Command outdoor clips balloon shine spray",
        customSearchQueryES: "adhesivo globos ganchos pared sin danos spray brillo",
      };
    case "balloon-count-and-sizing-math":
      return {
        heading: "Precision Balloon Sizer Cubes & Digital Timer Pumps for Exact Ratios",
        items: [CATALOG.ZIBI_SIZER_BOX, CATALOG.LAGENDA_B322, CATALOG.TUFTEX_LATEX],
        customSearchQueryUS: focus || "balloon sizer box cube digital timer balloon pump",
        customSearchQueryES: "caja medidora globos calibrador inflador temporizador",
      };
    case "event-styling-blueprints":
      return {
        heading: "Complete Event Styling Hardware, Foils & Backdrop Bundles",
        items: [CATALOG.FOMCET_CHIARA_TRIO, CATALOG.ANAGRAM_FOIL_NUMBERS, CATALOG.UKING_LED_UPLIGHTS],
        customSearchQueryUS: focus || "Chiara arch backdrop stand set balloon garland wedding kit",
        customSearchQueryES: "kit arco Chiara bodas globos numeros foil gigante",
      };
    case "balloon-arch-cost-and-pricing":
    default:
      return {
        heading: "High-ROI Business Tools & Starter Gear for Balloon Decorators",
        items: [CATALOG.LAGENDA_B322, CATALOG.BOSCH_LASER_MEASURE, CATALOG.CRICUT_EXPLORE_3],
        customSearchQueryUS: focus || "professional balloon decorator starter kit electric pump arch stand",
        customSearchQueryES: "kit profesional decorador globos inflador arco vinilo",
      };
  }
}
