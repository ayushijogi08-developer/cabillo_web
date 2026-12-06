"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CABILLO_EASE, REPLAY_VIEWPORT } from "@/lib/motion";
import { SITE_INFO } from "@/data/site";
import {
  PRICE_CATEGORIES,
  PRICE_LIST,
  type PriceCategory,
} from "@/data/pricing";

function whatsappLink(message: string) {
  return `https://wa.me/${SITE_INFO.whatsappPhone}?text=${encodeURIComponent(message)}`;
}

export function Pricing() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<PriceCategory>("Hair");

  const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduced ? 0 : 0.06 } },
  };
  const rowVariants = {
    hidden: reduced ? { opacity: 1 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0.01 : 0.5, ease: CABILLO_EASE },
    },
  };

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-brand-white py-14 sm:py-28 lg:pt-[88px] lg:pb-6 lg:[@media(max-height:700px)]:pt-[80px] lg:[@media(max-height:700px)]:pb-4"
    >
      <div className="mx-auto grid max-w-[1440px] gap-6 px-5 sm:gap-12 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-12">
        {/* Left: sticky heading */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.55, ease: CABILLO_EASE }}
            className="mb-4 font-sans text-xs font-semibold tracking-[0.2em] text-brand-maroon uppercase"
          >
            Rate card · Gorakshan Road
          </motion.p>

          <motion.h2
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.7, delay: 0.05, ease: CABILLO_EASE }}
            className="cabillo-display text-[clamp(2.1rem,min(4.4vw,7.5svh),4rem)] text-brand-ink"
          >
            Honest prices,{" "}
            <span className="cabillo-serif-accent text-brand-red">
              no surprises.
            </span>
          </motion.h2>

          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.12, ease: CABILLO_EASE }}
            className="mt-3 max-w-md font-sans text-[0.95rem] leading-snug text-brand-ink/75 sm:mt-5 sm:text-base sm:leading-relaxed"
          >
            Rates are indicative and depend on hair length, texture and the
            products used. You always get a clear estimate at the chair before
            we start.
          </motion.p>

          <motion.a
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.2, ease: CABILLO_EASE }}
            href={whatsappLink("Hi Cabillo, I'd like to know the exact price for my service.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 sm:mt-8 font-sans text-sm font-semibold text-brand-white transition-colors hover:bg-brand-ink"
          >
            Get an exact quote on WhatsApp <span aria-hidden>↗</span>
          </motion.a>
        </div>

        {/* Right: tabs + price list */}
        <div>
          <div
            role="tablist"
            aria-label="Service categories"
            className="inline-flex rounded-full border border-brand-ink/15 bg-brand-cream p-1"
          >
            {PRICE_CATEGORIES.map((cat) => {
              const selected = cat === active;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(cat)}
                  className={`relative rounded-full px-4 py-2 font-sans text-xs font-semibold tracking-[0.1em] uppercase transition-colors sm:px-5 ${
                    selected ? "text-brand-white" : "text-brand-ink/70 hover:text-brand-ink"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="price-tab-pill"
                      className="absolute inset-0 rounded-full bg-brand-red"
                      transition={{ duration: reduced ? 0.01 : 0.4, ease: CABILLO_EASE }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.ul
              key={active}
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={REPLAY_VIEWPORT}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="mt-6 lg:mt-4 border-t border-brand-ink/15"
            >
              {PRICE_LIST[active].map((item) => (
                <motion.li
                  key={item.id}
                  variants={rowVariants}
                  className="border-b border-brand-ink/15"
                >
                  <a
                    href={whatsappLink(`Hi Cabillo, I'd like to book: ${item.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block py-3 sm:py-4 lg:py-2 lg:[@media(max-height:700px)]:py-1"
                  >
                    <span
                      aria-hidden
                      className="absolute top-0 left-0 h-full w-[3px] origin-top scale-y-0 bg-brand-red transition-transform duration-300 group-hover:scale-y-100"
                    />
                    <div className="flex items-baseline gap-3 transition-transform duration-300 group-hover:translate-x-3 sm:gap-4">
                      <span className="cabillo-display text-[1.15rem] leading-none text-brand-ink sm:text-2xl lg:text-[1.7rem] lg:[@media(max-height:700px)]:text-[1.4rem]">
                        {item.name}
                      </span>
                      <span
                        aria-hidden
                        className="mb-1.5 min-w-3 flex-1 border-b border-dotted border-brand-ink/35"
                      />
                      <span className="font-sans text-sm font-semibold whitespace-nowrap text-brand-red tabular-nums sm:text-base">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-1.5 min-h-5 font-sans text-sm text-brand-ink/60 transition-transform duration-300 group-hover:translate-x-3 lg:mt-0.5">
                      {item.note ?? "\u00A0"}
                    </p>
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
