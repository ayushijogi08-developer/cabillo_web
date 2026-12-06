"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_LINKS, SITE_INFO } from "@/data/site";
import { useLenisInstance } from "@/components/global/LenisProvider";
import { usePreloader } from "@/components/global/PreloaderContext";
import { MagneticPill } from "@/components/ui/MagneticPill";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { CABILLO_EASE } from "@/lib/motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const lenis = useLenisInstance();
  const { preloaderRevealed } = usePreloader();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    const hrefs = ["#hero", ...NAV_LINKS.map((link) => link.href)];
    const targets = hrefs
      .map((href) => document.querySelector(href))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    lenis?.stop();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen, lenis]);

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    setMobileOpen(false);

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    if (lenis) {
      lenis.scrollTo(target as HTMLElement, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -14 }}
        animate={
          preloaderRevealed || prefersReduced
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: -14 }
        }
        transition={{ duration: 0.6, delay: 0.1, ease: CABILLO_EASE }}
        className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "border-b border-brand-ink/10 bg-brand-cream/85 text-brand-ink backdrop-blur-lg"
            : "border-b border-transparent bg-transparent text-brand-white"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          {/* Left: Wordmark + Hair & Skin */}
          <a
            href="#hero"
            onClick={(e) => handleAnchorClick(e, "#hero")}
            className="group flex flex-col items-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
          >
            <span
              className={`font-display text-xl font-extrabold tracking-[-0.03em] leading-none sm:text-2xl ${
                scrolled ? "text-brand-ink" : "text-brand-white"
              }`}
            >
              {SITE_INFO.brandName}
            </span>
            <span
              className={`mt-1 font-sans text-[10px] font-medium tracking-[0.22em] uppercase transition-colors duration-300 ${
                scrolled ? "text-brand-maroon" : "text-brand-champagne"
              }`}
            >
              {SITE_INFO.tagline}
            </span>
          </a>

          {/* Centre: Navigation Links */}
          <ul className="hidden items-center gap-5 md:flex lg:gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  aria-current={activeHref === link.href ? "true" : undefined}
                  className={`group relative inline-block py-1 font-sans text-[0.9375rem] font-medium tracking-[0.01em] transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                    activeHref === link.href ? "opacity-100" : "opacity-80"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left ${activeHref === link.href ? "scale-x-100" : "scale-x-0"} transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 ${
                      scrolled ? "bg-brand-red" : "bg-brand-white"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Magnetic WhatsApp Pill + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <MagneticPill>
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.04em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                    scrolled
                      ? "bg-brand-red text-brand-white hover:bg-brand-maroon"
                      : "bg-brand-white text-brand-ink hover:bg-brand-cream"
                  }`}
                >
                  <span>Book on WhatsApp</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </MagneticPill>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden ${
                scrolled
                  ? "border-brand-ink/20 text-brand-ink hover:border-brand-red hover:text-brand-red"
                  : "border-brand-cream/40 text-brand-white hover:border-brand-white"
              }`}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Full-Screen Red Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReduced ? { opacity: 0 } : { y: "-100%" }}
            animate={prefersReduced ? { opacity: 1 } : { y: "0%" }}
            exit={prefersReduced ? { opacity: 0 } : { y: "-100%" }}
          transition={
            prefersReduced
              ? { duration: 0.15 }
              : { duration: 0.6, ease: CABILLO_EASE }
          }
            className="section-red fixed inset-0 z-[70] flex flex-col justify-between px-6 py-6 md:hidden"
          >
            {/* Top Bar inside Drawer */}
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-display text-xl font-extrabold tracking-[-0.03em] leading-none">
                  {SITE_INFO.brandName}
                </span>
                <span className="mt-1 font-sans text-[10px] font-medium tracking-[0.22em] text-brand-cream/90 uppercase">
                  {SITE_INFO.tagline}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-cream/45 text-brand-white transition-colors hover:border-brand-white"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Staggered Large Links */}
            <nav aria-label="Mobile Menu Links" className="my-auto py-8">
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((link, index) => (
                  <li
                    key={link.href}
                    className="overflow-hidden pb-2 -mb-2 pr-2 -mr-2"
                  >
                    <motion.div
                      initial={
                        prefersReduced ? { opacity: 0 } : { y: "110%", opacity: 0 }
                      }
                      animate={{ y: "0%", opacity: 1 }}
                      exit={
                        prefersReduced ? { opacity: 0 } : { y: "110%", opacity: 0 }
                      }
                      transition={{
                        duration: prefersReduced ? 0.15 : 0.6,
                        delay: prefersReduced ? 0 : 0.12 + index * 0.07,
                        ease: CABILLO_EASE,
                      }}
                    >
                      <a
                        href={link.href}
                        onClick={(e) => handleAnchorClick(e, link.href)}
                        className="cabillo-display inline-flex items-baseline gap-4 text-[clamp(2.5rem,11vw,3.75rem)] leading-[1.06]"
                      >
                        <span className="font-sans text-xs font-medium tracking-[0.16em] text-brand-cream/90">
                          0{index + 1}
                        </span>
                        <span>{link.label}</span>
                      </a>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Drawer Footer */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReduced ? 0.15 : 0.4,
                delay: prefersReduced ? 0 : 0.42,
                ease: CABILLO_EASE,
              }}
              className="flex flex-col gap-4 border-t border-brand-cream/20 pt-5"
            >
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-white px-6 py-3.5 font-sans text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-cream"
              >
                <span>Book on WhatsApp</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>

              <div className="flex items-center justify-between text-xs text-brand-cream/85">
                <span className="cabillo-hindi text-sm">
                  {SITE_INFO.hindiName}
                </span>
                <span className="tracking-[0.06em] uppercase">
                  {SITE_INFO.addressShort}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
