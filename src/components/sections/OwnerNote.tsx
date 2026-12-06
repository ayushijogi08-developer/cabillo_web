"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CABILLO_EASE, REPLAY_VIEWPORT } from "@/lib/motion";

/**
 * PLACEHOLDER COMPONENT — Owner Note
 * ----------------------------------
 * Replace the quote text and attribution below with the Cabillo owner's
 * real words, name, and role when ready. Do not invent a name.
 */
export function OwnerNote() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.aside
      aria-label="Owner's note placeholder"
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REPLAY_VIEWPORT}
      transition={{ duration: 0.65, delay: 0.15, ease: CABILLO_EASE }}
      className="mt-5 border-l-2 border-brand-champagne pl-4 lg:mt-4 lg:[@media(max-height:700px)]:mt-3"
    >
      <p className="font-sans text-xs font-semibold tracking-[0.16em] text-brand-maroon/80 uppercase">
        From the chair — Owner&apos;s Note
      </p>
      <p className="mt-1.5 font-serif text-base italic leading-snug text-brand-ink/85 sm:text-lg">
        &ldquo;[Owner&apos;s note placeholder — add a short personal line from
        the founder about starting Cabillo on Gorakshan Road in 2019.]&rdquo;
      </p>
      <p className="mt-2 font-sans text-xs font-medium tracking-[0.06em] text-brand-maroon/70">
        — [Founder Name, Cabillo Akola]
      </p>
    </motion.aside>
  );
}
