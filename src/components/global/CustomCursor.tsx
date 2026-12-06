"use client";

import { useEffect, useRef, useState } from "react";

type CursorVariant = "default" | "link" | "view" | "plus";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const existing = document.querySelectorAll('[data-cabillo-cursor="true"]');
    if (existing.length > 1) return;

    const syncEnabled = (matches: boolean) => {
      setEnabled(matches);
      if (matches) {
        document.documentElement.classList.add("cabillo-cursor-ready");
      } else {
        setVisible(false);
        document.documentElement.classList.remove("cabillo-cursor-ready");
      }
    };

    syncEnabled(finePointer.matches);

    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };
    let rafId = 0;

    const lerp = (start: number, end: number, factor: number) =>
      start + (end - start) * factor;

    const tick = () => {
      const factor = reducedMotion.matches ? 1 : 0.22;
      pos.x = lerp(pos.x, target.x, factor);
      pos.y = lerp(pos.y, target.y, factor);

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const resolveVariant = (node: EventTarget | null): CursorVariant => {
      if (!(node instanceof Element)) return "default";
      if (node.closest('[data-cursor="plus"]')) {
        return "plus";
      }
      if (node.closest('[data-cursor="view"], .cabillo-duotone')) {
        return "view";
      }
      if (
        node.closest(
          'a, button, [role="button"], input, select, textarea, label, [data-cursor="link"]'
        )
      ) {
        return "link";
      }
      return "default";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !finePointer.matches) {
        setVisible(false);
        return;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
      setVariant(resolveVariant(e.target));
    };

    const onTouchStart = () => {
      setVisible(false);
    };

    const onPointerMediaChange = (event: MediaQueryListEvent) => {
      syncEnabled(event.matches);
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    const onMouseEnter = () => {
      if (finePointer.matches) setVisible(true);
    };

    rafId = window.requestAnimationFrame(tick);
    finePointer.addEventListener("change", onPointerMediaChange);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.cancelAnimationFrame(rafId);
      finePointer.removeEventListener("change", onPointerMediaChange);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.documentElement.classList.remove("cabillo-cursor-ready");
    };
  }, []);

  if (!enabled) return null;

  const sizeClass =
    variant === "view"
      ? "h-16 w-16 bg-[#D4332B] border-[#FBF3EA]/90 text-[#FFFFFF]"
      : variant === "plus"
        ? "h-12 w-12 bg-[#D4332B] border-[#FBF3EA]/90 text-[#FFFFFF]"
        : variant === "link"
          ? "h-9 w-9 bg-[#D4332B]/90 border-[#FBF3EA]"
          : "h-3 w-3 bg-[#D4332B] border-[#FBF3EA]";

  return (
    <div
      ref={cursorRef}
      data-cabillo-cursor="true"
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[100] hidden items-center justify-center rounded-full border-[1.5px] shadow-[0_2px_10px_rgba(23,9,9,0.28)] transition-[width,height,background-color,border-color,opacity,transform] duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:flex ${sizeClass} ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {variant === "view" && (
        <span className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase">
          View
        </span>
      )}
      {variant === "plus" && (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
      )}
    </div>
  );
}
