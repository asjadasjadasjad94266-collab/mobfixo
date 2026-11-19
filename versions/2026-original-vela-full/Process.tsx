import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { STEPS } from "@/lib/data";
import { EASE } from "@/lib/motion";
import { MaskText } from "@/components/Primitives";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(STEPS.length - 1, Math.floor(v * STEPS.length * 1.05));
    setActive(idx);
  });

  return (
    <section id="craft" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="mb-16 flex flex-col gap-5">
          <span className="eyebrow text-ember">From Bean to Bliss</span>
          <h2 className="font-display text-[11vw] leading-[0.92] text-cocoa sm:text-6xl">
            <MaskText text="Four steps," />
            <br />
            <span className="text-stroke-cocoa">
              <MaskText text="zero shortcuts." delay={0.1} />
            </span>
          </h2>
        </div>

        <div ref={ref} className="grid gap-10 md:grid-cols-2 md:gap-14">
          {/* sticky visual */}
          <div className="md:sticky md:top-28 md:h-[70vh]">
            <div className="relative h-[46vh] overflow-hidden rounded-sm bg-cocoa-deep md:h-full">
              <AnimatePresence mode="sync">
                {STEPS.map((s, i) => (
                  <motion.img
                    key={s.n}
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={false}
                    animate={{
                      opacity: i === active ? 1 : 0,
                      scale: i === active ? 1 : 1.08,
                    }}
                    transition={{ duration: 0.9, ease: EASE }}
                  />
                ))}
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa-ink/80 via-transparent to-cocoa-ink/20" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <motion.span
                  key={`label-${active}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="font-display text-3xl text-cream"
                >
                  {STEPS[active].title}
                </motion.span>
                <span className="font-display text-4xl text-ember-soft">
                  {STEPS[active].n}
                </span>
              </div>
            </div>
          </div>

          {/* steps */}
          <div className="relative pl-8">
            {/* progress rail */}
            <div className="absolute left-[5px] top-0 h-full w-[1.5px] bg-cocoa/12">
              <motion.div
                style={{ scaleY: scrollYProgress }}
                className="h-full w-full origin-top bg-ember"
              />
            </div>

            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="relative min-h-[46vh] pb-16 last:pb-0 md:min-h-[52vh]"
              >
                <motion.span
                  className="absolute -left-8 top-2 h-3 w-3 rounded-full border border-cream"
                  animate={{
                    backgroundColor: i <= active ? "#C05600" : "#eee8d2",
                    scale: i === active ? 1.35 : 1,
                  }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
                <span className="font-display text-[13vw] leading-none text-cocoa/10 sm:text-6xl">
                  {s.n}
                </span>
                <h3 className="mt-2 font-display text-3xl text-cocoa sm:text-4xl">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-sm text-[0.88rem] leading-relaxed text-cocoa/65">
                  {s.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
