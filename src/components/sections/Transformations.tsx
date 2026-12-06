"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  BEFORE_AFTER_PAIRS,
  GALLERY_ITEMS,
  PROUD_LOOKS,
} from "@/data/transformations";
import { BeforeAfterSlider } from "@/components/sections/transformations/BeforeAfterSlider";
import { LookbookGallery } from "@/components/sections/transformations/LookbookGallery";
import { LooksScrollStrip } from "@/components/sections/transformations/LooksScrollStrip";
import { CABILLO_EASE, REPLAY_VIEWPORT } from "@/lib/motion";

export function Transformations() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="gallery"
      className="section-cream relative pt-24 sm:pt-28 lg:pt-[92px]"
    >
      {/* Part 1: Before / After Draggable Sliders */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-brand-ink/12 pb-5 lg:mb-6 lg:flex-row lg:items-end">
          <div>
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.6, ease: CABILLO_EASE }}
              className="mb-3 font-sans text-xs font-semibold tracking-[0.2em] text-brand-maroon uppercase"
            >
              Transformations · Real Chair Work
            </motion.p>

            <motion.h2
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.68, ease: CABILLO_EASE }}
              className="cabillo-display text-[clamp(2.4rem,min(4.4vw,7.5svh),4rem)] leading-[0.96] text-brand-ink"
            >
              Walk in tired. Walk out{" "}
              <span className="cabillo-serif-accent font-normal text-brand-red">
                settled.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.62, delay: 0.08, ease: CABILLO_EASE }}
            className="max-w-sm font-sans text-sm leading-relaxed text-brand-ink/75"
          >
            Drag the red handle across each frame to compare before-and-after
            cut, colour, and finish.
          </motion.p>
        </div>

        <BeforeAfterSlider pairs={BEFORE_AFTER_PAIRS} />
      </div>

      {/* Part 2: 9-Image Mixed-Aspect Masonry Gallery + Lightbox */}
      <div className="mx-auto mt-10 max-w-[1440px] px-5 pb-4 sm:mt-20 sm:px-8 sm:pb-12 lg:mt-12 lg:px-12 lg:pb-6">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end sm:gap-4">
          <div>
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.6, ease: CABILLO_EASE }}
              className="mb-2 font-sans text-xs font-semibold tracking-[0.2em] text-brand-maroon uppercase"
            >
              Gallery · 09 Frames
            </motion.p>
            <motion.h3
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.6, ease: CABILLO_EASE }}
              className="cabillo-display text-[clamp(2rem,4vw,3.35rem)] leading-[1] text-brand-ink"
            >
              Inside the{" "}
              <span className="cabillo-serif-accent font-normal text-brand-red">
                salon
              </span>
            </motion.h3>
          </div>

          <p className="font-sans text-xs font-medium tracking-[0.12em] text-brand-maroon/80 uppercase">
            <span className="sm:hidden">Tap any frame to open</span>
            <span className="hidden sm:inline">Click any frame to open</span>
          </p>
        </div>

        <LookbookGallery items={GALLERY_ITEMS} />
      </div>

      {/* Part 3: GSAP Pinned Horizontal Strip (Desktop) + Native Snap Carousel (Mobile) */}
      <LooksScrollStrip looks={PROUD_LOOKS} />
    </section>
  );
}
