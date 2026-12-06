"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { getSalonImage } from "@/data/images";
import type { BeforeAfterPair } from "@/data/transformations";
import { CabilloImageFallback } from "@/components/ui/CabilloImageFallback";
import { CABILLO_EASE, REPLAY_VIEWPORT } from "@/lib/motion";

function SingleComparisonCard({
  pair,
  index,
}: {
  pair: BeforeAfterPair;
  index: number;
}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState<number>(50);
  const [isDragging, setIsDragging] = useState(false);
  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);

  const beforeAsset = getSalonImage(pair.beforeImage);
  const afterAsset = getSalonImage(pair.afterImage);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(6, Math.min(94, raw));
    setPercent(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPercent((prev) => Math.max(6, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPercent((prev) => Math.min(94, prev + 5));
    }
  };

  return (
    <motion.article
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REPLAY_VIEWPORT}
      transition={{
        duration: 0.7,
        delay: prefersReduced ? 0 : index * 0.08,
        ease: CABILLO_EASE,
      }}
      className="flex w-full select-none flex-col"
    >
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`${pair.title} before and after comparison`}
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={Math.round(percent)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDragStart={(e) => e.preventDefault()}
        onKeyDown={handleKeyDown}
        className="relative aspect-[4/5] w-full touch-pan-y overflow-hidden rounded-[14px] border border-brand-ink/15 bg-brand-maroon select-none"
      >
        {/* Base Image: After */}
        {afterError ? (
          <CabilloImageFallback label={`After — ${afterAsset.alt}`} />
        ) : (
          <Image
            src={afterAsset.src}
            alt={`After — ${afterAsset.alt}`}
            fill
            draggable={false}
            onError={() => setAfterError(true)}
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 44vw, 38vw"
            className="pointer-events-none object-cover"
            style={{ objectPosition: afterAsset.objectPosition ?? "center center" }}
          />
        )}

        {/* Clipped Layer: Before */}
        <div
          aria-hidden="true"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
          className="pointer-events-none absolute inset-0"
        >
          {beforeError ? (
            <CabilloImageFallback label={`Before — ${beforeAsset.alt}`} />
          ) : (
            <Image
              src={beforeAsset.src}
              alt={`Before — ${beforeAsset.alt}`}
              fill
              draggable={false}
              onError={() => setBeforeError(true)}
              sizes="(max-width: 768px) 92vw, (max-width: 1280px) 44vw, 38vw"
              className="object-cover grayscale-[65%] saturate-[0.35] brightness-95 blur-[0.8px]"
              style={{
                objectPosition: beforeAsset.objectPosition ?? "center center",
              }}
            />
          )}
        </div>

        {/* Before / After Small-Caps Labels */}
        <span
          style={{ fontVariantCaps: "small-caps" }}
          className="pointer-events-none absolute top-3.5 left-3.5 z-10 rounded-full bg-brand-ink/80 px-3 py-1 font-sans text-xs font-semibold tracking-[0.12em] text-brand-cream lowercase"
        >
          before
        </span>
        <span
          style={{ fontVariantCaps: "small-caps" }}
          className="pointer-events-none absolute top-3.5 right-3.5 z-10 rounded-full bg-brand-red px-3 py-1 font-sans text-xs font-semibold tracking-[0.12em] text-brand-white lowercase"
        >
          after
        </span>

        {/* Red Vertical Divider Line & Draggable Handle */}
        <div
          aria-hidden="true"
          style={{ left: `${percent}%` }}
          className="pointer-events-none absolute top-0 bottom-0 z-20 -translate-x-1/2"
        >
          <div className="mx-auto h-full w-[2px] bg-brand-red" />

          <div
            className={`absolute top-1/2 left-1/2 flex h-11 w-6 -translate-x-1/2 -translate-y-1/2 touch-none items-center justify-center rounded-[6px] border border-brand-cream bg-brand-red text-brand-white shadow-[0_4px_14px_rgba(23,9,9,0.3)] transition-transform duration-150 ${
              isDragging ? "scale-105" : "scale-100"
            }`}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </div>
        </div>
      </div>

      {/* Caption Row */}
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="cabillo-display min-w-0 text-lg leading-tight text-brand-ink sm:text-xl">
          {pair.title}
        </h3>
        <span className="shrink-0 font-sans text-[11px] font-medium tracking-[0.14em] text-brand-maroon uppercase">
          {pair.serviceTag}
        </span>
      </div>
    </motion.article>
  );
}

export function BeforeAfterSlider({
  pairs,
}: {
  pairs: readonly BeforeAfterPair[];
}) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
      {pairs.map((pair, idx) => (
        <SingleComparisonCard key={pair.id} pair={pair} index={idx} />
      ))}
    </div>
  );
}
