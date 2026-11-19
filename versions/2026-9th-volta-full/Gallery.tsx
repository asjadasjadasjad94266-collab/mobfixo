import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { PLATES } from "@/lib/data";
import { MaskText } from "@/components/Primitives";

export default function Gallery() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { scrollY } = useScroll();

  /** identical mechanic to the promise stack — pinned, then receding */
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
      el.style.transform = `scale(${1 - k * 0.05})`;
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
    <section id="gallery" className="bg-cream py-24 sm:py-32">
      {/* heading — padded, but the plates below run edge to edge */}
      <div className="mb-16 flex flex-col gap-6 px-6 sm:flex-row sm:items-end sm:justify-between sm:px-10">
        <div>
          <span className="eyebrow text-ember">The Atelier</span>
          <h2 className="mt-4 font-display text-[11vw] leading-[0.94] text-cocoa sm:text-6xl">
            <MaskText text="Inside the" />
            <br />
            <span className="text-stroke-cocoa">
              <MaskText text="workshop." delay={0.1} />
            </span>
          </h2>
        </div>
        <p className="max-w-[16rem] text-[0.8rem] leading-relaxed text-cocoa/55">
          Five plates from the floor. Keep scrolling — each one settles on top of
          the last.
        </p>
      </div>

      {/* single container = shared containing block for every sticky plate */}
      <div>
        {PLATES.map((p, i) => (
          <div
            key={p.n}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            style={{ top: `${8 + i * 3.5}vh` }}
            className="sticky mb-[10vh] origin-top will-change-transform last:mb-0"
          >
            <motion.figure
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col overflow-hidden lg:flex-row ${p.surface} ${p.text}`}
            >
              {/* full-bleed photograph — nearly a full viewport tall */}
              <div className="relative h-[62vh] w-full overflow-hidden sm:h-[74vh] lg:h-[86vh] lg:flex-1">
                <img
                  src={p.src}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />

                <span
                  className={`absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full font-display text-[0.95rem] sm:right-8 sm:top-8 sm:h-14 sm:w-14 sm:text-lg ${p.chip} ${p.chipText}`}
                >
                  {p.n}
                </span>

                <span className="absolute bottom-6 left-6 flex items-center gap-2.5 text-[0.55rem] tracking-[0.28em] text-cream/85 uppercase sm:bottom-8 sm:left-10">
                  <span className={`h-1.5 w-1.5 rounded-full ${p.chip}`} />
                  Plate {p.n} / 05
                </span>
              </div>

              {/* caption column */}
              <figcaption
                className={`flex w-full flex-col justify-center px-7 py-10 sm:px-12 sm:py-14 lg:w-[26rem] lg:shrink-0 lg:px-10 xl:w-[30rem] ${p.text}`}
              >
                <span className="text-[0.55rem] tracking-[0.3em] opacity-45 uppercase">
                  {p.n} — Volta Atelier
                </span>
                <h3 className="mt-4 font-display text-[clamp(30px,6vw,52px)] leading-[1.02] tracking-[-0.01em]">
                  {p.title}
                </h3>
                <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed opacity-65 sm:text-[1.02rem]">
                  {p.caption}
                </p>
                <span className="mt-8 h-[1px] w-14 bg-current opacity-25" />
              </figcaption>
            </motion.figure>
          </div>
        ))}
      </div>
    </section>
  );
}
