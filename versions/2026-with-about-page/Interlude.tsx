import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { RENDER } from "@/lib/data";
import { MaskText } from "@/components/Primitives";

export default function Interlude() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.04, 1.14]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-2.5, 2.5]);

  return (
    <section
      ref={ref}
      className="relative flex h-[86vh] items-center justify-center overflow-hidden bg-cream"
    >
      <motion.div style={{ y, scale, rotate }} className="absolute inset-0">
        <img
          src={RENDER.phoneStand}
          alt="Volta One standing upright on a cream studio background"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-cream/70 via-cream/20 to-cream/80" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <span className="eyebrow text-ember">Small batches · Big numbers</span>
        <h2 className="mt-6 max-w-2xl font-display text-[10vw] leading-[1.02] text-cocoa sm:text-[3.4rem]">
          <MaskText text="A phone that disappears into your hand." />
        </h2>

        <motion.a
          href="#craft"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 flex h-28 w-28 items-center justify-center"
        >
          <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full">
            <defs>
              <path
                id="volta-circle"
                d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
              />
            </defs>
            <text className="fill-cocoa/80 text-[12.5px] tracking-[0.32em] uppercase">
              <textPath href="#volta-circle" startOffset="0%">
                Engineered in Rotterdam · Since 2014 ·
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
