import { motion, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { VOICES } from "@/lib/data";
import { EASE } from "@/lib/motion";
import { Counter, MaskText } from "@/components/Primitives";

export default function Voices() {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);

  useEffect(() => {
    const measure = () => {
      if (wrapRef.current) setWidth(wrapRef.current.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const onDragEnd = () => {
    const next = Math.round(-dragX.get() / Math.max(1, width));
    setIndex(Math.min(VOICES.length - 1, Math.max(0, next)));
  };

  return (
    <section id="voices" className="relative overflow-hidden bg-cocoa py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <span className="eyebrow text-ember-soft">Voices</span>
            <h2 className="mt-4 font-display text-[10vw] leading-[0.95] text-cream sm:text-5xl">
              <MaskText text="Kind words," />
              <br />
              <span className="text-stroke-cream">
                <MaskText text="full mouths." delay={0.1} />
              </span>
            </h2>
          </div>
          <span className="hidden font-display text-[7rem] leading-none text-ember/30 sm:block">
            &rdquo;
          </span>
        </div>

        <div ref={wrapRef} className="overflow-hidden">
          <motion.div
            className="flex cursor-grab touch-pan-y active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: -width * (VOICES.length - 1), right: 0 }}
            dragElastic={0.16}
            style={{ x: dragX }}
            onDragEnd={onDragEnd}
            animate={{ x: -index * width }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {VOICES.map((v, i) => (
              <blockquote
                key={v.name}
                className="w-full shrink-0 pr-2 sm:pr-10"
                aria-hidden={i !== index}
              >
                <p className="font-display text-[7vw] leading-[1.18] text-cream sm:text-[2.4rem]">
                  &ldquo;{v.quote}&rdquo;
                </p>
                <footer className="mt-8 flex items-center gap-4">
                  <span className="h-10 w-10 rounded-full bg-gradient-to-br from-ember to-cocoa" />
                  <span>
                    <span className="block text-[0.78rem] tracking-[0.12em] text-cream uppercase">
                      {v.name}
                    </span>
                    <span className="block text-[0.68rem] text-cream/45">{v.role}</span>
                  </span>
                </footer>
              </blockquote>
            ))}
          </motion.div>
        </div>

        {/* dots */}
        <div className="mt-10 flex items-center gap-2">
          {VOICES.map((v, i) => (
            <button
              key={v.name}
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className="h-[3px] rounded-full transition-all duration-500"
              style={{
                width: i === index ? 44 : 18,
                backgroundColor: i === index ? "#C05600" : "rgba(248,250,231,0.25)",
              }}
            />
          ))}
          <span className="ml-3 text-[0.55rem] tracking-[0.26em] text-cream/35 uppercase">
            Swipe
          </span>
        </div>

        {/* stats */}
        <div className="mt-16 grid grid-cols-3 gap-4 border-t border-cream/12 pt-10">
          <div>
            <Counter
              to={12400}
              suffix="+"
              className="font-display text-[7vw] leading-none text-cream sm:text-4xl"
            />
            <p className="mt-2 text-[0.55rem] tracking-[0.2em] text-cream/45 uppercase">
              boxes shipped
            </p>
          </div>
          <div>
            <Counter
              to={96}
              suffix="%"
              className="font-display text-[7vw] leading-none text-cream sm:text-4xl"
            />
            <p className="mt-2 text-[0.55rem] tracking-[0.2em] text-cream/45 uppercase">
              reorder again
            </p>
          </div>
          <div>
            <span className="font-display text-[7vw] leading-none text-cream sm:text-4xl">
              4.9<span className="text-ember-soft">★</span>
            </span>
            <p className="mt-2 text-[0.55rem] tracking-[0.2em] text-cream/45 uppercase">
              avg. rating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
