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
    <section ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden bg-[linear-gradient(180deg,#f3c9a0_0%,#C05600_60%,#4B342E_100%)] text-center">
        {/* revealed content */}
        <motion.div style={{ scale: contentScale }} className="relative z-10 px-7">
          <span className="eyebrow text-cream/75">No fix, no fee</span>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-[12vw] leading-[0.98] text-cream sm:text-[4.5rem]">
            <MaskText text="Your next Volta is" />
            <br />
            <span className="italic">
              <MaskText text="one tap" delay={0.1} />
            </span>{" "}
            <MaskText text="away." delay={0.16} />
          </h2>
          <p className="mx-auto mt-6 max-w-sm text-[0.9rem] leading-relaxed text-cream/80">
            Free 48-hour burn-in report with every unit. Thirty days to change
            your mind.
          </p>
          <a
            href="#collection"
            className="mt-9 inline-block rounded-none bg-cream px-8 py-4 text-[0.65rem] font-bold tracking-[0.18em] text-cocoa uppercase transition-transform duration-300 hover:-translate-y-0.5"
          >
            Reserve your Volta
          </a>
        </motion.div>

        {/* left door */}
        <motion.div
          style={{ x: leftX }}
          className="absolute inset-y-0 left-0 z-20 grid w-1/2 place-items-center bg-espresso"
        >
          <motion.span
            style={{ opacity: labelOpacity }}
            className="translate-x-1/2 font-display text-[clamp(44px,9vw,96px)] leading-none text-cream/30"
          >
            VOL
          </motion.span>
        </motion.div>

        {/* right door */}
        <motion.div
          style={{ x: rightX }}
          className="absolute inset-y-0 right-0 z-20 grid w-1/2 place-items-center bg-espresso"
        >
          <motion.span
            style={{ opacity: labelOpacity }}
            className="-translate-x-1/2 font-display text-[clamp(44px,9vw,96px)] leading-none text-cream/30"
          >
            TA
          </motion.span>
        </motion.div>

        {/* centre seam, fades as the doors part */}
        <motion.span
          style={{ opacity: seamOpacity }}
          className="absolute inset-y-0 left-1/2 z-30 w-[1px] -translate-x-1/2 bg-cream/10"
        />
      </div>
    </section>
  );
}
