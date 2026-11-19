import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { IMG } from "@/lib/data";
import { MaskText } from "@/components/Primitives";

export default function Interlude() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.05, 1.18]);

  return (
    <section
      ref={ref}
      className="grain relative flex h-[82vh] items-center justify-center overflow-hidden bg-cocoa-ink"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={IMG.floral}
          alt="Chocolate truffles styled with dried florals"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-cocoa-ink/65" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <span className="eyebrow text-ember-soft">Small batches · Big feelings</span>
        <h2 className="mt-6 max-w-2xl font-display text-[10vw] leading-[1.02] text-cream sm:text-[3.4rem]">
          <MaskText text="Chocolate that remembers where it came from." />
        </h2>

        <motion.a
          href="#craft"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 flex h-28 w-28 items-center justify-center"
        >
          <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full">
            <defs>
              <path
                id="vela-circle"
                d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
              />
            </defs>
            <text className="fill-cream/80 text-[12.5px] tracking-[0.32em] uppercase">
              <textPath href="#vela-circle" startOffset="0%">
                Crafted in San Francisco · Since 1998 ·
              </textPath>
            </text>
          </svg>
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ember text-cream">
            ↓
          </span>
        </motion.a>
      </div>
    </section>
  );
}
