"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

const COPIES = 3;
const RESUME_DELAY_MS = 1200;

interface AutoScrollRowProps {
  children: ReactNode;
  direction?: "left" | "right";
  /** Drift speed in pixels per second */
  speed?: number;
  className?: string;
}

/**
 * A horizontally scrollable row that also drifts on its own.
 * - Swipe / drag / trackpad scrolls it manually.
 * - Auto-drift pauses while touching or hovering, and resumes shortly after
 *   the user stops interacting.
 * - Content is repeated 3 times and the position is kept in the middle copy,
 *   so it loops seamlessly in both directions.
 */
export function AutoScrollRow({
  children,
  direction = "left",
  speed = 30,
  className = "",
}: AutoScrollRowProps) {
  const prefersReduced = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    let setWidth = 0;
    let pos = 0;
    let lastSet = 0;
    let lastUserMove = -Infinity;
    let lastTime = performance.now();
    let touching = false;
    let hovering = false;
    let visible = true;
    let raf = 0;

    const measure = () => {
      const first = track.children[0] as HTMLElement | undefined;
      const second = track.children[1] as HTMLElement | undefined;
      if (!first || !second) return;
      setWidth = second.offsetLeft - first.offsetLeft;
      pos = setWidth;
      scroller.scrollLeft = pos;
      lastSet = scroller.scrollLeft;
    };

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 50) / 1000;
      lastTime = now;

      if (setWidth > 0) {
        // Detect manual scrolling (position changed by something other than us)
        if (Math.abs(scroller.scrollLeft - lastSet) > 1.5) {
          lastUserMove = now;
          pos = scroller.scrollLeft;
        }

        const idle =
          !touching &&
          !hovering &&
          visible &&
          !prefersReduced &&
          now - lastUserMove > RESUME_DELAY_MS;

        let changed = false;

        if (idle) {
          pos += (direction === "left" ? 1 : -1) * speed * dt;
          changed = true;
        }

        // Keep inside the middle copy; jumping by one copy is invisible
        if (!touching) {
          if (pos >= setWidth * 2) {
            pos -= setWidth;
            changed = true;
          } else if (pos < setWidth) {
            pos += setWidth;
            changed = true;
          }
        }

        if (changed) {
          scroller.scrollLeft = pos;
          lastSet = scroller.scrollLeft;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    const onPointerDown = () => {
      touching = true;
    };
    const onPointerEnd = () => {
      touching = false;
    };
    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );

    measure();
    observer.observe(scroller);
    scroller.addEventListener("pointerdown", onPointerDown);
    scroller.addEventListener("pointerup", onPointerEnd);
    scroller.addEventListener("pointercancel", onPointerEnd);
    scroller.addEventListener("pointerenter", onPointerEnter);
    scroller.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      scroller.removeEventListener("pointerdown", onPointerDown);
      scroller.removeEventListener("pointerup", onPointerEnd);
      scroller.removeEventListener("pointercancel", onPointerEnd);
      scroller.removeEventListener("pointerenter", onPointerEnter);
      scroller.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", measure);
    };
  }, [direction, speed, prefersReduced]);

  return (
    <div
      ref={scrollerRef}
      className={`overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      <div ref={trackRef} className="flex w-max gap-5 pl-5 pr-5">
        {Array.from({ length: COPIES }).map((_, i) => (
          <div
            key={i}
            aria-hidden={i !== 1}
            className="flex shrink-0 gap-5"
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
