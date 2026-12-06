/**
 * Cabillo — Centralized Image Registry
 * ------------------------------------
 * EVERY photograph used across the website is routed through this file.
 * When swapping in real photos from Cabillo's Gorakshan Road salon in Akola,
 * update the entries here and every section updates automatically.
 *
 * Currently uses local salon, hair, grooming, and skincare placeholders in /public/placeholders/.
 */

export type ImageCategory =
  | "interior"
  | "hair-women"
  | "hair-men"
  | "color"
  | "skin"
  | "bridal";

export interface SalonImageAsset {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly category: ImageCategory;
  readonly objectPosition?: string;
}

const placeholder = (fileName: string) => `/placeholders/${fileName}`;

export const SALON_IMAGES = {
  heroInterior: {
    id: "hero-interior",
    src: placeholder("hero-interior.jpg"),
    alt: "Warm sunlit styling chairs and mirrors inside Cabillo salon",
    width: 1800,
    height: 1350,
    category: "interior",
    objectPosition: "center center",
  },
  heroCraft: {
    id: "hero-craft",
    src: placeholder("hero-craft.jpg"),
    alt: "Senior hairstylist shaping a layered cut in the salon",
    width: 1400,
    height: 935,
    category: "hair-women",
    objectPosition: "center 20%",
  },
  womenCutBlowout: {
    id: "women-cut-blowout",
    src: placeholder("women-cut-blowout.jpg"),
    alt: "Precision hair styling and glossy blowout finish",
    width: 1400,
    height: 2492,
    category: "hair-women",
    objectPosition: "center 25%",
  },
  colorBar: {
    id: "color-bar",
    src: placeholder("color-bar.jpg"),
    alt: "Rich dimensional hair color application by a Cabillo colorist",
    width: 1400,
    height: 1400,
    category: "color",
    objectPosition: "center center",
  },
  menCutGrooming: {
    id: "men-cut-grooming",
    src: placeholder("men-cut-grooming.jpg"),
    alt: "Clean scissor and clipper cut for men at the grooming station",
    width: 1400,
    height: 968,
    category: "hair-men",
    objectPosition: "center 20%",
  },
  beardDetailing: {
    id: "beard-detailing",
    src: placeholder("beard-detailing.jpg"),
    alt: "Sharp fade and beard line-up crafted with steady detail",
    width: 1400,
    height: 933,
    category: "hair-men",
    objectPosition: "center 25%",
  },
  skinFacialCare: {
    id: "skin-facial-care",
    src: placeholder("skin-facial-care.jpg"),
    alt: "Calm skin cleanup and hydrating facial ritual in the skin room",
    width: 1500,
    height: 1000,
    category: "skin",
    objectPosition: "center center",
  },
  hairWashSpa: {
    id: "hair-wash-spa",
    src: placeholder("hair-wash-spa.jpg"),
    alt: "Nourishing hair spa and texture treatment session",
    width: 1400,
    height: 935,
    category: "hair-women",
    objectPosition: "center 25%",
  },
  salonStations: {
    id: "salon-stations",
    src: placeholder("salon-stations.jpg"),
    alt: "Clean styling stations lined up along the Cabillo floor",
    width: 1600,
    height: 1067,
    category: "interior",
    objectPosition: "center center",
  },
  groomingChair: {
    id: "grooming-chair",
    src: placeholder("grooming-chair.jpg"),
    alt: "Reclining barber chair and mirror setup for men's grooming",
    width: 1400,
    height: 2100,
    category: "interior",
    objectPosition: "center center",
  },
  bridalHairFinish: {
    id: "bridal-hair-finish",
    src: placeholder("bridal-hair-finish.jpg"),
    alt: "Festive and bridal hair styling with soft movement",
    width: 1400,
    height: 2097,
    category: "bridal",
    objectPosition: "center 20%",
  },
  blowdryTexture: {
    id: "blowdry-texture",
    src: placeholder("blowdry-texture.jpg"),
    alt: "Round-brush blowdry and finishing touch in the studio",
    width: 1400,
    height: 934,
    category: "hair-women",
    objectPosition: "center 25%",
  },
  baColourBefore: {
    id: "ba-colour-before",
    src: placeholder("ba-colour-before.jpg"),
    alt: "Dry, unstyled dark hair before colour and gloss treatment",
    width: 819,
    height: 1024,
    category: "color",
    objectPosition: "center 20%",
  },
  baColourAfter: {
    id: "ba-colour-after",
    src: placeholder("ba-colour-after.jpg"),
    alt: "Warm dimensional caramel colour and glossy waves after treatment",
    width: 819,
    height: 1024,
    category: "color",
    objectPosition: "center 20%",
  },
  baGroomingBefore: {
    id: "ba-grooming-before",
    src: placeholder("ba-grooming-before.jpg"),
    alt: "Overgrown messy hair and untrimmed beard before men's grooming session",
    width: 819,
    height: 1024,
    category: "hair-men",
    objectPosition: "center 20%",
  },
  baGroomingAfter: {
    id: "ba-grooming-after",
    src: placeholder("ba-grooming-after.jpg"),
    alt: "Clean taper fade haircut and sharp beard line-up after grooming",
    width: 819,
    height: 1024,
    category: "hair-men",
    objectPosition: "center 20%",
  },
  baCutBefore: {
    id: "ba-cut-before",
    src: placeholder("ba-cut-before.jpg"),
    alt: "Frizzy, uneven hair before cut and straightening session",
    width: 819,
    height: 1024,
    category: "hair-women",
    objectPosition: "center 20%",
  },
  baCutAfter: {
    id: "ba-cut-after",
    src: placeholder("ba-cut-after.jpg"),
    alt: "Smooth, sleek layered cut and straightening finish",
    width: 819,
    height: 1024,
    category: "hair-women",
    objectPosition: "center 20%",
  },
} as const satisfies Record<string, SalonImageAsset>;

export type SalonImageKey = keyof typeof SALON_IMAGES;

export function getSalonImage(key: SalonImageKey): SalonImageAsset {
  return SALON_IMAGES[key];
}
