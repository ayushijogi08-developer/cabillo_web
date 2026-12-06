"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { SalonImage } from "@/components/ui/SalonImage";
import { StarIcon } from "@/components/ui/Icons";
import { OwnerNote } from "@/components/sections/OwnerNote";
import { CABILLO_EASE, REPLAY_VIEWPORT, TALL_REPLAY_VIEWPORT } from "@/lib/motion";

interface CounterItem {
  readonly id: string;
  readonly startValue: number;
  readonly targetValue: number;
  readonly decimals?: number;
  readonly suffix?: string;
  readonly showStar?: boolean;
  readonly label: string;
}

const ABOUT_COUNTERS: readonly CounterItem[] = [
  {
    id: "established",
    startValue: 1995,
    targetValue: 2019,
    label: "Established",
  },
  {
    id: "rating",
    startValue: 0,
    targetValue: 4.2,
    decimals: 1,
    showStar: true,
    label: "Rated",
  },
  {
    id: "reviews",
    startValue: 0,
    targetValue: 50,
    suffix: "+",
    label: "Happy reviews",
  },
  {
    id: "services",
    startValue: 0,
    targetValue: 8,
    suffix: "+",
    label: "Services",
  },
] as const;

function AnimatedStat({
  item,
  index,
}: {
  item: CounterItem;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(ref, REPLAY_VIEWPORT);

  const count = useMotionValue(
    prefersReduced ? item.targetValue : item.startValue
  );
  const [displayValue, setDisplayValue] = useState<string>(
    prefersReduced
      ? item.targetValue.toFixed(item.decimals ?? 0)
      : item.startValue.toFixed(item.decimals ?? 0)
  );

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(item.targetValue.toFixed(item.decimals ?? 0));
      return;
    }

    if (isInView) {
      count.set(item.startValue);
      const controls = animate(count, item.targetValue, {
        duration: 0.95,
        delay: index * 0.08,
        ease: CABILLO_EASE,
        onUpdate: (latest) => {
          setDisplayValue(latest.toFixed(item.decimals ?? 0));
        },
      });
      return () => controls.stop();
    } else {
      count.set(item.startValue);
      setDisplayValue(item.startValue.toFixed(item.decimals ?? 0));
    }
  }, [isInView, prefersReduced, count, item, index]);

  return (
    <div ref={ref} className="flex flex-col py-4 sm:py-2 lg:py-1">
      <div className="flex items-center gap-1.5">
        <span className="cabillo-display text-[clamp(2rem,min(3.4vw,6svh),3rem)] leading-none text-brand-ink tabular-nums">
          {displayValue}
          {item.suffix ?? ""}
        </span>
        {item.showStar && (
          <StarIcon className="h-6 w-6 fill-brand-champagne text-brand-champagne sm:h-7 sm:w-7" />
        )}
      </div>
      <span className="mt-1.5 font-sans text-xs font-medium tracking-[0.14em] text-brand-maroon uppercase">
        {item.label}
      </span>
    </div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Slight opposite vertical parallax on the two overlapping photos
  const tallPhotoY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [26, -30]
  );
  const smallPhotoY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-24, 34]
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-cream relative flex overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-14 lg:min-h-[100svh] lg:items-center lg:pt-[92px] lg:pb-8 lg:[@media(max-height:700px)]:pt-[84px] lg:[@media(max-height:700px)]:pb-4"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Main Grid */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline + Hand-Drawn Scribble + Warm Local Copy + OwnerNote */}
          <div className="lg:col-span-7 lg:pr-6">
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.6, ease: CABILLO_EASE }}
              className="mb-3 font-sans text-xs font-semibold tracking-[0.2em] text-brand-maroon uppercase"
            >
              Gorakshan Road, Akola · Since 2019
            </motion.p>

            <div className="relative inline-block">
              <motion.h2
                initial={
                  prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REPLAY_VIEWPORT}
                transition={{ duration: 0.68, ease: CABILLO_EASE }}
                className="cabillo-display text-[clamp(2.25rem,min(4.3vw,7.2svh),4rem)] leading-[1] text-brand-ink"
              >
                Akola&apos;s{" "}
                <span className="cabillo-serif-accent font-normal text-brand-red">
                  family
                </span>{" "}
                salon,
                <br className="hidden lg:block" /> since 2019.
              </motion.h2>

              {/* Hand-drawn style SVG scribble underline animating via stroke-dashoffset */}
              <svg
                viewBox="0 0 320 28"
                fill="none"
                aria-hidden="true"
                className="mt-1 h-4 w-48 text-brand-red sm:w-56 lg:h-4 lg:w-60"
              >
                <motion.path
                  d="M4 17.5C68 8.5 148 5.5 232 10.5C272 13 298 12 315 8.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="340"
                  initial={
                    prefersReduced
                      ? { strokeDashoffset: 0, opacity: 1 }
                      : { strokeDashoffset: 340, opacity: 0.3 }
                  }
                  whileInView={{ strokeDashoffset: 0, opacity: 1 }}
                  viewport={REPLAY_VIEWPORT}
                  transition={{
                    duration: prefersReduced ? 0.01 : 0.9,
                    delay: prefersReduced ? 0 : 0.15,
                    ease: CABILLO_EASE,
                  }}
                />
                <motion.path
                  d="M34 23.5C110 17.5 198 15.5 274 20.5"
                  stroke="#C8A267"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeDasharray="260"
                  initial={
                    prefersReduced
                      ? { strokeDashoffset: 0, opacity: 1 }
                      : { strokeDashoffset: 260, opacity: 0 }
                  }
                  whileInView={{ strokeDashoffset: 0, opacity: 1 }}
                  viewport={REPLAY_VIEWPORT}
                  transition={{
                    duration: prefersReduced ? 0.01 : 0.75,
                    delay: prefersReduced ? 0 : 0.35,
                    ease: CABILLO_EASE,
                  }}
                />
              </svg>
            </div>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{
                duration: 0.65,
                delay: 0.12,
                ease: CABILLO_EASE,
              }}
              className="mt-4 space-y-3 font-sans text-base leading-relaxed text-brand-ink/85 lg:mt-5 lg:text-[0.95rem] lg:leading-[1.6] xl:text-base lg:[@media(max-height:700px)]:mt-3 lg:[@media(max-height:700px)]:space-y-2 lg:[@media(max-height:700px)]:text-[0.875rem] lg:[@media(max-height:700px)]:leading-[1.5]"
            >
              <p>
                One chair for your dad&apos;s monthly trim, the next for a
                bridal clean-up or your teenager&apos;s first proper cut. On
                Gorakshan Road, whole Akola families walk in knowing everyone is
                looked after under one roof — bina kisi show-off ke.
              </p>
              <p>
                Freshly sanitised tools, crisp towels, and honest advice before
                a single scissor moves. If your hair only needs a clean trim and
                good oiling instead of an expensive chemical sitting,
                we&apos;ll tell you straight — no upselling, ever.
              </p>
            </motion.div>

            <OwnerNote />
          </div>

          {/* Right Column: Two Overlapping Photos with Clip-Path Wipe + Opposite Parallax */}
          <div className="relative mx-auto w-full max-w-[540px] pb-6 sm:pb-10 lg:col-span-5 lg:mx-0 lg:ml-auto lg:max-w-none lg:pb-6 lg:pl-4">
            {/* Tall Primary Photo */}
            <motion.div
              style={{ y: tallPhotoY }}
              className="ml-auto aspect-[3/4] w-[84%] sm:w-[78%] lg:w-[min(82%,46svh)]"
            >
              <motion.div
                initial={
                  prefersReduced ? false : { y: 32, scale: 0.96 }
                }
                whileInView={{ y: 0, scale: 1 }}
                viewport={TALL_REPLAY_VIEWPORT}
                transition={{
                  duration: prefersReduced ? 0.01 : 0.85,
                  ease: CABILLO_EASE,
                }}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[14px] border border-brand-ink/15"
              >
                <SalonImage
                  image="heroInterior"
                  fill
                  sizes="(max-width: 768px) 84vw, (max-width: 1280px) 44vw, 520px"
                  containerClassName="aspect-[3/4] h-full w-full"
                  className="h-full w-full"
                />
              </motion.div>
            </motion.div>

            {/* Small Offset Overlapping Photo (Opposite Parallax) */}
            <motion.div
              style={{ y: smallPhotoY }}
              className="absolute bottom-0 left-0 z-10 aspect-[4/5] w-[52%] sm:w-[46%] lg:left-2 lg:w-[48%]"
            >
              <motion.div
                initial={
                  prefersReduced ? false : { x: -20, y: 24, scale: 0.96 }
                }
                whileInView={{ x: 0, y: 0, scale: 1 }}
                viewport={TALL_REPLAY_VIEWPORT}
                transition={{
                  duration: prefersReduced ? 0.01 : 0.8,
                  delay: prefersReduced ? 0 : 0.12,
                  ease: CABILLO_EASE,
                }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border-4 border-brand-cream bg-brand-maroon"
              >
                <SalonImage
                  image="blowdryTexture"
                  fill
                  sizes="(max-width: 768px) 52vw, (max-width: 1280px) 26vw, 310px"
                  containerClassName="aspect-[4/5] h-full w-full"
                  className="h-full w-full"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Animated Counters Row with Drawing Divider Lines */}
        <div className="mt-6 pt-2 sm:mt-10 lg:mt-6 lg:pt-0 lg:[@media(max-height:700px)]:mt-3">
          {/* Top Horizontal Divider that draws left-to-right */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.75, ease: CABILLO_EASE }}
            className="mb-4 h-px w-full origin-left bg-brand-ink/20 lg:mb-3"
          />

          <div className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-4 md:gap-0">
            {ABOUT_COUNTERS.map((item, idx) => (
              <div
                key={item.id}
                className="relative flex flex-col justify-between md:px-6 md:first:pl-0 md:last:pr-0"
              >
                {/* Vertical Divider on md+ that draws top-to-bottom */}
                {idx > 0 && (
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={REPLAY_VIEWPORT}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.08,
                      ease: CABILLO_EASE,
                    }}
                    className="absolute top-1 bottom-1 left-0 hidden w-px origin-top bg-brand-ink/18 md:block"
                  />
                )}

                {/* Mobile Horizontal Divider between row 1 and row 2 */}
                {idx >= 2 && (
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={REPLAY_VIEWPORT}
                    transition={{
                      duration: 0.6,
                      delay: 0.1,
                      ease: CABILLO_EASE,
                    }}
                    className="mb-2 h-px w-full origin-left bg-brand-ink/15 md:hidden"
                  />
                )}

                <AnimatedStat item={item} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
