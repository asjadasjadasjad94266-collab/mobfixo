import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { BRAND } from "@/lib/data";
import { EASE } from "@/lib/motion";
import { MaskText, VelocityMarquee } from "@/components/Primitives";

const LINKS = [
  { label: "Why us", href: "#why" },
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how" },
  { label: "Workshop", href: "#gallery" },
  { label: "Pricing", href: "#palette" },
  { label: "Reviews", href: "#voices" },
];

const FAQS = [
  {
    q: "How long does a repair take?",
    a: "Screens and batteries usually finish in 30 to 60 minutes. Chip-level board work can take up to 24 hours, and we tell you the estimate when you book.",
  },
  {
    q: "Will I lose my data?",
    a: "No. Standard repairs never touch your data. Our technicians do not open your gallery, files or accounts, and we recommend a backup anyway.",
  },
  {
    q: "Do you use original parts?",
    a: "We use genuine manufacturer-compatible parts or premium-grade alternatives, and we tell you which grade you are getting before you pay.",
  },
  {
    q: "Is there a warranty?",
    a: "Yes — 90 days in writing on every repair and replaced part. Chip-level board repairs carry a full six months.",
  },
  {
    q: "What if it cannot be fixed?",
    a: "You pay nothing for the repair. Diagnosis is always free, so you never risk anything by bringing the device in.",
  },
  {
    q: "Do you offer doorstep pickup?",
    a: "Yes, in selected areas around Dwarka, Palam Extension and Uttam Nagar. Book online and we arrange a pickup slot.",
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto mt-12 max-w-3xl">
      {FAQS.map((f, i) => (
        <div key={f.q} className="border-b border-cocoa/12">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-6 py-5 text-left"
          >
            <span className="font-display text-[1.25rem] leading-snug text-cocoa sm:text-2xl">
              {f.q}
            </span>
            <motion.span
              animate={{ rotate: open === i ? 45 : 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="shrink-0 text-2xl leading-none text-ember"
            >
              +
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="max-w-xl pb-6 text-[0.88rem] leading-relaxed text-cocoa/60">
                  {f.a}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const wordY = useTransform(scrollYProgress, [0, 1], [90, -10]);

  return (
    <footer className="relative overflow-hidden bg-espresso-ink">
      {/* FAQ */}
      <div className="bg-cream px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <span className="eyebrow text-ember">Have a question?</span>
          <h2 className="mt-4 font-display text-[11vw] leading-[0.96] text-cocoa sm:text-6xl">
            <MaskText text="Quick answers." />
          </h2>
          <Faq />
        </div>
      </div>

      {/* CTA */}
      <div className="grain relative px-6 pb-24 pt-24 sm:px-10 sm:pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <span className="eyebrow text-ember-soft">Get started</span>
          <h2 className="mt-6 font-display text-[12vw] leading-[0.92] text-cream sm:text-6xl">
            <MaskText text="LET US FIX IT," />
            <br />
            <span className="text-ember-soft">
              <MaskText text="RIGHT NOW." delay={0.12} />
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[0.9rem] leading-relaxed text-muted-dark">
            Free diagnosis, fixed pricing and a 90-day warranty. Bring it in or
            book a pickup — either way, it comes back working.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
              className="rounded-full bg-ember px-8 py-4 text-[0.65rem] font-semibold tracking-[0.2em] text-cream uppercase transition-transform duration-300 hover:-translate-y-0.5"
            >
              Call {BRAND.phone}
            </a>
            <a
              href="#book"
              className="rounded-full border border-cream/25 px-8 py-4 text-[0.65rem] tracking-[0.2em] text-cream/85 uppercase transition-colors duration-500 hover:border-ember hover:text-ember-soft"
            >
              Book online
            </a>
          </div>
        </div>
      </div>

      {/* ribbon */}
      <div className="border-y border-cream/10 py-5">
        <VelocityMarquee baseVelocity={-2.2}>
          <span className="flex shrink-0 items-center gap-8 pr-8">
            {[
              "Free diagnosis",
              "90-day warranty",
              "Genuine parts only",
              "No fix, no fee",
              "Open 7 days a week",
            ].map((t) => (
              <span
                key={t}
                className="flex shrink-0 items-center gap-8 text-[0.62rem] tracking-[0.26em] text-cream/50 uppercase"
              >
                {t}
                <span className="text-ember-soft">✦</span>
              </span>
            ))}
          </span>
        </VelocityMarquee>
      </div>

      {/* links */}
      <div className="grid gap-10 px-6 py-16 sm:grid-cols-3 sm:px-10">
        <div>
          <p className="font-display text-2xl tracking-[0.16em] text-cream">
            Mob<span className="text-ember-soft">Fixo</span>
          </p>
          <p className="mt-4 max-w-[16rem] text-[0.8rem] leading-relaxed text-muted-dark">
            {BRAND.tagline}. Mobile, tablet and smartwatch repair in Dwarka,
            Delhi — trusted across the NCR.
          </p>
        </div>
        <div>
          <p className="eyebrow text-cream/35">Explore</p>
          <ul className="mt-5 space-y-3">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group inline-flex items-center gap-2 text-[0.8rem] text-cream/70 transition-colors hover:text-ember-soft"
                >
                  <span className="h-[1px] w-0 bg-ember transition-all duration-500 group-hover:w-5" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-cream/35">Visit the store</p>
          <p className="mt-5 text-[0.8rem] leading-relaxed text-cream/70">
            {BRAND.address}
            <br />
            <span className="text-muted-dark">{BRAND.hours}</span>
          </p>
          <a
            href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
            className="mt-4 block font-display text-xl text-ember-soft"
          >
            {BRAND.phone}
          </a>
          <div className="mt-5 flex gap-3">
            {["WA", "IG", "FB"].map((s) => (
              <a
                key={s}
                href="#top"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-[0.6rem] tracking-[0.1em] text-cream/70 transition-colors duration-500 hover:border-ember hover:bg-ember hover:text-cream"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* giant parallax wordmark */}
      <div ref={ref} className="relative overflow-hidden px-4">
        <motion.p
          style={{ y: wordY }}
          className="text-stroke-cream select-none text-center font-display text-[24vw] leading-[0.78] tracking-[-0.02em]"
        >
          MobFixo
        </motion.p>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/10 px-2 py-6 sm:flex-row">
          <p className="text-[0.58rem] tracking-[0.2em] text-cream/35 uppercase">
            © {new Date().getFullYear()} MobFixo · Mobile Repair Service
          </p>
          <p className="text-[0.58rem] tracking-[0.2em] text-cream/35 uppercase">
            Chocolate Brown · Cream · Burnt Orange
          </p>
        </div>
      </div>
    </footer>
  );
}
