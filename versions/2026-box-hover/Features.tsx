import { motion } from "framer-motion";
import { FEATURES, IMG } from "@/lib/data";
import { EASE, stagger, riseIn } from "@/lib/motion";
import { MaskText } from "@/components/Primitives";
import { Parallax } from "@/components/Primitives";

const ICONS: Record<string, React.ReactNode> = {
  shield: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  hand: (
    <>
      <path d="M18 11V6a2 2 0 0 0-4 0v5" />
      <path d="M14 10V4a2 2 0 0 0-4 0v6" />
      <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </>
  ),
};

export default function Features() {
  return (
    <section className="relative overflow-hidden bg-cream px-6 pb-24 pt-4 sm:px-10 sm:pb-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow text-ember">Why Volta</span>
            <h2 className="mt-4 font-display text-[10vw] leading-[0.95] text-cocoa sm:text-5xl">
              <MaskText text="Built slowly," />
              <br />
              <span className="text-ember">
                <MaskText text="on purpose." delay={0.12} />
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-[0.82rem] leading-relaxed text-cocoa/60">
            No carrier apps, no glued-in battery, no planned obsolescence. Just
            titanium, silicon and time — in proportions we argue about weekly.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <motion.div
            className="flex flex-col gap-4 md:col-span-7"
            variants={stagger(0.14)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
          >
            {FEATURES.map((f, i) => (
              <motion.article
                key={f.title}
                variants={riseIn}
                className="group lift edge-glow relative overflow-hidden rounded-sm border border-cocoa/12 bg-cream-dim/50 p-6 transition-colors duration-700 hover:border-cocoa hover:bg-espresso sm:p-8"
              >
                <div className="flex items-start gap-5">
                  <span className="ring-draw spin-hover flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cocoa/20 text-cocoa transition-colors duration-700 group-hover:border-ember-soft group-hover:text-ember-soft">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      {ICONS[f.icon]}
                    </svg>
                  </span>
                  <div>
                    <span className="text-[0.6rem] tracking-[0.28em] text-cocoa/35 transition-colors duration-700 group-hover:text-cream/40">
                      0{i + 1}
                    </span>
                    <h3 className="mt-1 font-display text-2xl text-cocoa transition-colors duration-700 group-hover:text-cream">
                      {f.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-[0.82rem] leading-relaxed text-cocoa/60 transition-colors duration-700 group-hover:text-cream/65">
                      {f.body}
                    </p>
                  </div>
                </div>
                <span className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-ember/10 transition-transform duration-700 group-hover:scale-[2.6] group-hover:bg-ember/20" />
              </motion.article>
            ))}
          </motion.div>

          <motion.div
            className="relative md:col-span-5"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <Parallax distance={40} className="h-full">
              <div className="relative h-[46vh] overflow-hidden rounded-sm md:h-full md:min-h-[420px]">
                <img
                  src={IMG.lab}
                  alt="Volta technician inspecting a logic board under magnification"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-ink/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <p className="font-display text-xl text-cream">The Lab</p>
                  <p className="text-[0.6rem] tracking-[0.24em] text-cream/60 uppercase">
                    Rotterdam
                  </p>
                </div>
              </div>
            </Parallax>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
