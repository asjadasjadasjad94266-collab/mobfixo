import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { RENDER, PALETTE } from "@/lib/data";
import { EASE } from "@/lib/motion";

const LINES = ["MORE THAN", "JUST A", "PHONE."];

const STATS = [
  { k: "120Hz", v: "LTPO panel" },
  { k: "5,200", v: "mAh cell" },
  { k: "7 yrs", v: "of updates" },
];

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.24]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative min-h-[100svh] overflow-hidden bg-espresso-ink"
    >
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
        <motion.img
          src={RENDER.exploded}
          alt="Exploded technical render of the Volta One smartphone"
          className="h-full w-full object-cover"
          initial={{ scale: 1.22, filter: "brightness(0.5)" }}
          animate={ready ? { scale: 1, filter: "brightness(0.9)" } : {}}
          transition={{ duration: 2.1, ease: EASE }}
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-espresso-ink via-espresso-ink/50 to-espresso/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-ink/90 via-espresso-ink/30 to-transparent" />

      {/* floating finish cards */}
      <div className="pointer-events-none absolute right-3 top-[13%] z-20 flex w-[28vw] max-w-[150px] flex-col gap-2 sm:right-8 sm:top-[13%] sm:w-[30vw] sm:gap-3">
        {PALETTE.map((c, i) => (
          <motion.div
            key={c.hex}
            initial={{ opacity: 0, x: 60, rotate: 4 }}
            animate={ready ? { opacity: 1, x: 0, rotate: 0 } : {}}
            transition={{ duration: 1.1, ease: EASE, delay: 1.1 + i * 0.16 }}
          >
            <div
              className={`animate-float-slow rounded-[3px] px-2.5 py-2 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.75)] sm:px-3 sm:py-2.5 ${
                i === 1 ? "animate-float-slower" : ""
              }`}
              style={{
                animationDelay: `${i * 1.4}s`,
                backgroundColor: c.hex,
                color: c.dark ? "#F8FAE7" : "#4B342E",
              }}
            >
              <p className="font-display text-[0.62rem] leading-tight sm:text-[0.74rem]">
                {c.name}
              </p>
              <p className="mt-1 text-[0.4rem] tracking-[0.16em] opacity-70 sm:text-[0.45rem]">
                {c.hex}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 flex min-h-[100svh] flex-col justify-end px-6 pb-24 pt-32 sm:px-10 lg:px-16"
      >
        <motion.div
          className="mb-6 flex items-center gap-3"
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
        >
          <span className="h-[1px] w-8 bg-ember" />
          <span className="eyebrow text-cream/70">The Art of Precision Mobile</span>
        </motion.div>

        <h1 className="font-display text-[11.5vw] leading-[0.9] tracking-[-0.02em] text-cream sm:text-[9vw] lg:text-[6.5rem]">
          {LINES.map((line, li) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${li === 2 ? "text-ember-soft" : ""}`}
                initial={{ y: "110%" }}
                animate={ready ? { y: "0%" } : {}}
                transition={{ duration: 1.15, ease: EASE, delay: 0.35 + li * 0.13 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-6 max-w-[17rem] text-[0.9rem] leading-relaxed text-cream/70 sm:max-w-lg sm:text-base"
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 0.95 }}
        >
          Machined from a single billet of titanium, tuned by hand, and built in
          batches small enough to test every unit twice.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 26 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 1.1 }}
        >
          <a
            href="#collection"
            className="shine group relative overflow-hidden rounded-full bg-cream px-7 py-4 text-[0.65rem] tracking-[0.22em] text-cocoa uppercase"
          >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-cream">
              Explore the lineup
            </span>
            <span className="absolute inset-0 translate-y-full bg-ember transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
          </a>
          <a
            href="#craft"
            className="ring-draw rounded-full border border-cream/30 px-7 py-4 text-[0.65rem] tracking-[0.22em] text-cream/85 uppercase transition-colors duration-500 hover:border-ember hover:text-ember-soft"
          >
            The engineering
          </a>
        </motion.div>

        <motion.div
          className="mt-11 flex flex-wrap gap-x-8 gap-y-3 border-t border-cream/12 pt-6"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 1.35 }}
        >
          {STATS.map((s) => (
            <div key={s.k} className="flex items-baseline gap-2">
              <span className="font-display text-2xl text-cream">{s.k}</span>
              <span className="text-[0.6rem] tracking-[0.2em] text-cream/45 uppercase">
                {s.v}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2"
      >
        <motion.div
          className="flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ delay: 1.7, duration: 0.8 }}
        >
          <span className="relative flex h-9 w-9 items-center justify-center">
            <span className="animate-pulse-ring absolute inset-0 rounded-full border border-ember" />
            <span className="h-1.5 w-1.5 rounded-full bg-ember-soft" />
          </span>
          <span className="text-[0.5rem] tracking-[0.3em] text-cream/45 uppercase">
            Scroll
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
