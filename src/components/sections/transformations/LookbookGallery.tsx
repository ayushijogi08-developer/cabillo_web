"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getSalonImage } from "@/data/images";
import type { GalleryItem } from "@/data/transformations";
import { useLenisInstance } from "@/components/global/LenisProvider";
import { SalonImage } from "@/components/ui/SalonImage";
import { CabilloImageFallback } from "@/components/ui/CabilloImageFallback";
import { CloseIcon } from "@/components/ui/Icons";
import { CABILLO_EASE, TALL_REPLAY_VIEWPORT } from "@/lib/motion";

const LG_SPANS = [
  "lg:row-span-2", // 1 tall
  "",
  "",
  "lg:row-span-2", // 4 tall
  "",
  "",
  "",
  "",
  "lg:col-span-2", // 9 wide
];

export function LookbookGallery({
  items,
}: {
  items: readonly GalleryItem[];
}) {
  const prefersReduced = useReducedMotion();
  const lenis = useLenisInstance();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [lightboxError, setLightboxError] = useState(false);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    setLightboxError(false);
  }, [activeItem?.id]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, lenis, closeLightbox, goPrev, goNext]);

  return (
    <>
      {/* Masonry Grid of 9 Mixed-Aspect Photos */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-4 lg:auto-rows-[clamp(170px,25vh,250px)]">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={`${
              items.length % 2 === 1 && idx === items.length - 1
                ? "col-span-2 aspect-[16/9]"
                : "aspect-[4/5]"
            } lg:aspect-auto ${LG_SPANS[idx] ?? ""}`}
          >
            <motion.div
              initial={prefersReduced ? false : { y: 28, scale: 0.97 }}
              whileInView={{ y: 0, scale: 1 }}
              viewport={TALL_REPLAY_VIEWPORT}
              transition={{
                duration: prefersReduced ? 0.01 : 0.75,
                delay: prefersReduced ? 0 : (idx % 3) * 0.07,
                ease: CABILLO_EASE,
              }}
              className="h-full"
            >
              <motion.button
                type="button"
                layoutId={
                  prefersReduced ? undefined : `gallery-frame-${item.id}`
                }
                onClick={() => setActiveIndex(idx)}
                data-cursor="plus"
                aria-label={`Open gallery image: ${item.caption}`}
                className="group relative block h-full w-full overflow-hidden rounded-[12px] border border-brand-ink/10 bg-brand-maroon text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
              >
                <div className="relative h-full w-full">
                  <SalonImage
                    image={item.image}
                    fill
                    cursorType="plus"
                    sizes="(max-width: 1024px) 48vw, 31vw"
                    containerClassName="cabillo-duotone-gallery h-full w-full"
                    className="h-full w-full"
                  />
                </div>

                {/* Crisp bottom hover tag */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 border-t border-brand-cream/20 bg-brand-ink/90 px-4 py-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="block font-sans text-[10px] font-semibold tracking-[0.18em] text-brand-champagne uppercase">
                    {item.category}
                  </span>
                  <span className="mt-0.5 block font-sans text-xs text-brand-cream">
                    {item.caption}
                  </span>
                </div>
              </motion.button>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Full-Screen Lightbox with Swipe Support + Shared layoutId */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            key="cabillo-gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery Lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.28 }}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-brand-ink/95 px-4 py-5 text-brand-cream sm:px-8 sm:py-7"
          >
            {/* Top Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs font-semibold tracking-[0.18em] text-brand-champagne uppercase">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <span className="hidden h-3 w-px bg-brand-cream/25 sm:inline-block" />
                <span className="hidden font-sans text-xs tracking-[0.12em] text-brand-cream/80 uppercase sm:inline-block">
                  {activeItem.category}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-cream/30 text-brand-white transition-colors hover:border-brand-red hover:bg-brand-red"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Swipeable Image Stage */}
            <div
              onClick={closeLightbox}
              className="relative my-auto flex flex-1 items-center justify-center overflow-hidden py-4"
            >
              <motion.div
                key={activeItem.id}
                layoutId={
                  prefersReduced ? undefined : `gallery-frame-${activeItem.id}`
                }
                drag={prefersReduced ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55 || info.velocity.x < -380) {
                    goNext();
                  } else if (info.offset.x > 55 || info.velocity.x > 380) {
                    goPrev();
                  }
                }}
                onClick={(e) => e.stopPropagation()}
                transition={{ duration: 0.6, ease: CABILLO_EASE }}
                className="relative h-[62vh] w-full max-w-3xl cursor-grab overflow-hidden rounded-[14px] border border-brand-cream/20 bg-brand-maroon shadow-[0_30px_80px_rgba(0,0,0,0.65)] active:cursor-grabbing sm:h-[70vh]"
              >
                {lightboxError ? (
                  <CabilloImageFallback
                    label={getSalonImage(activeItem.image).alt}
                  />
                ) : (
                  <Image
                    src={getSalonImage(activeItem.image).src}
                    alt={getSalonImage(activeItem.image).alt}
                    fill
                    draggable={false}
                    onError={() => setLightboxError(true)}
                    sizes="(max-width: 768px) 94vw, 768px"
                    className="object-contain sm:object-cover"
                    style={{
                      objectPosition:
                        getSalonImage(activeItem.image).objectPosition ??
                        "center center",
                    }}
                  />
                )}
              </motion.div>
            </div>

            {/* Bottom Caption & Prev/Next Buttons */}
            <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 border-t border-brand-cream/15 pt-4">
              <p className="font-sans text-sm text-brand-cream/90">
                {activeItem.caption}
              </p>

              <div className="flex shrink-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-cream/30 text-brand-white transition-colors hover:border-brand-red hover:bg-brand-red"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-cream/30 text-brand-white transition-colors hover:border-brand-red hover:bg-brand-red"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
