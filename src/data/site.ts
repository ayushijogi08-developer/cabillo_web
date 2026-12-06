export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export const SITE_INFO = {
  brandName: "CABILLO",
  fullBrandTitle: "Cabillo – The Unisex Salon (Hair & Skin)",
  hindiName: "कॅबीलो फॅमिली सलोन",
  tagline: "Hair & Skin",
  established: "2019",
  addressShort: "Gorakshan Road, Akola",
  cityState: "Akola, Maharashtra",
  justdialRating: "4.2",
  justdialLabel: "on Justdial",
  /**
   * PLACEHOLDER CONTACT & HOURS — Replace with Cabillo's real details.
   */
  displayPhone: "+91 99999 99999",
  openingHoursDisplay: "10:00 AM – 9:00 PM · Walk-ins & Bookings",
  openingHoursSchema: "Mo-Su 10:00-21:00",
  streetAddress: "Shradha Heights, Gorakshan Road (opp. Sunil Super Shoppe)",
  postalCode: "444004",
  siteUrl: "https://cabillosalon.in",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cabillo+Unisex+Salon+Gorakshan+Road+Akola",
  instagramHandle: "@cabillo.akola",
  instagramUrl: "https://instagram.com/cabillo.akola",
  whatsappPhone: "919999999999",
  whatsappHref:
    "https://wa.me/919999999999?text=Hi%20Cabillo%2C%20I%27d%20like%20to%20book%20an%20appointment.",
} as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#visit" },
] as const;
