import {
  Bricolage_Grotesque,
  Instrument_Serif,
  DM_Sans,
  Tiro_Devanagari_Hindi,
} from "next/font/google";

export const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  preload: true,
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
  preload: true,
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: true,
});

export const tiroDevanagariHindi = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  style: ["normal"],
  variable: "--font-tiro-hindi",
  display: "swap",
  preload: true,
});

export const fontVariables = [
  bricolageGrotesque.variable,
  instrumentSerif.variable,
  dmSans.variable,
  tiroDevanagariHindi.variable,
].join(" ");
