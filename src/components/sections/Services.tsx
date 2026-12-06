"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  buildServiceWhatsAppUrl,
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from "@/data/services";
import { SalonImage } from "@/components/ui/SalonImage";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { CABILLO_EASE, REPLAY_VIEWPORT } from "@/lib/motion";

const rowVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: index * 0.065,
      ease: CABILLO_EASE,
    },
  }),
};

export function Services() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("Hair");
  const [, setExpandedId] = useState<string | null>(null);
  const [hoveredService, setHoveredService] = useState<ServiceItem | null>(
    null
  );
  const [isDesktopInteractive, setIsDesktopInteractive] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const lastPointerX = useRef<number>(0);

  // Floating image motion values with lag and subtle rotation
  const pointerX = useMotionValue(-300);
  const pointerY = useMotionValue(-300);
  const pointerRotate = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 150, damping: 22, mass: 0.7 });
  const smoothY = useSpring(pointerY, { stiffness: 150, damping: 22, mass: 0.7 });
  const smoothRotate = useSpring(pointerRotate, {
    stiffness: 180,
    damping: 20,
    mass: 0.5,
  });

  useEffect(() => {
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 768px)"
    );
    setIsDesktopInteractive(mq.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setIsDesktopInteractive(event.matches);
      if (!event.matches) {
        setHoveredService(null);
      }
    };

    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Hide the floating preview whenever the list scrolls out of view
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) setHoveredService(null);
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const filteredServices = SERVICES.filter(
    (service) => service.category === activeCategory
  );

  const handleCategoryChange = (category: ServiceCategory) => {
    setActiveCategory(category);
    setExpandedId(null);
    setHoveredService(null);
  };

  const getSafeFloatingCoords = (clientX: number, clientY: number) => {
    const safeX = Math.min(
      clientX + 28,
      typeof window !== "undefined" ? window.innerWidth - 260 : clientX + 28
    );
    const safeY = Math.max(
      160,
      Math.min(
        clientY,
        typeof window !== "undefined" ? window.innerHeight - 170 : clientY
      )
    );
    return { safeX, safeY };
  };

  const handleListPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !isDesktopInteractive || e.pointerType !== "mouse") {
      return;
    }

    const deltaX = e.clientX - lastPointerX.current;
    lastPointerX.current = e.clientX;

    const { safeX, safeY } = getSafeFloatingCoords(e.clientX, e.clientY);
    pointerX.set(safeX);
    pointerY.set(safeY - 135);

    const clampedTilt = Math.max(-7, Math.min(7, deltaX * 0.32));
    pointerRotate.set(clampedTilt);
  };

  const handleRowMouseEnter = (
    service: ServiceItem,
    index: number,
    e: React.MouseEvent<HTMLElement>
  ) => {
    if (!isDesktopInteractive) return;
    lastPointerX.current = e.clientX;
    const { safeX, safeY } = getSafeFloatingCoords(e.clientX, e.clientY);
    pointerX.set(safeX);
    pointerY.set(safeY - 135);
    pointerRotate.set(index % 2 === 0 ? -2.5 : 2.5);
    setHoveredService(service);
  };

  return (
    <section
      id="services"
      className="section-maroon relative overflow-hidden py-18 sm:py-22 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-[110px] lg:pb-16"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-brand-cream/18 pb-10 lg:flex-row lg:[@media(max-height:700px)]:pb-4 lg:items-end">
          <div>
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.6, ease: CABILLO_EASE }}
              className="mb-3 font-sans text-xs font-semibold tracking-[0.2em] text-brand-champagne uppercase"
            >
              Services · Cut. Colour. Care.
            </motion.p>

            <motion.h2
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.68, ease: CABILLO_EASE }}
              className="cabillo-display text-[clamp(2.4rem,min(4.4vw,7.5svh),4rem)] leading-[0.96] text-brand-white"
            >
              Sab ek hi{" "}
              <span className="cabillo-serif-accent font-normal text-brand-champagne">
                chhat
              </span>{" "}
              ke neeche.
            </motion.h2>
          </div>

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.62, delay: 0.08, ease: CABILLO_EASE }}
            className="flex flex-col items-start gap-4 lg:items-end"
          >
            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Service Categories"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-brand-cream/25 bg-brand-ink/25 p-1"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`relative rounded-full px-4 py-1.5 font-sans text-xs font-semibold tracking-[0.06em] uppercase transition-colors duration-250 sm:px-5 sm:py-2 ${
                      isActive
                        ? "text-brand-white"
                        : "text-brand-cream/75 hover:text-brand-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cabillo-services-tab"
                        transition={{ duration: 0.35, ease: CABILLO_EASE }}
                        className="absolute inset-0 rounded-full bg-brand-red"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <p className="font-sans text-xs tracking-[0.06em] text-brand-cream/75 sm:text-sm">
              See the rate card below — clear estimate shared at the chair
              before we start.
            </p>
          </motion.div>
        </div>

        {/* Interactive Full-Width Rows */}
        <div
          ref={listRef}
          onPointerMove={handleListPointerMove}
          onMouseLeave={() => setHoveredService(null)}
          className="relative"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              role="tabpanel"
              aria-label={`${activeCategory} services`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.25 }}
              className="divide-y divide-brand-cream/18 border-b border-brand-cream/18"
            >
              {filteredServices.map((service, index) => {
                const isExpanded = true;
                const whatsappUrl = buildServiceWhatsAppUrl(service.name);

                return (
                  <motion.div
                    key={service.id}
                    custom={index}
                    variants={prefersReduced ? undefined : rowVariants}
                    initial={prefersReduced ? false : "hidden"}
                    whileInView="visible"
                    viewport={REPLAY_VIEWPORT}
                  >
                    {isDesktopInteractive ? (
                      /* Desktop Interactive Row: Hover Red Sweep + Right Shift + Cursor Image */
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={(e) =>
                          handleRowMouseEnter(service, index, e)
                        }
                        className="group relative flex items-center justify-between gap-6 overflow-hidden py-5 lg:py-7 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-champagne"
                      >
                        {/* Subtle cream tint + red edge sweeping in from the left */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 origin-left scale-x-0 border-l-[3px] border-brand-red bg-brand-cream/[0.08] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                        />

                        <div className="relative z-10 flex flex-1 items-baseline gap-6 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-4 lg:gap-10 lg:group-hover:translate-x-6">
                          <span className="font-sans text-xs font-semibold tracking-[0.18em] text-brand-champagne transition-colors group-hover:text-brand-white">
                            {service.number}
                          </span>

                          <div className="flex flex-1 flex-col gap-1.5 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
                            <h3 className="cabillo-display text-[clamp(1.6rem,min(2.8vw,5.5svh),2.6rem)] leading-[1.02] text-brand-white">
                              {service.name}
                            </h3>

                            <p className="max-w-md font-sans text-sm leading-snug text-brand-cream/80 transition-colors group-hover:text-brand-white/95">
                              {service.description}
                            </p>
                          </div>
                        </div>

                        <div className="relative z-10 flex shrink-0 items-center gap-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-2">
                          <span className="hidden font-sans text-[11px] font-medium tracking-[0.14em] text-brand-cream/70 uppercase transition-colors group-hover:text-brand-white xl:inline">
                            {service.price ?? "See the rate card below"}
                          </span>
                          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-cream/35 text-brand-white transition-all duration-300 group-hover:border-brand-white group-hover:bg-brand-white group-hover:text-brand-ink">
                            <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </a>
                    ) : (
                      /* Mobile / Touch Accordion Row */
                      <div className="relative">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={`service-panel-${service.id}`}
                          onClick={() =>
                            setExpandedId(isExpanded ? null : service.id)
                          }
                          className={`flex w-full items-center justify-between gap-4 pt-6 pb-4 text-left transition-colors ${
                            isExpanded ? "text-brand-white" : "text-brand-white"
                          }`}
                        >
                          <div className="flex items-baseline gap-4 pr-2">
                            <span className="font-sans text-xs font-semibold tracking-[0.18em] text-brand-champagne">
                              {service.number}
                            </span>
                            <h3 className="cabillo-display text-[clamp(1.65rem,6.5vw,2.5rem)] leading-[1.05] text-brand-white">
                              {service.name}
                            </h3>
                          </div>

                          <span
                            aria-hidden="true"
                            className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                              isExpanded
                                ? "rotate-45 border-brand-red bg-brand-red text-brand-white"
                                : "border-brand-cream/35 text-brand-white"
                            }`}
                          >
                            <ArrowUpRightIcon className="h-4 w-4" />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              id={`service-panel-${service.id}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: prefersReduced ? 0.01 : 0.6,
                                ease: CABILLO_EASE,
                              }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-[38%_1fr] items-center gap-4 pb-7 sm:grid-cols-12 sm:gap-5 sm:pl-7">
                                <div className="sm:col-span-5">
                                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] border border-brand-cream/25 bg-brand-ink/30 sm:aspect-[4/3]">
                                    <SalonImage
                                      image={service.image}
                                      fill
                                      sizes="(max-width: 640px) 85vw, 40vw"
                                      containerClassName="h-full w-full"
                                      className="h-full w-full"
                                    />
                                  </div>
                                </div>

                                <div className="flex flex-col items-start gap-3 sm:col-span-7">
                                  <p className="font-sans text-[13px] leading-snug text-brand-cream/90 sm:text-sm sm:leading-relaxed">
                                    {service.description}
                                  </p>
                                  <span className="font-sans text-[11px] font-medium tracking-[0.14em] text-brand-champagne uppercase">
                                    {service.price ?? "See the rate card below"}
                                  </span>
                                  <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-0.5 inline-flex items-center gap-2 rounded-full bg-brand-white px-4 py-2 sm:mt-1 sm:px-5 sm:py-2.5 font-sans text-xs font-semibold tracking-[0.04em] text-brand-ink transition-colors hover:bg-brand-cream"
                                  >
                                    <span>Book this</span>
                                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                                  </a>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Desktop Floating Cursor-Following Service Preview Image */}
      {isDesktopInteractive && !prefersReduced && (
        <AnimatePresence>
          {hoveredService && (
            <motion.div
              key="services-floating-preview"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.86 }}
              transition={{ duration: 0.22, ease: CABILLO_EASE }}
              style={{
                x: smoothX,
                y: smoothY,
                rotate: smoothRotate,
              }}
              className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[270px] w-[215px] overflow-hidden rounded-[12px] border border-brand-cream/40 bg-brand-maroon shadow-[0_24px_54px_rgba(23,9,9,0.5)] md:block xl:h-[300px] xl:w-[240px]"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={hoveredService.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: CABILLO_EASE }}
                  className="absolute inset-0 h-full w-full"
                >
                  <SalonImage
                    image={hoveredService.image}
                    fill
                    priority
                    sizes="240px"
                    disableDuotone
                    containerClassName="h-full w-full"
                    className="h-full w-full"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  );
}
