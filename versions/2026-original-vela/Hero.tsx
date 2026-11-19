import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImg from "@/assets/hero-box.jpg";
import { PALETTE } from "@/lib/data";
import { EASE } from "@/lib/motion";

const LINES = ["MORE THAN", "JUST A", "TREAT."];

const STATS = [
  { k: "72h", v: "slow conch" },
  { k: "24", v: "truffles a box" },
  { k: "100%", v: "cacao butter" },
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
      className="grain relative min-h-[100svh] overflow-hidden bg-cocoa-deep"
    >
      {/* parallax photograph */}
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
        <motion.img
          src={heroImg}
          alt="Box of hand-crafted chocolate truffles on cream linen"
          className="h-full w-full object-cover"
          initial={{ scale: 1.22, filter: "brightness(0.55)" }}
          animate={ready ? { scale: 1, filter: "brightness(1)" } : {}}
          transition={{ duration: 2.1, ease: EASE }}
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-cocoa-ink via-cocoa-ink/45 to-cocoa-deep/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-cocoa-ink/85 via-transparent to-transparent" />

      {/* floating palette cards */}
      <div className="pointer-events-none absolute right-8 top-[14%] z-20 hidden w-[30vw] max-w-[150px] flex-col gap-3 sm:flex">
        {PALETTE.map((c, i) => (
          <motion.div
            key={c.hex}
            initial={{ opacity: 0, x: 60, rotate: 4 }}
            animate={ready ? { opacity: 1, x: 0, rotate: 0 } : {}}
            transition={{ duration: 1.1, ease: EASE, delay: 1.15 + i * 0.16 }}
          >
            <div
              className={`animate-float-slow rounded-[3px] px-3 py-3 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.75)] ${
                i === 1 ? "animate-float-slower" : ""
              }`}
              style={{
                animationDelay: `${i * 1.4}s`,
                backgroundColor: c.hex,
                color: c.dark ? "#F8FAE7" : "#4B342E",
              }}
            >
              <p className="font-display text-[0.72rem] leading-tight">{c.name}</p>
              <p className="mt-1.5 text-[0.45rem] tracking-[0.16em] opacity-70">{c.hex}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* copy */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 flex min-h-[100svh] flex-col justify-end px-6 pb-24 pt-40 sm:px-10 lg:px-16"
      >
        <motion.div
          className="mb-6 flex items-center gap-3"
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
        >
          <span className="h-[1px] w-8 bg-ember" />
          <span className="eyebrow text-cream/70">The Art of Slow Chocolate</span>
        </motion.div>

        <h1 className="font-display text-[15vw] leading-[0.88] tracking-[-0.02em] text-cream sm:text-[11vw] lg:text-[7.5rem]">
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
          className="mt-6 max-w-[19rem] text-[0.86rem] leading-relaxed text-cream/70 sm:max-w-md sm:text-base"
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 0.95 }}
        >
          Thoughtfully curated, masterfully tempered, and made in batches small
          enough to sign by hand. This is chocolate with a pulse.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 26 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 1.1 }}
        >
          <a
            href="#collection"
            className="group relative overflow-hidden rounded-full bg-cream px-7 py-4 text-[0.65rem] tracking-[0.22em] text-cocoa uppercase"
          >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-cream">
              Explore the collection
            </span>
            <span className="absolute inset-0 translate-y-full bg-ember transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
          </a>
          <a
            href="#craft"
            className="rounded-full border border-cream/30 px-7 py-4 text-[0.65rem] tracking-[0.22em] text-cream/85 uppercase transition-colors duration-500 hover:border-ember hover:text-ember-soft"
          >
            Our craft
          </a>
        </motion.div>

        {/* palette chips (mobile) */}
        <motion.div
          className="mt-9 flex flex-wrap gap-2 sm:hidden"
          initial={{ opacity: 0, y: 22 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 1.3 }}
        >
          {PALETTE.map((c) => (
            <span
              key={c.hex}
              className="flex items-center gap-2 rounded-full border border-cream/15 bg-cocoa-ink/35 py-2 pl-2 pr-3 backdrop-blur-sm"
            >
              <span
                className="h-4 w-4 rounded-full ring-1 ring-cream/25"
                style={{ backgroundColor: c.hex }}
              />
              <span className="text-[0.5rem] tracking-[0.18em] text-cream/65 uppercase">
                {c.name} · {c.hex}
              </span>
            </span>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-cream/12 pt-6"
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

      {/* scroll cue */}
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
