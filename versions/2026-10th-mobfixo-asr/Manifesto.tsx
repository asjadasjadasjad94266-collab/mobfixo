import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { BRAND, EMBER_WORDS } from "@/lib/data";

const TEXT = `Every phone carries your photos, your work and your people. So we repair it with genuine-grade parts, honest fixed prices and zero surprises. Our promise is simple — we will fix it, till we make it.`;

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [8, 0]);
  const isEmber = EMBER_WORDS.includes(children.toLowerCase());

  return (
    <motion.span
      style={{ opacity, y }}
      className={`mr-[0.26em] inline-block will-change-transform ${
        isEmber ? "text-ember" : ""
      }`}
    >
      {children}
    </motion.span>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.45"],
  });

  const words = TEXT.split(" ");
  const { scrollYProgress: page } = useScroll();
  const lineScale = useTransform(page, [0.02, 0.12], [0, 1]);

  return (
    <section className="relative bg-espresso px-6 pb-24 pt-20 sm:px-10 sm:pb-32 sm:pt-28">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center gap-4">
          <motion.span
            style={{ scaleX: lineScale }}
            className="h-[1px] w-14 origin-left bg-ember"
          />
          <span className="eyebrow text-cream/50">Our introduction</span>
        </div>

        <p
          ref={ref}
          className="font-display text-[7vw] leading-[1.18] tracking-[-0.01em] text-cream sm:text-[2.5rem]"
        >
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </p>

        <div className="mt-12 grid gap-6 border-t border-cream/12 pt-8 sm:grid-cols-2">
          <p className="text-[0.72rem] leading-relaxed tracking-[0.14em] text-muted-dark uppercase">
            {BRAND.tagline}
            <br />
            <span className="text-cream/75">The MobFixo promise — in writing</span>
          </p>
          <p className="text-[0.85rem] leading-relaxed text-cream/55">
            A walk-in service centre in Dwarka, Delhi serving Palam Extension,
            Uttam Nagar and the wider NCR. Walk in, or book a slot online.
          </p>
        </div>
      </div>
    </section>
  );
}
