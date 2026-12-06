/**
 * PLACEHOLDER REVIEWS — Cabillo Akola
 * -----------------------------------
 * Replace these 8 placeholder entries with verified customer reviews
 * from Justdial / Google Maps when ready. First names only.
 */

export interface ReviewItem {
  readonly id: string;
  readonly name: string;
  readonly service: string;
  readonly rating: number;
  readonly quote: string;
}

export const PLACEHOLDER_REVIEWS: readonly ReviewItem[] = [
  {
    id: "rev-1",
    name: "Pranali",
    service: "Haircut & Styling",
    rating: 5,
    quote:
      "First time someone actually listened before picking up the scissors. My layers settled so nicely even after washing at home.",
  },
  {
    id: "rev-2",
    name: "Rohan",
    service: "Haircut & Beard",
    rating: 4,
    quote:
      "Gorakshan Road pe sabse clean setup hai. Blades aur towels fresh rehte hain, aur fade bilkul neat aata hai.",
  },
  {
    id: "rev-3",
    name: "Sneha",
    service: "Facial & Skin Care",
    rating: 5,
    quote:
      "No pushy selling at all. I asked for an expensive facial and they honestly suggested a basic cleanup instead. Skin felt so calm.",
  },
  {
    id: "rev-4",
    name: "Aditya",
    service: "Family Visit",
    rating: 4,
    quote:
      "Brought my dad and younger brother together on a Sunday morning. Both left happy and nobody had to wait awkwardly.",
  },
  {
    id: "rev-5",
    name: "Megha",
    service: "Hair Colour",
    rating: 4,
    quote:
      "Warm brown colour looks natural in sunlight and didn't dry my ends out. Proper consultation before mixing.",
  },
  {
    id: "rev-6",
    name: "Kunal",
    service: "Hair Spa & Cut",
    rating: 5,
    quote:
      "Staff ka behaviour bahut polite hai. Bina rush kiye aaram se cut aur head massage kiya.",
  },
  {
    id: "rev-7",
    name: "Vaishali",
    service: "Waxing & Manicure",
    rating: 4,
    quote:
      "Super hygienic waxing room and gentle hands. Easily the most comfortable salon experience I've had in Akola.",
  },
  {
    id: "rev-8",
    name: "Saurabh",
    service: "Hair Rebonding",
    rating: 4,
    quote:
      "Did my sister's rebonding here before a family wedding. Smooth finish, neat ambience, and clear pricing from the start.",
  },
] as const;
