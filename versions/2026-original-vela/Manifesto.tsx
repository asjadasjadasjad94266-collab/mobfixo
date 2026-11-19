import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { EMBER_WORDS } from "@/lib/data";

const TEXT =
  "We buy direct from one co-operative, roast in tiny drums, and conch for five slow days. Chocolate should taste like the place it came from — not like a factory.";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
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
    <section className="relative bg-cream px-6 pb-24 pt-20 sm:px-10 sm:pb-32 sm:pt-28">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center gap-4">
          <motion.span
            style={{ scaleX: lineScale }}
            className="h-[1px] w-14 origin-left bg-ember"
          />
          <span className="eyebrow text-cocoa/50">Our philosophy</span>
        </div>

        <p
          ref={ref}
          className="font-display text-[7.4vw] leading-[1.16] tracking-[-0.01em] text-cocoa sm:text-[2.6rem]"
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

        <div className="mt-12 flex items-center gap-5">
          <div className="flex -space-x-3">
            {["#4B342E", "#C05600", "#F8FAE7"].map((c) => (
              <span
                key={c}
                className="h-9 w-9 rounded-full border border-cream shadow-sm"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <p className="text-[0.72rem] leading-relaxed tracking-[0.14em] text-cocoa/55 uppercase">
            Three colours, one obsession
            <br />
            <span className="text-cocoa/80">Elena Vela — founder &amp; head chocolatier</span>
          </p>
        </div>
      </div>
    </section>
  );
}
