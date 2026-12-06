"use client";

import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const MARQUEE_TEXT =
  "HAIR CUT • COLOUR • REBONDING • STRAIGHTENING • FACIAL • WAXING • MANICURE • PEDICURE •";

function wrapValue(min: number, max: number, value: number): number {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

export function MarqueeStrip() {
  const prefersReduced = useReducedMotion();
  const [touched, setTouched] = useState(false);
  const baseX = useMotionValue(0);
  const directionFactor = useRef<number>(1);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });

  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;

    const currentVelocity = velocityFactor.get();

    // Reverse horizontal drift direction when scrolling up, restore on scroll down
    if (currentVelocity < -0.05) {
      directionFactor.current = -1;
    } else if (currentVelocity > 0.05) {
      directionFactor.current = 1;
    }

    // Base speed in % per second across a 2-track strip (-50% to 0%)
    const baseSpeed = -2.8;
    let moveBy = directionFactor.current * baseSpeed * (delta / 1000);
    moveBy +=
      directionFactor.current *
      moveBy *
      Math.min(Math.abs(currentVelocity), 3.5);

    baseX.set(wrapValue(-50, 0, baseX.get() + moveBy));
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <section
      aria-label="Salon Services Ticker"
      data-touched={touched ? "true" : "false"}
      onTouchStart={() => setTouched(true)}
      onTouchEnd={() => setTouched(false)}
      onTouchCancel={() => setTouched(false)}
      className="section-cream group relative overflow-hidden border-y border-brand-ink/15 py-5 select-none sm:py-7"
    >
      <motion.div
        style={prefersReduced ? undefined : { x }}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            aria-hidden={copyIdx === 1}
            className="flex shrink-0 items-center"
          >
            <span className="cabillo-marquee-text cabillo-display px-4 text-[clamp(2.4rem,6.5vw,5.5rem)] leading-none tracking-[-0.03em] whitespace-nowrap uppercase transition-colors duration-500 group-hover:text-brand-red">
              {MARQUEE_TEXT}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
