"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePreloader } from "@/components/global/PreloaderContext";
import { SITE_INFO } from "@/data/site";
import { CABILLO_EASE } from "@/lib/motion";

const LETTERS = SITE_INFO.brandName.split("");

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const { preloaderDone, markRevealed, markDone } = usePreloader();
  const [isWiping, setIsWiping] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      const revealTimer = window.setTimeout(() => {
        setIsWiping(true);
        markRevealed();
      }, 120);
      const doneTimer = window.setTimeout(() => {
        markDone();
      }, 320);

      return () => {
        window.clearTimeout(revealTimer);
        window.clearTimeout(doneTimer);
      };
    }

    // 1.8s total timeline:
    // 0.00s - 1.25s: CABILLO letter stagger + subtitle + Hindi name
    // 1.28s - 1.80s: Full red panel wipes upward to reveal the hero
    const wipeTimer = window.setTimeout(() => {
      setIsWiping(true);
      markRevealed();
    }, 1280);

    const completeTimer = window.setTimeout(() => {
      markDone();
    }, 1820);

    return () => {
      window.clearTimeout(wipeTimer);
      window.clearTimeout(completeTimer);
    };
  }, [prefersReduced, markRevealed, markDone]);

  return (
    <AnimatePresence>
      {!preloaderDone && (
        <motion.div
          key="cabillo-preloader"
          aria-hidden="true"
          initial={{ y: "0%" }}
          animate={isWiping ? { y: "-100%" } : { y: "0%" }}
          exit={{ y: "-100%" }}
          transition={
            prefersReduced
              ? { duration: 0.2, ease: "linear" }
              : { duration: 0.52, ease: [0.76, 0, 0.24, 1] }
          }
          className={`section-red fixed inset-0 z-[80] flex flex-col items-center justify-center px-6 select-none ${
            isWiping ? "pointer-events-none" : ""
          }`}
        >
          {/* Subtle matching film-grain texture over the preloader panel */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
            <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
              <filter id="cabillo-preloader-grain">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.82"
                  numOctaves="3"
                  stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <rect
                width="100%"
                height="100%"
                filter="url(#cabillo-preloader-grain)"
              />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* CABILLO letter-by-letter masked reveal */}
            <div className="cabillo-display cabillo-signboard flex items-baseline text-[clamp(3.25rem,14vw,8.75rem)] tracking-[-0.04em]">
              {LETTERS.map((letter, idx) => (
                <span
                  key={`${letter}-${idx}`}
                  className="inline-block overflow-hidden pr-[0.06em] pb-[0.14em] -mr-[0.06em] -mb-[0.14em]"
                >
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? { y: "0%" } : { y: "115%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: prefersReduced ? 0.01 : 0.48,
                      delay: prefersReduced ? 0 : 0.06 + idx * 0.055,
                      ease: CABILLO_EASE,
                    }}
                  >
                    {letter}
                  </motion.span>
                </span>
              ))}
            </div>

            {/* Subtitle fade-in */}
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0.01 : 0.4,
                delay: prefersReduced ? 0 : 0.56,
                ease: CABILLO_EASE,
              }}
              className="mt-3 font-sans text-xs font-medium tracking-[0.26em] text-brand-cream/95 uppercase sm:text-sm"
            >
              The Unisex Salon
            </motion.p>

            {/* Hindi/Marathi name fade-in */}
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0.01 : 0.4,
                delay: prefersReduced ? 0 : 0.78,
                ease: CABILLO_EASE,
              }}
              className="cabillo-hindi mt-2 text-lg text-brand-cream sm:text-xl"
            >
              {SITE_INFO.hindiName}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
