"use client";

import type { MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { NAV_LINKS, SITE_INFO } from "@/data/site";
import { useLenisInstance } from "@/components/global/LenisProvider";
import {
  ArrowUpRightIcon,
  ClockIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/ui/Icons";
import {
  CABILLO_EASE,
  REPLAY_VIEWPORT,
  TALL_REPLAY_VIEWPORT,
} from "@/lib/motion";

export function Footer() {
  const prefersReduced = useReducedMotion();
  const lenis = useLenisInstance();

  const handleAnchorClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target as HTMLElement, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <footer className="section-red relative flex flex-col overflow-hidden border-t border-brand-cream/20 pt-12 pb-5 sm:pt-20 lg:min-h-[100svh] lg:pt-[92px] lg:pb-5">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 sm:px-8 lg:px-12">
        {/* Top Columns */}
        <div className="grid grid-cols-1 gap-7 border-b border-brand-cream/22 pb-8 md:grid-cols-12 md:gap-8 lg:pb-8">
          {/* Brand Summary */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.65, ease: CABILLO_EASE }}
            className="md:col-span-5"
          >
            <p className="cabillo-hindi text-xl text-brand-cream sm:text-2xl">
              {SITE_INFO.hindiName}
            </p>
            <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-brand-white sm:text-base">
              Cut. Colour. Care. Sab ek hi chhat ke neeche — Akola&apos;s
              neighbourhood unisex salon on Gorakshan Road since{" "}
              {SITE_INFO.established}.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-white px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.04em] text-brand-ink transition-colors hover:bg-brand-cream"
              >
                <span>WhatsApp Desk</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>

              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-cream/45 px-4 py-2.5 font-sans text-xs font-medium tracking-[0.04em] text-brand-white transition-colors hover:border-brand-white hover:bg-brand-white/10"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>{SITE_INFO.instagramHandle}</span>
              </a>
            </div>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.65, delay: 0.08, ease: CABILLO_EASE }}
            className="md:col-span-3"
          >
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-brand-white uppercase">
              Navigate
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 md:mt-4 md:flex md:flex-col md:gap-1.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="group relative inline-block py-0.5 font-sans text-sm font-medium text-brand-white"
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-brand-white transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Visit & Hours */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.65, delay: 0.16, ease: CABILLO_EASE }}
            className="md:col-span-4"
          >
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-brand-white uppercase">
              Visit the Salon
            </h3>

            <ul className="mt-3 space-y-3 font-sans text-sm text-brand-white md:mt-4 md:space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-white" />
                <div>
                  <p>{SITE_INFO.addressShort}</p>
                  <p className="text-xs text-brand-white">
                    {SITE_INFO.cityState} · {SITE_INFO.postalCode}
                  </p>
                  <a
                    href={SITE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold tracking-[0.06em] text-brand-white underline underline-offset-4 hover:text-brand-cream"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRightIcon className="h-3 w-3" />
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <ClockIcon className="h-4 w-4 shrink-0 text-brand-white" />
                <span>{SITE_INFO.openingHoursDisplay}</span>
              </li>

              <li className="flex items-center gap-3">
                <PhoneIcon className="h-4 w-4 shrink-0 text-brand-white" />
                <a
                  href={`tel:${SITE_INFO.displayPhone.replace(/\s+/g, "")}`}
                  className="hover:underline hover:underline-offset-4"
                >
                  {SITE_INFO.displayPhone}
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Giant Signboard Closing Wordmark */}
        <motion.div
          initial={prefersReduced ? false : { y: 24 }}
          whileInView={{ y: 0 }}
          viewport={TALL_REPLAY_VIEWPORT}
          transition={{ duration: 0.8, ease: CABILLO_EASE }}
          className="flex flex-1 items-center justify-center overflow-hidden py-3 lg:py-2"
        >
          <p className="cabillo-display text-center text-[clamp(3.6rem,min(17vw,27svh),14.5rem)] leading-[0.9] tracking-[-0.04em] text-brand-white select-none">
            {SITE_INFO.brandName}
          </p>
        </motion.div>

        {/* Bottom Legal & Back-to-Top Row */}
        <div className="flex flex-col items-start justify-between gap-2 border-t border-brand-cream/20 pt-4 font-sans text-xs sm:gap-4 sm:pt-6 text-brand-white sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.fullBrandTitle} ·{" "}
            {SITE_INFO.addressShort}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-semibold tracking-[0.12em] text-brand-white uppercase transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span>Back to top</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
