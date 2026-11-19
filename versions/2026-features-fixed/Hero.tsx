import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { RENDER, PALETTE } from "@/lib/data";
import { EASE } from "@/lib/motion";

const LINES = ["YOUR PHONE,", "FIXED WHILE", "YOU WAIT."];

const STATS = [
  { k: "45 min", v: "avg. screen fix" },
  { k: "90 days", v: "warranty" },
  { k: "32k+", v: "devices repaired" },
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
          alt="Disassembled smartphone showing its internal components on a work bench"
          className="h-full w-full object-cover"
          initial={{ scale: 1.22, filter: "brightness(0.5)" }}
          animate={ready ? { scale: 1, filter: "brightness(0.85)" } : {}}
          transition={{ duration: 2.1, ease: EASE }}
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-espresso-ink via-espresso-ink/50 to-espresso/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-ink/90 via-espresso-ink/30 to-transparent" />

      {/* floating grade cards */}
      <div className="pointer-events-none absolute right-8 top-[13%] z-20 hidden w-[30vw] max-w-[158px] flex-col gap-3 lg:flex">
        {PALETTE.map((c, i) => (
          <motion.div
            key={c.code}
            initial={{ opacity: 0, x: 60, rotate: 4 }}
            animate={ready ? { opacity: 1, x: 0, rotate: 0 } : {}}
            transition={{ duration: 1.1, ease: EASE, delay: 1.1 + i * 0.16 }}
          >
            <div
              className={`animate-float-slow rounded-[3px] px-3 py-2.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.75)] ${
                i === 1 ? "animate-float-slower" : ""
              }`}
              style={{
                animationDelay: `${i * 1.4}s`,
                backgroundColor: c.dark ? "#4B342E" : "#F8FAE7",
                color: c.dark ? "#F8FAE7" : "#4B342E",
              }}
            >
              <p className="font-display text-[0.74rem] leading-tight">{c.name}</p>
              <p className="mt-1.5 text-[0.45rem] tracking-[0.16em] opacity-70">
                {c.code}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 flex min-h-[100svh] flex-col justify-end px-6 pb-28 pt-36 sm:px-10 lg:px-16"
      >
        <motion.div
          className="mb-6 flex items-center gap-3"
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
        >
          <span className="h-[1px] w-8 bg-ember" />
          <span className="eyebrow text-cream/70">
            Ramphal Chowk · Sector 7 Dwarka
          </span>
        </motion.div>

        <h1 className="font-display text-[13vw] leading-[0.9] tracking-[-0.02em] text-cream sm:text-[9vw] lg:text-[6.5rem]">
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
          className="mt-6 max-w-[19rem] text-[0.9rem] leading-relaxed text-cream/70 sm:max-w-lg sm:text-base"
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 0.95 }}
        >
          Cracked screen, dead battery, water damage or a board nobody else could
          fix. Most repairs are done in under an hour — with a 90-day warranty in
          your hand.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 26 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 1.1 }}
        >
          <a
            href="#services"
            className="rounded-full bg-ember px-7 py-4 text-[0.65rem] font-medium tracking-[0.22em] text-cream uppercase transition-transform duration-300 hover:-translate-y-0.5"
          >
            Get a free quote
          </a>
          <a
            href="#how"
            className="rounded-full border border-cream/30 px-7 py-4 text-[0.65rem] tracking-[0.22em] text-cream/85 uppercase transition-colors duration-500 hover:border-ember hover:text-ember-soft"
          >
            How it works
          </a>
        </motion.div>

        {/* grade chips (mobile) */}
        <motion.div
          className="mt-9 flex flex-wrap gap-2 lg:hidden"
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 1.3 }}
        >
          {PALETTE.map((c) => (
            <span
              key={c.code}
              className="flex items-center gap-2 rounded-full border border-cream/15 bg-cocoa-ink/40 py-2 pl-2 pr-3 backdrop-blur-sm"
            >
              <span
                className="h-4 w-4 rounded-full ring-1 ring-cream/25"
                style={{ backgroundColor: c.dark ? "#4B342E" : "#F8FAE7" }}
              />
              <span className="text-[0.5rem] tracking-[0.18em] text-cream/65 uppercase">
                {c.name}
              </span>
            </span>
          ))}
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
