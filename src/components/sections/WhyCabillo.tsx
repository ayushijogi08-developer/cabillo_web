"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CABILLO_EASE, REPLAY_VIEWPORT } from "@/lib/motion";

interface WhyPoint {
  readonly number: string;
  readonly title: string;
  readonly line: string;
  readonly renderIcon: (reduced: boolean) => ReactNode;
}

function DrawPath({
  d,
  delay = 0,
  reduced,
}: {
  d: string;
  delay?: number;
  reduced: boolean;
}) {
  return (
    <motion.path
      d={d}
      initial={
        reduced
          ? { pathLength: 1, opacity: 1 }
          : { pathLength: 0, opacity: 0.2 }
      }
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={REPLAY_VIEWPORT}
      transition={{
        duration: reduced ? 0.01 : 0.85,
        delay: reduced ? 0 : delay,
        ease: CABILLO_EASE,
      }}
    />
  );
}

function DrawCircle({
  cx,
  cy,
  r,
  delay = 0,
  reduced,
}: {
  cx: number;
  cy: number;
  r: number;
  delay?: number;
  reduced: boolean;
}) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      initial={
        reduced
          ? { pathLength: 1, opacity: 1 }
          : { pathLength: 0, opacity: 0.2 }
      }
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={REPLAY_VIEWPORT}
      transition={{
        duration: reduced ? 0.01 : 0.75,
        delay: reduced ? 0 : delay,
        ease: CABILLO_EASE,
      }}
    />
  );
}

const WHY_POINTS: readonly WhyPoint[] = [
  {
    number: "01",
    title: "Hygiene first",
    line: "Fresh disposable blades, UV-sanitised combs, and clean towels at every chair.",
    renderIcon: (reduced) => (
      <svg
        width="38"
        height="38"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <DrawPath
          d="M18 4.5 29 8.75v8.25c0 6.8-4.65 11.75-11 14.25C11.65 28.75 7 23.8 7 17V8.75L18 4.5Z"
          reduced={reduced}
        />
        <DrawPath
          d="M13.25 18.25 16.5 21.5 23 14.5"
          delay={0.22}
          reduced={reduced}
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Unisex, family friendly",
    line: "Dedicated comfort for kids, parents, brides, and grooms without awkward waits.",
    renderIcon: (reduced) => (
      <svg
        width="38"
        height="38"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <DrawCircle cx={13} cy={12} r={4} reduced={reduced} />
        <DrawPath
          d="M5.5 28.5c0-4.2 3.35-7.25 7.5-7.25s7.5 3.05 7.5 7.25"
          delay={0.14}
          reduced={reduced}
        />
        <DrawCircle cx={24.5} cy={13.5} r={3.25} delay={0.2} reduced={reduced} />
        <DrawPath
          d="M21.75 21.75c3.85.35 6.75 3.1 6.75 6.75"
          delay={0.28}
          reduced={reduced}
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Trained stylists",
    line: "Senior cutters and skin hands who consult first instead of rushing through a slot.",
    renderIcon: (reduced) => (
      <svg
        width="38"
        height="38"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <DrawCircle cx={9.5} cy={10} r={3.75} reduced={reduced} />
        <DrawCircle cx={9.5} cy={26} r={3.75} delay={0.12} reduced={reduced} />
        <DrawPath d="M29.5 7.5 12.25 23.35" delay={0.18} reduced={reduced} />
        <DrawPath d="M21.5 21.25 29.5 28.5" delay={0.24} reduced={reduced} />
        <DrawPath d="M12.25 12.65 18 18" delay={0.28} reduced={reduced} />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Quality products",
    line: "Sealed salon-grade colour, keratin, and skin formulas — never loose refills.",
    renderIcon: (reduced) => (
      <svg
        width="38"
        height="38"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <DrawPath
          d="M14.5 6.5h7v4l4.25 6.1a4 4 0 0 1 .75 2.33V27.5a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-8.57a4 4 0 0 1 .75-2.33L14.5 10.5v-4Z"
          reduced={reduced}
        />
        <DrawPath d="M13 6.5h10" delay={0.18} reduced={reduced} />
        <DrawPath d="M10.5 20.5h15" delay={0.26} reduced={reduced} />
      </svg>
    ),
  },
] as const;

export function WhyCabillo() {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      id="why-cabillo"
      className="section-red relative overflow-hidden py-12 sm:py-20 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-[88px] lg:pb-8"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-3 border-b border-brand-cream/25 pb-5 sm:mb-8 sm:gap-6 sm:pb-8 lg:mb-8 lg:pb-6 lg:flex-row lg:items-end">
          <div>
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.6, ease: CABILLO_EASE }}
              className="mb-3 font-sans text-xs font-semibold tracking-[0.2em] text-brand-cream uppercase"
            >
              Why Cabillo · Gorakshan Road
            </motion.p>

            <motion.h2
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.68, ease: CABILLO_EASE }}
              className="cabillo-display text-[clamp(2.4rem,min(4.4vw,7.5svh),4rem)] leading-[0.96]"
            >
              Why Akola comes{" "}
              <span className="cabillo-serif-accent font-normal">back.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.62, delay: 0.08, ease: CABILLO_EASE }}
            className="max-w-sm font-sans text-sm leading-relaxed text-brand-cream/90"
          >
            Four steady promises we&apos;ve kept since day one in 2019 — no
            shortcuts, no hard sell.
          </motion.p>
        </div>

        {/* Staggered Two-Column Layout */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:gap-x-12 sm:gap-y-10 md:grid-cols-2 lg:gap-x-16 lg:gap-y-8">
          {WHY_POINTS.map((point, index) => {
            const isRightColumn = index % 2 === 1;

            return (
              <motion.article
                key={point.number}
                initial={
                  prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REPLAY_VIEWPORT}
                transition={{
                  duration: 0.65,
                  delay: prefersReduced ? 0 : index * 0.08,
                  ease: CABILLO_EASE,
                }}
                className={`flex flex-col border-t border-brand-cream/25 pt-4 sm:pt-8 lg:pt-4 ${
                  isRightColumn ? "md:translate-y-6 lg:translate-y-0" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="text-brand-white">
                    {point.renderIcon(prefersReduced)}
                  </div>
                  <span className="font-sans text-xs font-semibold tracking-[0.18em] text-brand-cream/90">
                    {point.number}
                  </span>
                </div>

                <h3 className="cabillo-display mt-3 text-[1.15rem] sm:mt-6 sm:text-[clamp(1.6rem,min(2.6vw,5svh),2.3rem)] lg:mt-3 leading-[1.04]">
                  {point.title}
                </h3>

                <p className="mt-2 max-w-md font-sans text-[13px] leading-snug text-brand-cream/90 sm:mt-3 sm:text-base sm:leading-relaxed">
                  {point.line}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Breathing room for staggered right column */}
        <div className="hidden h-10 md:block lg:hidden" aria-hidden="true" />
      </div>
    </section>
  );
}
