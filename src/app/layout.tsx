import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { LenisProvider } from "@/components/global/LenisProvider";
import { PreloaderProvider } from "@/components/global/PreloaderContext";
import { GrainOverlay } from "@/components/global/GrainOverlay";
import { CustomCursor } from "@/components/global/CustomCursor";
import { Preloader } from "@/components/sections/Preloader";
import { Navbar } from "@/components/sections/Navbar";
import { SITE_INFO } from "@/data/site";
import { SALON_IMAGES } from "@/data/images";
import "./globals.css";

const PAGE_TITLE = "Cabillo – The Unisex Salon | Hair & Skin in Akola";
const PAGE_DESCRIPTION =
  "Cabillo Family Salon (कॅबीलो फॅमिली सलोन) on Gorakshan Road, Akola. Established 2019 — haircut, colour, rebonding, facials, waxing, manicure & pedicure for the whole family.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.siteUrl),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Cabillo Salon Akola",
    "Unisex salon Gorakshan Road Akola",
    "Cabillo Family Salon",
    "Haircut Akola",
    "Hair colour Akola",
    "Facial and skin care Akola",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: "website",
    locale: "en_IN",
    siteName: SITE_INFO.fullBrandTitle,
    url: SITE_INFO.siteUrl,
    images: [
      {
        url: SALON_IMAGES.heroInterior.src,
        width: SALON_IMAGES.heroInterior.width,
        height: SALON_IMAGES.heroInterior.height,
        alt: SALON_IMAGES.heroInterior.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [SALON_IMAGES.heroInterior.src],
  },
};

const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["HairSalon", "BeautySalon", "LocalBusiness"],
  name: SITE_INFO.fullBrandTitle,
  alternateName: SITE_INFO.hindiName,
  description: PAGE_DESCRIPTION,
  url: SITE_INFO.siteUrl,
  telephone: SITE_INFO.displayPhone,
  foundingDate: SITE_INFO.established,
  image: SALON_IMAGES.heroInterior.src,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_INFO.streetAddress,
    addressLocality: "Akola",
    addressRegion: "Maharashtra",
    postalCode: SITE_INFO.postalCode,
    addressCountry: "IN",
  },
  openingHours: SITE_INFO.openingHoursSchema,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: SITE_INFO.justdialRating,
    bestRating: "5",
    ratingCount: "50",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-screen bg-brand-cream text-brand-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD),
          }}
        />
        <LenisProvider>
          <PreloaderProvider>
            <CustomCursor />
            <GrainOverlay />
            <Preloader />
            <Navbar />
            {children}
          </PreloaderProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
