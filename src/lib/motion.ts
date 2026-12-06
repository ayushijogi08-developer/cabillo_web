import type { Transition, Variants } from "framer-motion";

/**
 * Shared scroll viewport config.
 * Replays every time an element re-enters the viewport (scrolling both down and up).
 */
export const REPLAY_VIEWPORT = {
  once: false,
  amount: 0.3,
} as const;

export const TALL_REPLAY_VIEWPORT = {
  once: false,
  amount: 0.15,
} as const;

export const CABILLO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CABILLO_TRANSITION: Transition = {
  duration: 0.7,
  ease: CABILLO_EASE,
};

export const revealUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: CABILLO_TRANSITION,
  },
};

export const revealMaskVariants: Variants = {
  hidden: { opacity: 0, clipPath: "inset(12% 0% 0% 0%)" },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.8, ease: CABILLO_EASE },
  },
};
