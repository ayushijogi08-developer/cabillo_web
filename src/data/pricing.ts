export type PriceCategory = "Hair" | "Skin" | "Nails & Waxing";

export interface PriceItem {
  readonly id: string;
  readonly name: string;
  readonly note?: string;
  /** PLACEHOLDER amounts. Replace with Cabillo's real rates. */
  readonly price: string;
}

export const PRICE_CATEGORIES: readonly PriceCategory[] = [
  "Hair",
  "Skin",
  "Nails & Waxing",
] as const;

export const PRICE_LIST: Record<PriceCategory, readonly PriceItem[]> = {
  Hair: [
    { id: "men-cut", name: "Men's Haircut", note: "Scissor or clipper, wash & style", price: "₹150 onwards" },
    { id: "women-cut", name: "Women's Haircut", note: "Layers, trims, fringe", price: "₹350 onwards" },
    { id: "kids-cut", name: "Kids' Haircut", note: "Up to 12 years", price: "₹120 onwards" },
    { id: "beard", name: "Beard Trim & Line-up", note: "Shape, trim & clean edges", price: "₹80 onwards" },
    { id: "colour", name: "Hair Colour", note: "Root touch-up to global colour", price: "₹800 onwards" },
    { id: "straightening", name: "Hair Straightening", note: "Price depends on length", price: "₹3,000 onwards" },
    { id: "rebonding", name: "Hair Rebonding", note: "Price depends on length", price: "₹3,500 onwards" },
  ],
  Skin: [
    { id: "cleanup", name: "Clean-up", note: "Deep cleanse & hydration", price: "₹500 onwards" },
    { id: "facial", name: "Facial", note: "Skin-type based", price: "₹800 onwards" },
    { id: "bleach", name: "De-tan & Bleach", note: "Face or body, skin-safe products", price: "₹400 onwards" },
  ],
  "Nails & Waxing": [
    { id: "manicure", name: "Manicure", note: "Shape, cuticle care & polish", price: "₹400 onwards" },
    { id: "pedicure", name: "Pedicure", note: "Soak, scrub & foot massage", price: "₹600 onwards" },
    { id: "wax-arms", name: "Waxing: Arms or Legs", note: "Rica & classic wax", price: "₹250 onwards" },
    { id: "wax-full", name: "Waxing: Full Body", note: "Price depends on area", price: "₹1,500 onwards" },
  ],
};
