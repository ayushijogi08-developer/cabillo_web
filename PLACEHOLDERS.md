# Cabillo Website — Placeholders Inventory

Every temporary asset, number, text block, and schema field used across the site is listed below so nothing is missed when swapping in Cabillo's real Akola details.

---

## 1. Photographs (`src/data/images.ts`)
All images across the entire site are routed through `SALON_IMAGES` in [`src/data/images.ts`](src/data/images.ts) pointing to local placeholder files in `/public/placeholders/`. Replace those files or paths and `alt` descriptions for these 12 keys:

| Key | Current Use | Replace With |
| --- | --- | --- |
| `heroInterior` | About tall frame, Gallery frame 09, OG/JSON-LD image | Wide shot of Cabillo's Gorakshan Road salon interior |
| `heroCraft` | Hero arch portrait, Service 01, Gallery frame 01, Before/After 02 (before) | Portrait of lead stylist cutting hair at Cabillo |
| `womenCutBlowout` | Service 03, Before/After 02 (after), Gallery frame 05, Look 01 | Women's haircut / blowout result |
| `colorBar` | Service 02, Before/After 01 (after), Gallery frame 02, Look 03 | Hair colour finish in natural light |
| `menCutGrooming` | Hero floating frame 01, Gallery frame 07 | Men's everyday scissor / clipper cut |
| `beardDetailing` | Before/After 03 (after), Gallery frame 03, Look 02 | Men's fade and beard line-up |
| `skinFacialCare` | Hero floating frame 02, Service 05, Gallery frame 04 | Facial & skin treatment room / session |
| `hairWashSpa` | Service 06, Gallery frame 08 | Hair wash / spa / waxing care station |
| `salonStations` | Service 08 | Clean salon stations / pedicure area |
| `groomingChair` | Before/After 03 (before) | Grooming chair before-cut shot |
| `bridalHairFinish` | Service 07, Gallery frame 06, Look 04 | Occasion / bridal hair finish |
| `blowdryTexture` | About overlapping frame, Service 04, Before/After 01 (before), Look 05 | Before-colour / rebonding / blowdry finish |

> **Note on Before/After Pairs:** [`src/data/transformations.ts`](src/data/transformations.ts) currently pairs existing keys from `SALON_IMAGES`. When you have true Before/After client photos, add dedicated keys (e.g. `ba1Before`, `ba1After`) in `src/data/images.ts` and update `BEFORE_AFTER_PAIRS`.

---

## 2. Phone, WhatsApp, Address, Hours & Domain (`src/data/site.ts` & `src/app/layout.tsx`)
Update `SITE_INFO` in [`src/data/site.ts`](src/data/site.ts):

- `displayPhone`: `"+91 99999 99999"` — displayed in Booking & `LocalBusiness` JSON-LD `telephone`.
- `whatsappPhone`: `"919999999999"` — used by Navbar `"Book on WhatsApp"`, Services `"Book this"`, and Booking form submission.
- `whatsappHref`: `"https://wa.me/919999999999?..."` — default WhatsApp booking link in Navbar.
- `openingHoursDisplay`: `"10:00 AM – 9:00 PM · Walk-ins & Bookings"` — displayed in Booking section.
- `openingHoursSchema`: `"Mo-Su 10:00-21:00"` — used in `LocalBusiness` JSON-LD (`src/app/layout.tsx`). Adjust days/hours if Cabillo has a weekly off day (e.g. closed Tuesday).
- `streetAddress`: `"Gorakshan Road (Add exact shop/building number)"` — add exact shop number and nearby landmark.
- `postalCode`: `"444004"` — confirm exact PIN code for your Gorakshan Road block.
- `siteUrl`: `"https://cabillosalon.in"` — update to your final production domain for `metadataBase`, canonical URL, Open Graph, and JSON-LD.
- `googleMapsUrl` / `MAP_QUERY` (in [`src/components/sections/Contact.tsx`](src/components/sections/Contact.tsx)): swap with Cabillo's exact Google Maps place name, coordinates, or share link so the embedded map pin points directly to the salon.
- `instagramHandle` / `instagramUrl`: `"@cabillo.akola"` — replace with Cabillo's verified Instagram handle and profile URL.
- `justdialRating` / `ratingCount`: `"4.2"` and `"50"` (in [`src/app/layout.tsx`](src/app/layout.tsx)) — update as verified review counts grow.

---

## 3. Owner Note (`src/components/sections/OwnerNote.tsx`)
- Replace the placeholder quote and `"— [Founder Name, Cabillo Akola]"` attribution inside [`src/components/sections/OwnerNote.tsx`](src/components/sections/OwnerNote.tsx).

---

## 4. Service Prices & Rate Card (`src/data/services.ts` & `src/data/pricing.ts`)
- All 8 services (`01` Haircut & Styling through `08` Pedicure) in [`src/data/services.ts`](src/data/services.ts) have `price: null`, which displays `"See the rate card below"`.
- Add starting rates (e.g. `price: "₹350 onwards"`) per service whenever ready to publish per-row prices there.
- `PRICE_LIST` in [`src/data/pricing.ts`](src/data/pricing.ts) contains placeholder starting rates (`₹... onwards`) across `Hair`, `Skin`, and `Nails & Waxing` for the Pricing rate card section. Replace every `price` value with Cabillo's real rates.

---

## 5. Customer Reviews (`src/data/reviews.ts`)
- `PLACEHOLDER_REVIEWS` in [`src/data/reviews.ts`](src/data/reviews.ts) contains 8 placeholder reviews (`rev-1` through `rev-8`) with first names only. Replace them with verified Justdial / Google customer reviews.

---

## 6. Gallery Captions & Lookbook Titles (`src/data/transformations.ts`)
- Update `BEFORE_AFTER_PAIRS`, `GALLERY_ITEMS` captions/categories, and `PROUD_LOOKS` titles/details in [`src/data/transformations.ts`](src/data/transformations.ts) to match the real salon photos you upload.
