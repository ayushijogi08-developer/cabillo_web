"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import type { LookStripItem } from "@/data/transformations";
import { SalonImage } from "@/components/ui/SalonImage";
import { CABILLO_EASE, REPLAY_VIEWPORT } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function LooksScrollStrip({
  looks,
}: {
  looks: readonly LookStripItem[];
}) {
  const prefersReduced = useReducedMotion();
  const desktopPinRef = useRef<HTMLDivElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const pinEl = desktopPinRef.current;
        const stageEl = desktopStageRef.current;
        const trackEl = desktopTrackRef.current;
        if (!pinEl || !stageEl || !trackEl) return;

        const getScrollDistance = () =>
          Math.max(0, trackEl.scrollWidth - stageEl.clientWidth + 48);

        gsap.to(trackEl, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            pin: true,
            scrub: 0.75,
            start: "top 74px",
            end: () => `+=${getScrollDistance() * 1.3}`,
            invalidateOnRefresh: true,
            refreshPriority: -1,
          },
        });
      }
    );

    let lastHeight = document.body.scrollHeight;
    let timer = 0;
    const remeasure = () => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastHeight) < 3) return;
      ScrollTrigger.refresh();
      lastHeight = document.body.scrollHeight;
    };
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(remeasure, 200);
    });
    observer.observe(document.body);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("load", onLoad);
      mm.revert();
    };
  }, []);

  return (
    <div className="border-t border-brand-ink/12 pt-4 sm:pt-10 lg:pt-6">
      {/* Desktop: GSAP ScrollTrigger Pinned Horizontal Strip */}
      <div
        ref={desktopPinRef}
        className="flex h-[calc(100svh-74px)] items-center overflow-hidden"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-stretch gap-6 px-5 sm:px-8 md:flex-row md:items-center md:gap-8 lg:gap-12 lg:px-12">
          {/* Fixed Left Heading */}
          <div className="w-full md:w-[270px] md:shrink-0 lg:w-[350px] xl:w-[390px]">
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.6, ease: CABILLO_EASE }}
              className="mb-3 font-sans text-xs font-semibold tracking-[0.2em] text-brand-maroon uppercase"
            >
              Gorakshan Road Lookbook
            </motion.p>

            <motion.h3
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.65, ease: CABILLO_EASE }}
              className="cabillo-display text-[clamp(2.35rem,4.3vw,4.15rem)] leading-[0.96] text-brand-ink"
            >
              Looks we&apos;re{" "}
              <span className="cabillo-serif-accent font-normal text-brand-red">
                proud
              </span>{" "}
              of
            </motion.h3>

            <p className="mt-5 hidden max-w-xs font-sans text-sm leading-relaxed text-brand-ink/75 sm:block">
              Five everyday cuts, colour blends, and festive finishes straight
              from our chairs in Akola.
            </p>

            <div className="mt-4 flex items-center gap-3 md:mt-7 font-sans text-[11px] font-semibold tracking-[0.18em] text-brand-maroon uppercase">
              <span className="h-px w-8 bg-brand-red" />
              <span>Keep scrolling to glide</span>
            </div>
          </div>

          {/* Horizontal Moving Track */}
          <div
            ref={desktopStageRef}
            className={`w-full min-w-0 md:flex-1 ${
              prefersReduced ? "overflow-x-auto pb-4" : "overflow-hidden"
            }`}
          >
            <div
              ref={desktopTrackRef}
              className="flex w-max items-stretch gap-6 pr-12 lg:gap-8"
            >
              {looks.map((look) => (
                <article
                  key={look.id}
                  className="flex w-[74vw] max-w-[340px] shrink-0 flex-col md:w-[260px] lg:w-[300px] xl:w-[330px]"
                >
                  <div className="relative h-[calc(100svh-320px)] max-h-[620px] min-h-[240px] md:max-h-[520px] md:h-[54vh] md:min-h-[360px] w-full overflow-hidden rounded-[14px] border border-brand-ink/15 bg-brand-maroon">
                    <SalonImage
                      image={look.image}
                      fill
                      sizes="(max-width: 1024px) 260px, 330px"
                      containerClassName="h-full w-full"
                      className="h-full w-full"
                    />
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <div>
                      <h4 className="cabillo-display text-xl text-brand-ink lg:text-2xl">
                        {look.title}
                      </h4>
                      <p className="mt-1 font-sans text-xs text-brand-ink/75">
                        {look.detail}
                      </p>
                    </div>
                    <span className="font-sans text-xs font-semibold tracking-[0.16em] text-brand-red">
                      {look.number}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile (<768px): Native Swipeable Carousel with Snap Points */}
      <div className="hidden">
        <div className="px-5">
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.6, ease: CABILLO_EASE }}
            className="mb-2 font-sans text-xs font-semibold tracking-[0.2em] text-brand-maroon uppercase"
          >
            Gorakshan Road Lookbook
          </motion.p>

          <motion.h3
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.6, ease: CABILLO_EASE }}
            className="cabillo-display text-[clamp(2.2rem,9.5vw,3rem)] leading-[0.98] text-brand-ink"
          >
            Looks we&apos;re{" "}
            <span className="cabillo-serif-accent font-normal text-brand-red">
              proud
            </span>{" "}
            of
          </motion.h3>

          <p className="mt-3 font-sans text-xs font-medium tracking-[0.14em] text-brand-maroon/80 uppercase">
            Swipe to browse →
          </p>
        </div>

        <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {looks.map((look, idx) => (
            <motion.article
              key={look.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{
                duration: 0.62,
                delay: prefersReduced ? 0 : idx * 0.07,
                ease: CABILLO_EASE,
              }}
              className="w-[74vw] max-w-[295px] shrink-0 snap-center"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[14px] border border-brand-ink/15 bg-brand-maroon">
                <SalonImage
                  image={look.image}
                  fill
                  sizes="74vw"
                  containerClassName="h-full w-full"
                  className="h-full w-full"
                />
              </div>

              <div className="mt-3.5 flex items-baseline justify-between gap-2">
                <div>
                  <h4 className="cabillo-display text-lg text-brand-ink">
                    {look.title}
                  </h4>
                  <p className="mt-0.5 font-sans text-xs text-brand-ink/75">
                    {look.detail}
                  </p>
                </div>
                <span className="font-sans text-xs font-semibold tracking-[0.14em] text-brand-red">
                  {look.number}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
