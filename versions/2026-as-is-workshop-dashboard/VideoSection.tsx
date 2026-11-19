import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE } from "@/lib/motion";
import { MaskText } from "@/components/Primitives";
import poster from "@/assets/video-poster.jpg";
import { IMG } from "@/lib/data";

/* ------------------------------------------------------------------ */
/* "From the Workshop" — three film cards, ASR Fixit style             */
/* Play button opens an inline lightbox with the poster + status.      */
/* ------------------------------------------------------------------ */

const FILMS = [
  {
    tag: "Workshop tour",
    title: "Inside a phone repair",
    img: IMG.bench,
    dur: "2:31",
  },
  {
    tag: "Screen replacement",
    title: "Screen repair, step by step",
    img: IMG.chip,
    dur: "4:12",
  },
  {
    tag: "Chip-level work",
    title: "Board-level repair in action",
    img: IMG.board,
    dur: "6:05",
  },
];

export default function VideoSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="film" className="relative overflow-hidden bg-[#0d0d0f] py-24 sm:py-32">
      {/* ambient ember glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/3 h-[40rem] w-[40rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,92,0,0.10) 0%, rgba(255,92,0,0) 65%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        {/* ---- heading: label, big display, right paragraph ---- */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-ember" />
              <span className="eyebrow text-cream/70">From the workshop</span>
            </div>

            <h2 className="mt-6 font-display text-[13vw] leading-[0.95] tracking-[-0.02em] text-cream sm:text-[4.5rem]">
              <MaskText text="Real work." />
              <br />
              <span className="italic text-ember">
                <MaskText text="No magic tricks." delay={0.12} />
              </span>
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.2 }}
            className="max-w-xs pt-2 text-[0.85rem] leading-relaxed text-cream/60 sm:max-w-[19rem] sm:text-right sm:pt-4"
          >
            See the care behind each repair: careful diagnosis, skilled hands and
            a device tested before it comes back to you.
          </motion.p>
        </div>

        {/* ---- three film cards ---- */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FILMS.map((f, i) => (
            <motion.article
              key={f.tag}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
              className="group"
            >
              <button
                onClick={() => setActive(i)}
                className="relative block w-full overflow-hidden rounded-[10px] border border-cream/10 bg-white/[0.03] text-left transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:border-ember/50 group-hover:bg-white/[0.06]"
              >
                {/* thumbnail */}
                <span className="relative block aspect-[16/10] overflow-hidden">
                  <img
                    src={f.img}
                    alt={f.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.12]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />

                  {/* play button — pulse ring + circle */}
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-16 sm:w-16">
                    <span className="animate-pulse-ring absolute inset-0 rounded-full border-2 border-ember" />
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ember text-cream shadow-[0_14px_30px_-8px_rgba(255,92,0,0.7)] transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 sm:h-12 sm:w-12">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-4 w-4 sm:h-[18px] sm:w-[18px]">
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86Z" />
                      </svg>
                    </span>
                  </span>

                  {/* label chip, bottom-left */}
                  <span className="absolute bottom-4 left-4 rounded-[3px] bg-black/75 px-3 py-1.5 text-[0.52rem] font-medium uppercase tracking-[0.22em] text-cream/90 backdrop-blur-sm transition-colors duration-700 group-hover:text-ember-soft">
                    {f.tag}
                  </span>

                  {/* duration, bottom-right */}
                  <span className="absolute bottom-4 right-4 font-mono text-[0.6rem] text-cream/60">
                    {f.dur}
                  </span>
                </span>

                {/* title row with arrow */}
                <span className="flex items-center justify-between gap-3 px-5 py-5">
                  <span className="font-display text-[1.05rem] leading-snug text-cream transition-colors duration-700 group-hover:text-ember sm:text-[1.15rem]">
                    {f.title}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center text-ember transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </span>
              </button>
            </motion.article>
          ))}
        </div>

        {/* footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-9 text-[0.62rem] tracking-[0.06em] text-cream/30"
        >
          Repair footage courtesy of ASR Fixit. MobFixo branding and service
          details are independent.
        </motion.p>
      </div>

      {/* ---- inline lightbox ---- */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="w-full max-w-3xl overflow-hidden rounded-[16px] border border-cream/12 bg-[#0d0d0f]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <img
                  src={active === 0 ? poster : FILMS[active].img}
                  alt={FILMS[active].title}
                  className="h-full w-full object-cover opacity-40 blur-[2px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/50" />

                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
                  {/* equalizer */}
                  <span className="flex items-end gap-1.5">
                    {[0, 1, 2, 3, 4].map((b) => (
                      <motion.span
                        key={b}
                        className="w-1.5 rounded-full bg-ember"
                        animate={{ height: [12, 34, 12] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: b * 0.1,
                        }}
                      />
                    ))}
                  </span>

                  <p className="font-display text-[5.5vw] leading-tight text-cream sm:text-2xl">
                    {FILMS[active].title}
                  </p>
                  <p className="max-w-sm text-[0.8rem] leading-relaxed text-cream/55">
                    Full workshop film drops soon — graded and captioned. Until
                    then, the posters above are shot on the same benches.
                  </p>

                  <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                    <span className="rounded-full bg-ember px-5 py-2.5 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-cream">
                      Coming soon · {FILMS[active].dur}
                    </span>
                    <button
                      onClick={() => setActive(null)}
                      className="rounded-full border border-cream/25 px-5 py-2.5 text-[0.58rem] uppercase tracking-[0.2em] text-cream/75 transition-colors duration-500 hover:border-ember hover:text-ember-soft"
                    >
                      ← Back
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between px-5 py-4">
                <span className="text-[0.55rem] uppercase tracking-[0.22em] text-cream/40">
                  {FILMS[active].tag}
                </span>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close video"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-cream/20 text-cream/60 transition-colors duration-500 hover:border-ember hover:text-ember"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
