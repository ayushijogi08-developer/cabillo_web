"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { PLACEHOLDER_REVIEWS, type ReviewItem } from "@/data/reviews";
import { StarIcon } from "@/components/ui/Icons";
import { AutoScrollRow } from "@/components/ui/AutoScrollRow";
import { CABILLO_EASE, REPLAY_VIEWPORT } from "@/lib/motion";

const STAR_PATH =
  "M12 3.25 14.65 8.6l5.9.86-4.27 4.16 1 5.88L12 16.72l-5.28 2.78 1-5.88L3.45 9.46l5.9-.86L12 3.25Z";

function AnimatedRatingStars({ reduced }: { reduced: boolean }) {
  const starFills = [100, 100, 100, 100, 35];
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, REPLAY_VIEWPORT);

  return (
    <div
      ref={wrapRef}
      className="flex items-center gap-1.5 sm:gap-2"
      aria-label="4.2 out of 5 stars"
    >
      {starFills.map((fillPercent, idx) => {
        const rightInset = 100 - fillPercent;
        return (
          <div key={idx} className="relative h-7 w-7 sm:h-8 sm:w-8">
            {/* Outline Star */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-full w-full text-brand-red/35"
            >
              <path d={STAR_PATH} />
            </svg>

            {/* Sequential Animated Fill */}
            <motion.svg
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              initial={false}
              animate={{
                clipPath:
                  inView || reduced
                    ? `inset(0 ${rightInset}% 0 0)`
                    : "inset(0 100% 0 0)",
              }}
              transition={{
                duration: reduced ? 0.01 : 0.6,
                delay: reduced ? 0 : 0.08 + idx * 0.09,
                ease: CABILLO_EASE,
              }}
              className="absolute inset-0 h-full w-full text-brand-red"
            >
              <path d={STAR_PATH} />
            </motion.svg>
          </div>
        );
      })}
    </div>
  );
}

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="flex w-[290px] shrink-0 flex-col justify-between rounded-[14px] border border-brand-ink/15 bg-brand-white p-5 sm:w-[340px] lg:w-[360px] lg:[@media(max-height:700px)]:p-4">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div
            className="flex items-center gap-1"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon
                key={i}
                className={`h-3.5 w-3.5 ${
                  i < review.rating
                    ? "fill-brand-red text-brand-red"
                    : "text-brand-ink/20"
                }`}
              />
            ))}
          </div>
          <span className="font-sans text-[11px] font-medium tracking-[0.12em] text-brand-maroon/75 uppercase">
            {review.service}
          </span>
        </div>

        <p className="mt-3 font-sans text-sm leading-relaxed text-brand-ink/90 lg:[@media(max-height:700px)]:mt-2 lg:[@media(max-height:700px)]:text-[13px] lg:[@media(max-height:700px)]:leading-snug">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-brand-ink/10 pt-3 lg:[@media(max-height:700px)]:mt-3 lg:[@media(max-height:700px)]:pt-2">
        <span className="font-display text-base font-bold tracking-[-0.02em] text-brand-ink">
          {review.name}
        </span>
        <span className="font-sans text-[11px] tracking-[0.12em] text-brand-ink/55 uppercase">
          Akola
        </span>
      </div>
    </article>
  );
}

export function Reviews() {
  const prefersReduced = useReducedMotion() ?? false;

  const rowOne = PLACEHOLDER_REVIEWS.slice(0, 4);
  const rowTwo = PLACEHOLDER_REVIEWS.slice(4, 8);

  return (
    <section
      id="reviews"
      className="section-cream relative flex flex-col justify-center overflow-hidden py-24 sm:py-28 lg:min-h-[100svh] lg:pt-[92px] lg:pb-8 lg:[@media(max-height:700px)]:pt-[84px] lg:[@media(max-height:700px)]:pb-5"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Big 4.2 + Five Sequential Stars Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-brand-ink/15 pb-8 lg:flex-row lg:items-end lg:pb-5 lg:[@media(max-height:700px)]:pb-3">
          <div className="flex flex-wrap items-end gap-6 sm:gap-8">
            <motion.span
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.65, ease: CABILLO_EASE }}
              className="cabillo-display text-[clamp(3.5rem,min(8vw,13svh),6.25rem)] leading-[0.86] text-brand-ink tabular-nums"
            >
              4.2
            </motion.span>

            <div className="pb-1.5">
              <AnimatedRatingStars reduced={prefersReduced} />
              <p className="mt-2.5 font-sans text-xs font-semibold tracking-[0.18em] text-brand-maroon uppercase sm:text-sm">
                Rated on Justdial
              </p>
            </div>
          </div>

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.1, ease: CABILLO_EASE }}
            className="max-w-md"
          >
            <h2 className="cabillo-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.04] text-brand-ink">
              Word around{" "}
              <span className="cabillo-serif-accent font-normal text-brand-red">
                Gorakshan Road.
              </span>
            </h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-brand-ink/75">
              Honest feedback from Akola families, college regulars, and weekend
              walk-ins.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Dual-Direction Auto-Scrolling Testimonial Marquee */}
      <div className="mt-10 space-y-4 sm:mt-12 lg:mt-6 lg:space-y-4 lg:[@media(max-height:700px)]:mt-4 lg:[@media(max-height:700px)]:space-y-3">
        <AutoScrollRow direction="left" speed={32}>
          {rowOne.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </AutoScrollRow>

        <AutoScrollRow direction="right" speed={30}>
          {rowTwo.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </AutoScrollRow>
      </div>
    </section>
  );
}
