import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { MaskText } from "@/components/Primitives";

export default function Doors() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  /** doors hold shut for a moment, then part at an accelerated rate */
  const raw = useTransform(scrollYProgress, (v) =>
    Math.min(1, Math.max(0, v * 2.2 - 0.15))
  );
  const d = useSpring(raw, { stiffness: 130, damping: 26, mass: 0.4 });

  const leftX = useTransform(d, (v) => `${v * -100}%`);
  const rightX = useTransform(d, (v) => `${v * 100}%`);
  const labelOpacity = useTransform(d, [0, 0.5], [1, 0]);
  const contentScale = useTransform(d, [0, 1], [1.08, 1]);
  const seamOpacity = useTransform(d, [0, 0.35], [1, 0]);

  return (
    <section ref={ref} id="walkin" className="relative h-[220vh]">
      <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden bg-[linear-gradient(180deg,#f3c9a0_0%,#C05600_60%,#4B342E_100%)] text-center">
        <motion.div style={{ scale: contentScale }} className="relative z-10 px-7">
          <span className="eyebrow text-cream/75">
            Free diagnosis · No fix, no fee
          </span>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(36px,8.5vw,78px)] leading-[1.02] tracking-[-0.02em] text-white">
            <MaskText text="Your phone is" />
            <br />
            <span className="italic text-cream">
              <MaskText text="one tap" delay={0.1} />
            </span>{" "}
            <MaskText text="from fixed." delay={0.16} />
          </h2>
          <p className="mx-auto mt-4 mb-8 max-w-sm text-[0.95rem] leading-relaxed text-cream/85">
            Walk in to Ramphal Chowk, Sector 7 — or book online and we call you
            back in 15 minutes.
          </p>
          <a
            href="#book"
            className="inline-block rounded-full bg-cream px-8 py-3.5 text-[0.95rem] font-bold text-cocoa transition-transform duration-300 hover:-translate-y-0.5"
          >
            Book a repair
          </a>
        </motion.div>

        <motion.div
          style={{ x: leftX }}
          className="absolute inset-y-0 left-0 z-20 grid w-1/2 place-items-center bg-espresso"
        >
          <motion.span
            style={{ opacity: labelOpacity }}
            className="translate-x-1/2 font-display text-[clamp(40px,8.5vw,92px)] leading-none text-cream/30"
          >
            MOB
          </motion.span>
        </motion.div>

        <motion.div
          style={{ x: rightX }}
          className="absolute inset-y-0 right-0 z-20 grid w-1/2 place-items-center bg-espresso"
        >
          <motion.span
            style={{ opacity: labelOpacity }}
            className="-translate-x-1/2 font-display text-[clamp(40px,8.5vw,92px)] leading-none text-cream/30"
          >
            FIXO
          </motion.span>
        </motion.div>

        <motion.span
          style={{ opacity: seamOpacity }}
          className="absolute inset-y-0 left-1/2 z-30 w-[1px] -translate-x-1/2 bg-cream/10"
        />
      </div>
    </section>
  );
}
