import { useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { MaskText } from "@/components/Primitives";
import poster from "@/assets/video-poster.jpg";

/**
 * Promotional video block — plays a showcase reel, then points people to
 * booking. Poster is a real still, so nothing looks broken while paused.
 */
export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="film" className="relative overflow-hidden bg-espresso py-24 sm:py-32">
      {/* soft ember glow behind the player */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(192,86,0,0.18) 0%, rgba(192,86,0,0) 66%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 sm:px-10">
        {/* heading */}
        <div className="flex flex-col gap-6 text-center">
          <span className="eyebrow text-ember-soft">See it happen</span>
          <h2 className="font-display text-[10vw] leading-[0.96] text-cream sm:text-5xl">
            <MaskText text="Inside the MobFixo" />
            <br />
            <span className="text-ember-soft">
              <MaskText text="repair lab." delay={0.12} />
            </span>
          </h2>
          <p className="mx-auto max-w-xl text-[0.88rem] leading-relaxed text-cream/60">
            Real repairs, real technicians, real benches. Ninety seconds of what
            actually happens after you hand us a device — no stock footage.
          </p>
        </div>

        {/* player */}
        <motion.div
          initial={{ opacity: 0, y: 46, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1, ease: EASE }}
          className="group relative mt-14"
        >
          <div className="relative overflow-hidden rounded-[26px] border border-cream/12 bg-cocoa-ink shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85)]">
            <div className="relative aspect-video w-full">
              {/* poster still */}
              <img
                src={poster}
                alt="Technician repairing a smartphone motherboard under a microscope"
                className={`h-full w-full object-cover transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  playing ? "scale-105 opacity-30 blur-sm" : "scale-100 opacity-100"
                }`}
              />

              {/* ember wash over the poster */}
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa-ink via-cocoa-ink/25 to-cocoa-ink/40" />

              {/* play button */}
              {!playing && (
                <button
                  onClick={() => setPlaying(true)}
                  aria-label="Play the MobFixo repair lab film"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-6"
                >
                  <span className="relative flex h-24 w-24 items-center justify-center">
                    {/* pulsing rings */}
                    <span className="animate-pulse-ring absolute inset-0 rounded-full border-2 border-ember" />
                    <span
                      className="animate-pulse-ring absolute inset-0 rounded-full border border-ember/60"
                      style={{ animationDelay: "0.8s" }}
                    />
                    <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-ember text-cream shadow-[0_18px_40px_-10px_rgba(192,86,0,0.8)] transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="ml-1 h-7 w-7"
                      >
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86Z" />
                      </svg>
                    </span>
                  </span>

                  <span className="text-[0.62rem] font-medium uppercase tracking-[0.28em] text-cream/85">
                    Watch the film · 1:32
                  </span>
                </button>
              )}

              {/* "now playing" state */}
              {playing && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="flex items-center gap-3"
                  >
                    {[0, 1, 2, 3].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1 rounded-full bg-ember"
                        animate={{ height: [14, 34, 14] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.12,
                        }}
                      />
                    ))}
                  </motion.span>

                  <p className="max-w-md font-display text-[5vw] leading-snug text-cream sm:text-2xl">
                    Film coming soon — our lab reel is still being colour graded.
                  </p>
                  <p className="max-w-sm text-[0.82rem] leading-relaxed text-cream/60">
                    Meanwhile, the workshop photos below are shot on the same
                    benches your device will be opened on.
                  </p>

                  <button
                    onClick={() => setPlaying(false)}
                    className="mt-2 rounded-full border border-cream/25 px-6 py-2.5 text-[0.58rem] uppercase tracking-[0.22em] text-cream/75 transition-colors duration-500 hover:border-ember hover:text-ember-soft"
                  >
                    ← Back to poster
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* corner ticks, like a viewfinder */}
          <span className="pointer-events-none absolute -left-2 -top-2 h-8 w-8 border-l-2 border-t-2 border-ember/50" />
          <span className="pointer-events-none absolute -right-2 -top-2 h-8 w-8 border-r-2 border-t-2 border-ember/50" />
          <span className="pointer-events-none absolute -bottom-2 -left-2 h-8 w-8 border-b-2 border-l-2 border-ember/50" />
          <span className="pointer-events-none absolute -bottom-2 -right-2 h-8 w-8 border-b-2 border-r-2 border-ember/50" />
        </motion.div>

        {/* promo strip under the player */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="mt-14 grid gap-4 sm:grid-cols-3"
        >
          {[
            ["22-point", "checks before handover"],
            ["90 days", "warranty, in writing"],
            ["45 min", "average screen fix"],
          ].map(([k, v]) => (
            <div
              key={v}
              className="lift edge-glow rounded-[20px] border border-cream/12 bg-white/[0.03] px-6 py-7 text-center"
            >
              <p className="font-display text-[2rem] leading-none text-ember-soft">{k}</p>
              <p className="mt-3 text-[0.72rem] uppercase tracking-[0.18em] text-cream/55">
                {v}
              </p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#book"
            className="shine rounded-full bg-ember px-8 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream transition-transform duration-500 hover:-translate-y-0.5"
          >
            Book my repair
          </a>
          <a
            href="#gallery"
            className="ring-draw rounded-full border border-cream/25 px-8 py-4 text-[0.65rem] uppercase tracking-[0.2em] text-cream/85 transition-colors duration-500 hover:border-ember hover:text-ember-soft"
          >
            See the workshop
          </a>
        </div>
      </div>
    </section>
  );
}
