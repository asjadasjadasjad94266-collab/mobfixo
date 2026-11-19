import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PRODUCTS } from "@/lib/data";
import { EASE } from "@/lib/motion";

export default function Collection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);
  const [tall, setTall] = useState(true);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const rawX = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);
  const x = useSpring(rawX, { stiffness: 110, damping: 28, mass: 0.45 });
  const barScale = useTransform(scrollYProgress, [0.05, 0.95], [0.05, 1]);

  useEffect(() => {
    const measure = () => {
      const el = trackRef.current;
      if (!el) return;
      setDistance(Math.max(0, el.scrollWidth - window.innerWidth + 40));
      setTall(window.innerWidth < 900);
    };
    measure();
    const t = window.setTimeout(measure, 500);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(
      PRODUCTS.length - 1,
      Math.max(0, Math.floor(((v - 0.05) / 0.9) * PRODUCTS.length))
    );
    setActive(idx);
  });

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative bg-cocoa-deep"
      style={{ height: tall ? `${300 + PRODUCTS.length * 44}vh` : "300vh" }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="pointer-events-none absolute left-6 right-6 top-[max(5.5rem,env(safe-area-inset-top))] z-20 sm:left-10">
          <span className="eyebrow text-ember-soft">The Lineup</span>
          <h2 className="mt-3 font-display text-[11vw] leading-[0.9] text-cream sm:text-6xl">
            Every
            <br />
            <span className="text-stroke-cream">Volta</span>
          </h2>
        </div>

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="mt-24 flex w-max gap-4 px-6 will-change-transform sm:gap-7 sm:px-10"
        >
          {PRODUCTS.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 60, rotate: i % 2 ? 1.5 : -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 1, ease: EASE, delay: 0.05 }}
              className={`group relative w-[70vw] shrink-0 sm:w-[320px] ${
                i % 2 ? "sm:translate-y-10" : ""
              }`}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-none bg-cocoa">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-ink/85 via-cocoa-ink/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-none border border-cream/25 bg-cocoa-ink/40 px-3 py-1 text-[0.55rem] tracking-[0.2em] text-cream uppercase backdrop-blur-sm">
                  {p.tag}
                </span>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-[6vw] leading-tight text-cream sm:text-2xl">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-[0.66rem] leading-relaxed text-cream/60">
                    {p.notes}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-cream/12 pt-3">
                <span className="text-[0.6rem] tracking-[0.24em] text-cream/45 uppercase">
                  {i === 0
                    ? "128 GB · ships free"
                    : i === 1
                      ? "512 GB · ships free"
                      : i === 2
                        ? "256 GB · ships free"
                        : "Ships in 48h"}
                </span>
                <span className="font-display text-lg text-ember-soft">{p.price}</span>
              </div>
            </motion.article>
          ))}

          <div className="flex w-[70vw] shrink-0 flex-col justify-center sm:w-[320px]">
            <p className="font-display text-[9vw] leading-[0.95] text-cream sm:text-4xl">
              Still
              <br />
              curious?
            </p>
            <a
              href="#palette"
              className="mt-6 inline-flex w-fit items-center gap-3 rounded-none border border-cream/25 px-6 py-3 text-[0.6rem] tracking-[0.22em] text-cream uppercase transition-colors duration-500 hover:border-ember hover:text-ember-soft"
            >
              See the materials
              <span aria-hidden>→</span>
            </a>
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-6 right-6 z-20 flex items-center gap-5 sm:left-10 sm:right-10">
          <span className="font-display text-sm text-cream">
            {String(active + 1).padStart(2, "0")}
            <span className="text-cream/35">
              {" "}
              / {String(PRODUCTS.length).padStart(2, "0")}
            </span>
          </span>
          <div className="h-[2px] flex-1 overflow-hidden bg-cream/15">
            <motion.div
              style={{ scaleX: barScale }}
              className="h-full w-full origin-left bg-ember"
            />
          </div>
          <span className="text-[0.55rem] tracking-[0.26em] text-cream/40 uppercase">
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
