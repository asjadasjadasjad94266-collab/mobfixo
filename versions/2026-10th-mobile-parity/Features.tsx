import { motion } from "framer-motion";
import { FEATURES, IMG } from "@/lib/data";
import { EASE, stagger, riseIn } from "@/lib/motion";
import { MaskText } from "@/components/Primitives";
import { Parallax } from "@/components/Primitives";

const ICONS: Record<string, React.ReactNode> = {
  shield: (
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  ),
  part: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </>
  ),
  lock: (
    <>
      <rect x="3" y="11" width="18" height="10" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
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
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
};

export default function Features() {
  return (
    <section className="relative overflow-hidden bg-cream px-6 pb-24 pt-8 sm:px-10 sm:pb-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow text-ember">Why choose us</span>
            <h2 className="mt-4 font-display text-[10vw] leading-[0.95] text-cocoa sm:text-5xl">
              <MaskText text="Repair made" />
              <br />
              <span className="text-ember">
                <MaskText text="easy." delay={0.12} />
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-[0.82rem] leading-relaxed text-cocoa/60">
            Fast, affordable and honest phone repair in Dwarka. Six reasons
            people keep coming back — and bring their family's phones too.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <motion.div
            className="contents"
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {FEATURES.map((f, i) => (
              <motion.article
                key={f.title}
                variants={riseIn}
                className="group relative overflow-hidden rounded-[22px] border border-cocoa/12 bg-cream-dim/50 p-7 transition-colors duration-700 active:border-cocoa active:bg-espresso hover:border-cocoa hover:bg-espresso sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/20 text-cocoa transition-colors duration-700 group-active:border-ember-soft group-active:text-ember-soft group-hover:border-ember-soft group-hover:text-ember-soft">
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
                  <span className="text-[0.58rem] tracking-[0.24em] text-cocoa/30">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[1.4rem] leading-tight text-cocoa transition-colors duration-700 group-active:text-cream group-hover:text-cream">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-[0.85rem] leading-relaxed text-cocoa/60 transition-colors duration-700 group-active:text-cream/65 group-hover:text-cream/65">
                  {f.body}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>

        {/* atelier strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="mt-16"
        >
          <Parallax distance={36}>
            <div className="relative h-[38vh] overflow-hidden rounded-[24px] sm:h-[46vh]">
              <img
                src={IMG.lab}
                alt="MobFixo technician working on a logic board"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa-ink/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-3 sm:left-9 sm:right-9">
                <p className="font-display text-2xl text-cream sm:text-3xl">
                  32,000+ devices repaired
                </p>
                <p className="text-[0.6rem] tracking-[0.24em] text-cream/60 uppercase">
                  Our lab · Dwarka
                </p>
              </div>
            </div>
          </Parallax>
        </motion.div>
      </div>
    </section>
  );
}
