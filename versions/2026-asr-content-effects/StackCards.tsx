import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { CARDS } from "@/lib/data";
import { MaskText } from "@/components/Primitives";

export default function StackCards() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { scrollY } = useScroll();

  /**
   * Cards are direct siblings inside one container, so each one's containing
   * block is the whole group — that is what lets them pile up as you scroll.
   * As the next card arrives, the current one recedes.
   */
  const measure = useCallback(() => {
    const vh = window.innerHeight;
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const next = cardRefs.current[i + 1];
      if (!next) {
        el.style.transform = "scale(1)";
        return;
      }
      const gap = next.getBoundingClientRect().top - el.getBoundingClientRect().top;
      const k = Math.min(1, Math.max(0, 1 - gap / (vh * 0.6)));
      el.style.transform = `scale(${1 - k * 0.06})`;
    });
  }, []);

  useMotionValueEvent(scrollY, "change", measure);

  useEffect(() => {
    measure();
    const t = window.setTimeout(measure, 500);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return (
    <section className="bg-cream px-6 pb-28 pt-8 sm:px-10 sm:pb-36">
      <div className="mx-auto max-w-3xl">
        <div className="mb-16">
          <span className="eyebrow text-ember">The Volta Standard</span>
          <h2 className="mt-4 font-display text-[11vw] leading-[0.94] text-cocoa sm:text-6xl">
            <MaskText text="Four promises," />
            <br />
            <span className="text-stroke-cocoa">
              <MaskText text="in writing." delay={0.1} />
            </span>
          </h2>
        </div>

        {/* single container = shared containing block for every sticky card */}
        <div>
          {CARDS.map((c, i) => (
            <div
              key={c.n}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              style={{ top: `${15 + i * 4}vh` }}
              className="sticky mb-[8vh] origin-top will-change-transform last:mb-0"
            >
              <motion.div
                initial={{ opacity: 0, y: 54 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={`min-h-[300px] rounded-[30px] px-7 py-9 shadow-[0_22px_50px_rgba(36,24,22,0.28)] sm:px-12 sm:py-12 ${c.tone}`}
              >
                <span className="block font-display text-[clamp(56px,10vw,90px)] leading-[0.85] opacity-35">
                  {c.n}
                </span>
                <h3 className="mt-3 font-display text-[clamp(28px,5.4vw,48px)] leading-[1.05] tracking-[-0.01em]">
                  {c.title}
                </h3>
                <p className="mt-3 max-w-lg text-[0.92rem] leading-relaxed opacity-80 sm:text-[1.02rem]">
                  {c.body}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
