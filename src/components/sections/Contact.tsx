"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CABILLO_EASE, REPLAY_VIEWPORT } from "@/lib/motion";
import { SITE_INFO } from "@/data/site";

const MAP_QUERY = encodeURIComponent(`Cabillo Salon, ${SITE_INFO.addressShort}`);
const MAP_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const MAP_DIRECTIONS = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard not available */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="shrink-0 rounded-full border border-brand-ink/20 px-3 py-1 font-sans text-[11px] font-semibold tracking-[0.1em] text-brand-ink/70 uppercase transition-colors hover:border-brand-red hover:text-brand-red"
    >
      {copied ? "Copied ✓" : "Copy"}
    </button>
  );
}

export function Contact() {
  const reduced = useReducedMotion();
  const address = `${SITE_INFO.streetAddress}, Akola ${SITE_INFO.postalCode}`;

  const rows = [
    { label: "Visit", value: address, copy: address },
    { label: "Hours", value: SITE_INFO.openingHoursDisplay },
    { label: "Call / WhatsApp", value: SITE_INFO.displayPhone, copy: SITE_INFO.displayPhone },
  ] as const;

  const reveal = (delay = 0) => ({
    initial: reduced ? { opacity: 1 } : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: REPLAY_VIEWPORT,
    transition: { duration: 0.65, delay, ease: CABILLO_EASE },
  });

  return (
    <section
      id="visit"
      className="section-cream relative overflow-hidden py-14 sm:py-28 lg:py-[clamp(4rem,11svh,8rem)]"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 sm:gap-12 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20 lg:px-12">
        {/* Left: details */}
        <div>
          <motion.p
            {...reveal()}
            className="mb-4 font-sans text-xs font-semibold tracking-[0.2em] text-brand-maroon uppercase"
          >
            Find the salon
          </motion.p>

          <motion.h2
            {...reveal(0.05)}
            className="cabillo-display text-[clamp(2.4rem,5vw,4.5rem)] text-brand-ink"
          >
            Find us on{" "}
            <span className="cabillo-serif-accent text-brand-red">
              Gorakshan Road.
            </span>
          </motion.h2>

          <ul className="mt-6 border-t border-brand-ink/15 sm:mt-9">
            {rows.map((row, i) => (
              <motion.li
                key={row.label}
                {...reveal(0.1 + i * 0.07)}
                className="flex items-start justify-between gap-4 border-b border-brand-ink/15 py-3.5 sm:py-5"
              >
                <div>
                  <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-brand-maroon uppercase">
                    {row.label}
                  </p>
                  <p className="mt-1.5 font-sans text-base leading-relaxed text-brand-ink sm:text-lg">
                    {row.value}
                  </p>
                </div>
                {"copy" in row && (
                  <CopyButton text={row.copy} label={row.label} />
                )}
              </motion.li>
            ))}
          </ul>

          <motion.div {...reveal(0.35)} className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <a
              href={MAP_DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 font-sans text-sm font-semibold text-brand-white transition-colors hover:bg-brand-ink"
            >
              Get Directions <span aria-hidden>↗</span>
            </a>
            <a
              href={`tel:+${SITE_INFO.whatsappPhone}`}
              className="inline-flex items-center gap-2 rounded-full border border-brand-ink/25 px-6 py-3 font-sans text-sm font-semibold text-brand-ink transition-colors hover:border-brand-red hover:text-brand-red"
            >
              Call the salon
            </a>
          </motion.div>
        </div>

        {/* Right: arch-shaped map */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: "inset(10% 0% 0% 0%)" }}
          whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={REPLAY_VIEWPORT}
          transition={{ duration: 0.85, ease: CABILLO_EASE }}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[999px] rounded-b-[14px] border-2 border-brand-red bg-brand-maroon sm:aspect-[5/4] lg:aspect-auto lg:h-[min(600px,72svh)]"
        >
          <iframe
            title="Cabillo Salon location on Google Maps"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="pointer-events-none h-full w-full grayscale"
          />
        </motion.div>
      </div>
    </section>
  );
}
