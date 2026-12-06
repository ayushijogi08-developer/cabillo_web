import type { SalonImageKey } from "@/data/images";
import { SITE_INFO } from "@/data/site";

export type ServiceCategory = "Hair" | "Skin" | "Nails & Waxing";

export interface ServiceItem {
  readonly id: string;
  readonly number: string;
  readonly name: string;
  readonly category: ServiceCategory;
  readonly description: string;
  readonly image: SalonImageKey;
  /**
   * Leave null until ready to publish exact chair-side rates.
   * Example when ready: "₹350 onwards"
   */
  readonly price?: string | null;
}

export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  "Hair",
  "Skin",
  "Nails & Waxing",
] as const;

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "haircut-styling",
    number: "01",
    name: "Haircut & Styling",
    category: "Hair",
    description:
      "Tailored cuts, sharp fades, and everyday blowouts shaped to suit your face and hair texture.",
    image: "heroCraft",
    price: null,
  },
  {
    id: "hair-colour",
    number: "02",
    name: "Hair Colour",
    category: "Hair",
    description:
      "Root touch-ups, global tones, and sun-lit highlights mixed to age cleanly between visits.",
    image: "hairWashSpa",
    price: null,
  },
  {
    id: "hair-straightening",
    number: "03",
    name: "Hair Straightening",
    category: "Hair",
    description:
      "Smooth, frizz-free alignment with heat protection and honest hair-health checks first.",
    image: "womenCutBlowout",
    price: null,
  },
  {
    id: "hair-rebonding",
    number: "04",
    name: "Hair Rebonding",
    category: "Hair",
    description:
      "Long-lasting sleek finish for coarse or curly lengths, conditioned for soft movement.",
    image: "blowdryTexture",
    price: null,
  },
  {
    id: "facial-skin-care",
    number: "05",
    name: "Facial & Skin Care",
    category: "Skin",
    description:
      "Deep cleanups, de-tan rituals, and calming facials suited for Akola's heat and dust.",
    image: "skinFacialCare",
    price: null,
  },
  {
    id: "waxing",
    number: "06",
    name: "Waxing",
    category: "Nails & Waxing",
    description:
      "Gentle, hygienic Rica and classic waxing with fresh disposables for comfortable skin.",
    image: "skinFacialCare",
    price: null,
  },
  {
    id: "manicure",
    number: "07",
    name: "Manicure",
    category: "Nails & Waxing",
    description:
      "Clean cuticle work, warm soak, scrub, and neat nail shaping for hands that look put-together.",
    image: "colorBar",
    price: null,
  },
  {
    id: "pedicure",
    number: "08",
    name: "Pedicure",
    category: "Nails & Waxing",
    description:
      "Foot soak, heel smoothening, and a relaxing calf massage after a long week on your feet.",
    image: "salonStations",
    price: null,
  },
] as const;

export function buildServiceWhatsAppUrl(serviceName: string): string {
  const message = `Hi Cabillo, I'd like to book ${serviceName} at Gorakshan Road, Akola.`;
  return `https://wa.me/${SITE_INFO.whatsappPhone}?text=${encodeURIComponent(
    message
  )}`;
}
