import { animate, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/motion";

const LETTERS = ["M", "O", "B", "F", "I", "X", "O"];

export default function Preloader({ onFinish }: { onFinish: () => void }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => setPct(Math.round(v)),
      onComplete: () => window.setTimeout(onFinish, 260),
    });
    return () => controls.stop();
  }, [onFinish]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-espresso-ink px-6 py-9 sm:px-10"
      exit={{ y: "-100%" }}
      transition={{ duration: 1.05, ease: EASE }}
    >
      <motion.div
        className="absolute inset-0 bg-cocoa-ink"
        exit={{ y: "-100%" }}
        transition={{ duration: 1.05, ease: EASE, delay: 0.12 }}
      />

      <div className="relative flex items-start justify-between">
        <motion.span
          className="eyebrow text-cream/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Mobile Repair Experts
        </motion.span>
        <motion.span
          className="eyebrow text-ember-soft"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.8 }}
        >
          Dwarka · Delhi
        </motion.span>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="flex overflow-hidden">
          {LETTERS.map((l, i) => (
            <motion.span
              key={l + i}
              className="font-display text-[13vw] leading-[0.9] text-cream sm:text-7xl"
              initial={{ y: "115%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 1, ease: EASE, delay: 0.12 + i * 0.07 }}
            >
              {l}
            </motion.span>
          ))}
        </div>
        <motion.p
          className="mt-4 max-w-[18rem] text-center text-[0.7rem] leading-relaxed tracking-[0.18em] text-cream/45 uppercase"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.9, ease: EASE }}
        >
          We will fix it, till we make it
        </motion.p>

        <div className="mt-9 h-[2px] w-40 overflow-hidden bg-cream/15">
          <motion.div className="h-full bg-ember" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="relative flex items-end justify-between">
        <span className="font-display text-4xl text-cream/80">
          {pct}
          <span className="text-ember-soft">%</span>
        </span>
        <span className="eyebrow text-cream/35">Free diagnosis · 90-day warranty</span>
      </div>
    </motion.div>
  );
}
