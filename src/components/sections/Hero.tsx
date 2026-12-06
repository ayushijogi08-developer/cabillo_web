"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { usePreloader } from "@/components/global/PreloaderContext";
import { useLenisInstance } from "@/components/global/LenisProvider";
import { SalonImage } from "@/components/ui/SalonImage";
import { ArrowUpRightIcon, ScissorsIcon, StarIcon } from "@/components/ui/Icons";
import { SITE_INFO } from "@/data/site";
import { CABILLO_EASE } from "@/lib/motion";

const HEADLINE = ["Hair that walks in", "looking like you"];

const FACTS = [
  { key: "rating", value: "4.2", suffix: "on Justdial", star: true },
  { key: "place", value: "Gorakshan Road, Akola" },
  { key: "hours", value: "Open daily, 10 AM – 9 PM" },
  { key: "since", value: `Serving Akola since ${SITE_INFO.established}` },
] as const;

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { preloaderRevealed } = usePreloader();
  const lenis = useLenisInstance();

  const isInView = useInView(heroRef, { amount: 0.2 });
  const play = (preloaderRevealed || prefersReduced) && isInView;

  // One quiet scroll effect: the photo drifts inside its arch.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["0%", "9%"]
  );

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target as HTMLElement, { offset: 0 });
    else target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  const fade = (delay: number, y = 18) => ({
    initial: prefersReduced ? { opacity: 1 } : { opacity: 0, y },
    animate: play || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: {
      duration: prefersReduced ? 0.01 : 0.7,
      delay: prefersReduced ? 0 : delay,
      ease: CABILLO_EASE,
    },
  });

  return (
    <section
      id="hero"
      ref={heroRef}
      className="section-red cabillo-hero-bg relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Main composition */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-5 px-5 pt-[88px] pb-5 sm:gap-8 sm:px-8 sm:pt-[100px] sm:pb-8 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:pt-[96px] lg:pb-8">
        {/* Copy */}
        <div className="relative z-10 flex flex-col lg:col-span-7">
          <h1 aria-label="Hair that walks in looking like you">
            {HEADLINE.map((line, i) => (
              <span
                key={line}
                aria-hidden="true"
                className="block overflow-hidden pb-[0.24em] -mb-[0.24em] pr-[0.1em] -mr-[0.1em]"
              >
                <motion.span
                  className={`block font-serif text-[clamp(2.1rem,6.2svh,2.9rem)] sm:text-[clamp(2.9rem,6.6vw,7.4rem)] leading-[0.98] tracking-[-0.02em] lg:whitespace-nowrap text-brand-white ${
                    i === 1 ? "italic text-brand-cream/95" : ""
                  }`}
                  initial={prefersReduced ? { y: "0%" } : { y: "108%" }}
                  animate={
                    play || prefersReduced ? { y: "0%" } : { y: "108%" }
                  }
                  transition={{
                    duration: prefersReduced ? 0.01 : 1,
                    delay: prefersReduced ? 0 : 0.1 + i * 0.14,
                    ease: CABILLO_EASE,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            {...fade(0.55)}
            className="mt-5 flex max-w-[34rem] flex-col gap-3 sm:mt-9 sm:gap-5 lg:mt-11"
          >
            <p className="cabillo-hindi text-[1.35rem] text-brand-champagne sm:text-[1.9rem]">
              {SITE_INFO.hindiName}
            </p>
            <p className="max-w-[30rem] text-[0.95rem] leading-normal text-brand-cream/90 sm:text-lg sm:leading-relaxed">
              Haircuts, colour, skin and nails for the whole family, under one
              roof on Gorakshan Road.
            </p>
          </motion.div>

          <motion.div
            {...fade(0.68)}
            className="mt-5 flex flex-nowrap items-center gap-2 sm:mt-9 sm:flex-wrap sm:gap-4"
          >
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-brand-white py-2.5 pr-3 pl-4 text-[0.8125rem] whitespace-nowrap sm:py-4 sm:pr-5 sm:pl-7 sm:text-[0.9375rem] font-semibold text-brand-ink shadow-[0_10px_30px_-10px_rgba(60,8,6,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-cream"
            >
              <span>Book Appointment</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-red text-brand-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </span>
            </a>
            <a
              href="#gallery"
              onClick={(e) => goTo(e, "#gallery")}
              className="inline-flex items-center rounded-full border border-brand-cream/45 px-4 py-2.5 text-[0.8125rem] whitespace-nowrap sm:px-7 sm:py-4 sm:text-[0.9375rem] font-medium text-brand-white transition-colors duration-300 hover:border-brand-white hover:bg-brand-white/10"
            >
              See Our Work
            </a>
          </motion.div>
        </div>

        {/* Photo */}
        <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 40 }}
            animate={
              play || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
            }
            transition={{
              duration: prefersReduced ? 0.01 : 1.1,
              delay: prefersReduced ? 0 : 0.3,
              ease: CABILLO_EASE,
            }}
            className="relative w-[clamp(150px,calc((100svh-36rem)*0.8),min(82%,360px))] sm:w-[clamp(180px,calc((100svh-32rem)*0.8),min(70%,400px))] lg:w-[min(100%,calc((100svh-15rem)*0.8),460px)]"
          >
            {/* Champagne offset outline */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-t-[999px] rounded-b-[18px] border border-brand-champagne/70 sm:translate-x-5 sm:translate-y-5"
            />

            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[18px] bg-brand-maroon shadow-[0_40px_80px_-30px_rgba(40,4,3,0.7)]">
              <motion.div
                style={{ y: imageY }}
                className="absolute inset-x-0 -top-[5%] h-[112%]"
              >
                <SalonImage
                  image="heroCraft"
                  fill
                  priority
                  disableDuotone
                  sizes="(max-width: 1024px) 80vw, 460px"
                  containerClassName="h-full w-full"
                  className="h-full w-full"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3a0907]/35 via-transparent to-transparent"
              />
            </div>

            {/* Rotating service badge */}
            <div className="pointer-events-none absolute bottom-[8%] -left-[11%] z-20 aspect-square w-[30%] sm:-left-[14%]">
              <div className="relative flex h-full w-full items-center justify-center rounded-full border border-brand-champagne/50 bg-[#4d0d0a] shadow-[0_14px_34px_-8px_rgba(30,3,2,0.7)]">
                <motion.svg
                  viewBox="0 0 140 140"
                  className="h-full w-full"
                  animate={prefersReduced ? undefined : { rotate: 360 }}
                  transition={
                    prefersReduced
                      ? undefined
                      : { duration: 22, repeat: Infinity, ease: "linear" }
                  }
                  aria-label="Hair, Skin, Nails, Waxing"
                >
                  <defs>
                    <path
                      id="cabillo-badge-track"
                      d="M 70, 70 m -49, 0 a 49,49 0 1,1 98,0 a 49,49 0 1,1 -98,0"
                    />
                  </defs>
                  <text
                    fill="#E3C690"
                    className="font-sans text-[10.5px] font-medium tracking-[0.2em]"
                  >
                    <textPath href="#cabillo-badge-track">
                      Hair • Skin • Nails • Waxing •
                    </textPath>
                  </text>
                </motion.svg>
                <ScissorsIcon className="absolute h-5 w-5 text-brand-champagne" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Info bar */}
      <motion.div
        {...fade(0.85, 12)}
        className="relative z-10 border-t border-brand-cream/20 bg-[#7d1713]/35 backdrop-blur-sm"
      >
        <ul className="mx-auto grid w-full max-w-[1440px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12">
          {FACTS.map((fact, i) => (
            <li
              key={fact.key}
              className={`flex items-center gap-2 py-1.5 text-[0.8125rem] text-brand-cream/90 sm:py-5 sm:text-[0.9375rem] lg:px-6 lg:first:pl-0 ${
                i > 0 ? "lg:border-l lg:border-brand-cream/20" : ""
              } ${i % 2 === 1 ? "pl-4 sm:pl-6 lg:pl-6" : ""}`}
            >
              {"star" in fact && (
                <>
                  <span className="font-semibold text-brand-white">
                    {fact.value}
                  </span>
                  <StarIcon className="h-3.5 w-3.5 fill-brand-champagne text-brand-champagne" />
                  <span>{fact.suffix}</span>
                </>
              )}
              {!("star" in fact) && <span>{fact.value}</span>}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
