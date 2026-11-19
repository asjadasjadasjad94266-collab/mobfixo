import { motion, useMotionValue } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { VOICES } from "@/lib/data";
import { EASE } from "@/lib/motion";
import { Counter } from "@/components/Primitives";

function Stars() {
  return (
    <div className="flex items-center gap-1.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          fill="#C05600"
          className="h-[0.7em] w-[0.7em]"
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: EASE, delay: 0.1 + i * 0.08 }}
        >
          <path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9L12 2.5z" />
        </motion.svg>
      ))}
    </div>
  );
}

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

  const go = useCallback(
    (i: number) => setIndex(((i % VOICES.length) + VOICES.length) % VOICES.length),
    []
  );

  const onDragEnd = () => {
    go(Math.round(-dragX.get() / Math.max(1, width)));
  };

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % VOICES.length), 7000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="voices" className="relative overflow-hidden bg-espresso">
      {/* giant ghosted quotation mark, top-left */}
      <motion.span
        aria-hidden
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 1.2, ease: EASE }}
        className="pointer-events-none absolute left-4 top-14 font-display text-[9rem] leading-none text-ember/25 sm:left-8 sm:top-16 sm:text-[11rem]"
      >
        &ldquo;
      </motion.span>

      {/* quote stage — fills the viewport like the reference */}
      <div className="relative flex min-h-[100svh] items-center px-6 py-24 sm:px-10">
        <div className="mx-auto w-full max-w-3xl sm:ml-[8%]">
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
                  <Stars />

                  {/* italic serif quote */}
                  <p className="mt-7 font-display text-[7vw] italic leading-[1.24] text-cream sm:text-[2.5rem]">
                    {v.quote}
                  </p>

                  {/* orange dash + orange name + muted role */}
                  <footer className="mt-9 flex items-center gap-4">
                    <span className="h-[1px] w-8 shrink-0 bg-ember" />
                    <span>
                      <cite className="block text-[0.68rem] font-medium not-italic tracking-[0.24em] text-ember-soft uppercase">
                        {v.name}
                      </cite>
                      <span className="mt-1 block text-[0.78rem] text-muted-dark">
                        {v.role}
                      </span>
                    </span>
                  </footer>
                </blockquote>
              ))}
            </motion.div>
          </div>

          {/* dots — active one stretches into an ember pill */}
          <div className="mt-14 flex items-center gap-2.5">
            {VOICES.map((v, i) => (
              <button
                key={v.name}
                onClick={() => go(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className="h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  width: i === index ? 32 : 6,
                  backgroundColor: i === index ? "#C05600" : "rgba(248,250,231,0.22)",
                }}
              />
            ))}
            <span className="ml-3 text-[0.55rem] tracking-[0.26em] text-muted-dark uppercase">
              Swipe
            </span>
          </div>
        </div>
      </div>

      {/* stats band, separated by an espresso hairline */}
      <div className="border-t border-espresso-line">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-4 px-6 py-16 sm:px-10 sm:py-20">
          <div>
            <Counter
              to={12400}
              suffix="+"
              className="font-display text-[7vw] leading-none text-cream sm:text-4xl"
            />
            <p className="mt-3 text-[0.55rem] tracking-[0.2em] text-muted-dark uppercase">
              units shipped
            </p>
          </div>
          <div>
            <Counter
              to={96}
              suffix="%"
              className="font-display text-[7vw] leading-none text-cream sm:text-4xl"
            />
            <p className="mt-3 text-[0.55rem] tracking-[0.2em] text-muted-dark uppercase">
              reorder again
            </p>
          </div>
          <div>
            <span className="font-display text-[7vw] leading-none text-cream sm:text-4xl">
              4.9<span className="text-ember-soft">★</span>
            </span>
            <p className="mt-3 text-[0.55rem] tracking-[0.2em] text-muted-dark uppercase">
              avg. rating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
