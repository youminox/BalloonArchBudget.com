export const SITE_DOMAIN = "BalloonArchBudget.com";
export const SITE_NAME = "Balloon Arch Budget";
export const SITE_TAGLINE = "Balloon Arch Calculator, Pricing Math & Pro Gear Comparisons";
export const SITE_URL = "https://balloonarchbudget.com";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  description: string;
  accent: string;
  transactionalTarget: number;
  informationalTarget: number;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "balloon-arch-cost-and-pricing",
    name: "Balloon Arch Cost, Budgets & Business Pricing",
    shortName: "Cost & Pricing",
    description:
      "Per-foot pricing math, DIY vs. pro budgets, profit margin worksheets, delivery fees, and business startup gear.",
    accent: "#0028D8",
    transactionalTarget: 10,
    informationalTarget: 18,
  },
  {
    id: "balloon-count-and-sizing-math",
    name: "Balloon Count Formulas, Sizing Ratios & Sizers",
    shortName: "Count & Sizing",
    description:
      "Exact balloons-per-foot formulas, 5-inch to 36-inch organic ratios, ring & wall math, and precision balloon sizer boxes.",
    accent: "#FF1E8A",
    transactionalTarget: 10,
    informationalTarget: 16,
  },
  {
    id: "electric-balloon-pumps",
    name: "Electric Balloon Pumps, Digital Timers & Inflators",
    shortName: "Electric Pumps",
    description:
      "Hands-on comparisons of Lagenda digital timer pumps, 600W dual-nozzle inflators, cordless outdoor pumps, and foil blowers.",
    accent: "#FF5A00",
    transactionalTarget: 18,
    informationalTarget: 8,
  },
  {
    id: "professional-balloons-and-kits",
    name: "Pro Latex Brands, Foil Numbers & Garland Kits",
    shortName: "Balloons & Kits",
    description:
      "Real latex thickness and color comparisons across Tuftex, Sempertex, Kalisan, Anagram, Betallic, PartyWoo, and RubFac.",
    accent: "#0028D8",
    transactionalTarget: 24,
    informationalTarget: 12,
  },
  {
    id: "arch-frames-and-backdrop-stands",
    name: "Metal Arch Frames, Chiara Panels & Column Stands",
    shortName: "Arch Frames",
    description:
      "Load-tested reviews of Fomcet & Toolterritary Chiara arches, 7.2ft circle frames, EMART pipe-and-drape stands, and steel column bases.",
    accent: "#FF1E8A",
    transactionalTarget: 22,
    informationalTarget: 12,
  },
  {
    id: "shimmer-walls-lighting-and-props",
    name: "Shimmer Walls, Spandex Covers, Neon & Uplighting",
    shortName: "Backdrops & Lights",
    description:
      "Sequin shimmer walls, fitted Chiara spandex covers, cylinder plinth pedestals, LED neon signs, and wireless battery uplights.",
    accent: "#FF5A00",
    transactionalTarget: 18,
    informationalTarget: 10,
  },
  {
    id: "rigging-adhesives-and-outdoor-care",
    name: "Rigging Hooks, Adhesives, Shine & Weather Care",
    shortName: "Rigging & Care",
    description:
      "UGlu Dashes vs. Glue Dots, damage-free 3M Command rigging, ceiling magnets, Hi-Float, anti-oxidation sprays, and heat protocols.",
    accent: "#0028D8",
    transactionalTarget: 14,
    informationalTarget: 14,
  },
  {
    id: "event-styling-blueprints",
    name: "Wedding, Baby Shower, Corporate & Milestone Blueprints",
    shortName: "Event Blueprints",
    description:
      "Room-tested installation proportions, complete hardware bundles, and styling workflows for weddings, graduations, and corporate activations.",
    accent: "#FF1E8A",
    transactionalTarget: 4,
    informationalTarget: 10,
  },
];

export const CLUSTER_MAP: Record<string, ClusterMeta> = Object.fromEntries(
  CLUSTERS.map((c) => [c.id, c])
);

export function getClusterMeta(slug: string): ClusterMeta | undefined {
  return CLUSTER_MAP[slug];
}
