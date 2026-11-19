import type { Variants } from "framer-motion";

/** Signature easing — fast start, long silky settle. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const riseIn: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease: EASE },
  },
};

export const stagger = (children = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: children, delayChildren: delay },
  },
});

export const VIEWPORT = { once: true, amount: 0.25 } as const;
