import { animate, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/motion";

const LETTERS = ["V", "E", "L", "A"];

export default function Preloader({ onFinish }: { onFinish: () => void }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => setPct(Math.round(v)),
      onComplete: () => window.setTimeout(onFinish, 280),
    });
    return () => controls.stop();
  }, [onFinish]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-cocoa-deep px-7 py-10"
      exit={{ y: "-100%" }}
      transition={{ duration: 1.05, ease: EASE }}
    >
      {/* trailing cream curtain for a two-tone lift */}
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
          Crafted Chocolate
        </motion.span>
        <motion.span
          className="eyebrow text-ember-soft"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.8 }}
        >
          Est. 1998
        </motion.span>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="flex overflow-hidden">
          {LETTERS.map((l, i) => (
            <motion.span
              key={l}
              className="font-display text-[19vw] leading-[0.9] text-cream sm:text-8xl"
              initial={{ y: "115%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.09 }}
            >
              {l}
            </motion.span>
          ))}
        </div>
        <motion.p
          className="mt-3 max-w-[16rem] text-center text-[0.7rem] leading-relaxed tracking-[0.18em] text-cream/45 uppercase"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.9, ease: EASE }}
        >
          Tempering the good stuff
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
        <span className="eyebrow text-cream/35">Single origin · Small batch</span>
      </div>
    </motion.div>
  );
}
