import type { SalonImageKey } from "@/data/images";

export interface BeforeAfterPair {
  readonly id: string;
  readonly title: string;
  readonly serviceTag: string;
  readonly beforeImage: SalonImageKey;
  readonly afterImage: SalonImageKey;
  readonly initialPercent: number;
}

export type GalleryAspect =
  | "aspect-[3/4]"
  | "aspect-[4/3]"
  | "aspect-[4/5]"
  | "aspect-square"
  | "aspect-[5/6]";

export interface GalleryItem {
  readonly id: string;
  readonly image: SalonImageKey;
  readonly caption: string;
  readonly category: string;
  readonly aspectClass: GalleryAspect;
}

export interface LookStripItem {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly detail: string;
  readonly image: SalonImageKey;
}

export const BEFORE_AFTER_PAIRS: readonly BeforeAfterPair[] = [
  {
    id: "ba-colour-refresh",
    title: "Warm Dimensional Colour",
    serviceTag: "Hair Colour & Gloss",
    beforeImage: "baColourBefore",
    afterImage: "baColourAfter",
    initialPercent: 50,
  },
  {
    id: "ba-soft-layers",
    title: "Movement & Smooth Finish",
    serviceTag: "Cut & Straightening",
    beforeImage: "baCutBefore",
    afterImage: "baCutAfter",
    initialPercent: 50,
  },
  {
    id: "ba-sharp-grooming",
    title: "Taper Fade & Beard Line",
    serviceTag: "Men's Grooming",
    beforeImage: "baGroomingBefore",
    afterImage: "baGroomingAfter",
    initialPercent: 50,
  },
] as const;

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: "gal-01",
    image: "heroCraft",
    caption: "Face-framing layers cut dry for natural fall.",
    category: "Haircut",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "gal-02",
    image: "colorBar",
    caption: "Clean cuticle work & glossy two-tone manicure.",
    category: "Manicure",
    aspectClass: "aspect-square",
  },
  {
    id: "gal-03",
    image: "beardDetailing",
    caption: "Crisp temple taper with razor-clean beard edges.",
    category: "Men's Cut",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "gal-04",
    image: "skinFacialCare",
    caption: "Calm hydration facial before a wedding weekend.",
    category: "Skin Care",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "gal-05",
    image: "womenCutBlowout",
    caption: "Bouncy round-brush finish with zero heavy serum.",
    category: "Styling",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "gal-06",
    image: "bridalHairFinish",
    caption: "Warm conditioning wash & scalp massage at the basin.",
    category: "Hair Wash",
    aspectClass: "aspect-[5/6]",
  },
  {
    id: "gal-07",
    image: "menCutGrooming",
    caption: "Everyday scissor cut that sits neatly without gel.",
    category: "Grooming",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "gal-08",
    image: "hairWashSpa",
    caption: "Warm espresso & caramel highlights built to grow out softly.",
    category: "Colour",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "gal-09",
    image: "heroInterior",
    caption: "Morning light across our Gorakshan Road stations.",
    category: "Studio",
    aspectClass: "aspect-square",
  },
] as const;

export const PROUD_LOOKS: readonly LookStripItem[] = [
  {
    id: "look-01",
    number: "01",
    title: "Silk-Press Layers",
    detail: "Lightweight volume & mirror shine",
    image: "womenCutBlowout",
  },
  {
    id: "look-02",
    number: "02",
    title: "Gorakshan Fade",
    detail: "Low skin taper & beard contour",
    image: "beardDetailing",
  },
  {
    id: "look-03",
    number: "03",
    title: "Warm Mocha Balayage",
    detail: "Low-maintenance grow-out",
    image: "hairWashSpa",
  },
  {
    id: "look-04",
    number: "04",
    title: "Festive Pin-Up",
    detail: "Soft waves for family functions",
    image: "blowdryTexture",
  },
  {
    id: "look-05",
    number: "05",
    title: "Salon Wash & Spa",
    detail: "Smooth, conditioned daily drape",
    image: "bridalHairFinish",
  },
] as const;
