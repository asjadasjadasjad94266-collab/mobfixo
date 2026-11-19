import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "../Router";

const TIMELINE = [
  {
    y: "2014",
    t: "A bench in Rotterdam",
    d: "Ilya Volta started repairing friends' phones at a single workbench, mostly to prove that a device could be fixed instead of replaced.",
  },
  {
    y: "2016",
    t: "First in-house board",
    d: "We stopped outsourcing logic-board work and bought our own microscope, hot-air station and ultrasonic bath.",
  },
  {
    y: "2019",
    t: "The one-billet frame",
    d: "After 14 months of prototypes we machined our first grade-5 titanium enclosure from a single block of metal.",
  },
  {
    y: "2022",
    t: "48-hour burn-in becomes law",
    d: "Every unit now survives two full days of thermal, drop and signal testing before it is allowed into a box.",
  },
  {
    y: "2026",
    t: "Seven years, in writing",
    d: "Seven years of OS updates, a published repair guide for every model, and a battery you can swap in four minutes.",
  },
];

const VALUES = [
  {
    t: "Repairable by design",
    d: "If we cannot open it with one screwdriver, we redesign it. Every Volta ships with a published repair guide and parts you can actually buy.",
    icon: "tool",
  },
  {
    t: "Nothing to hide",
    d: "Our teardown photos are public. The inside of your phone is signed by the technician who assembled it — that is how confident we are.",
    icon: "eye",
  },
  {
    t: "Small on purpose",
    d: "We would rather sell out than rush a batch. That is why our phones arrive in waves, and why every unit gets tested twice by hand.",
    icon: "clock",
  },
  {
    t: "Built to last",
    d: "Grade-5 titanium, a silicon-carbon cell rated for 1,600 cycles, and software support that outlives the phone you owned before it.",
    icon: "shield",
  },
];

const TEAM = [
  { i: "IV", n: "Ilya Volta", r: "Founder & chief engineer", c: "#4B342E" },
  { i: "MK", n: "Mira Kovač", r: "Head of assembly", c: "#C05600" },
  { i: "TR", n: "Tomas Riedel", r: "Silicon & firmware", c: "#6d4c41" },
  { i: "AS", n: "Anouk Smit", r: "Materials & finishes", c: "#33231f" },
];

const FAQ = [
  {
    q: "Why is a Volta not in every store?",
    a: "Because we build in small batches and refuse to skip the 48-hour burn-in. We would rather sell out for three weeks than ship a unit we have not tested twice.",
  },
  {
    q: "What makes the phone repairable?",
    a: "A back glass that comes off with one screwdriver, a battery that is not glued in, a published parts catalogue, and tear-down guides written by the people who designed the phone.",
  },
  {
    q: "Who actually builds it?",
    a: "Nine technicians on one line in Rotterdam. Each unit is signed inside the shell by the person who assembled it, so there is always a name behind the work.",
  },
  {
    q: "What happens to old units?",
    d: "",
    a: "We take them back. Any Volta can be returned for refurbishment or proper material recovery — and you get credit toward your next one.",
  },
];

const ICONS: Record<string, React.ReactNode> = {
  tool: <path d="M14.7 6.3a4 4 0 0 1-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 1 5.4-5.4l-2-2 2-2a4 4 0 0 1-3 .3z" />,
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </>
  ),
  shield: <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />,
};

function BackBar() {
  return (
    <div className="sticky top-0 z-50 border-b border-cream/10 bg-espresso-ink/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="shine flex items-center gap-3 rounded-full">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ember font-display text-[0.7rem] text-cream">
            V
          </span>
          <span className="font-display text-sm tracking-[0.26em] text-cream">VOLTA</span>
        </Link>

        <Link
          href="/"
          className="ring-draw rounded-full border border-cream/25 px-5 py-2.5 text-[0.6rem] uppercase tracking-[0.2em] text-cream/85 transition-colors duration-500 hover:border-ember hover:text-ember-soft"
        >
          ← Back to site
        </Link>
      </div>
    </div>
  );
}

export default function About() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-cream" style={{ color: "#4B342E" }}>
      <BackBar />

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-espresso-ink px-6 py-24 sm:px-10 sm:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(192,86,0,0.16) 0%, rgba(192,86,0,0) 66%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="eyebrow text-ember-soft">About Volta</span>
          <h1 className="mt-6 font-display text-[13vw] leading-[0.94] tracking-[-0.02em] text-cream sm:text-[5rem]">
            <span className="text-stroke-cream">Nine people.</span>
            <br />
            <span className="text-ember-soft">One line.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-[0.95rem] leading-relaxed text-cream/65 sm:text-base">
            We are not trying to be the biggest phone company. We are trying to
            be the one that is still easy to open, still gets updates in year
            six, and still has a human name signed inside the shell.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {[
              ["2014", "founded"],
              ["9", "technicians"],
              ["48h", "burn-in"],
              ["7 yrs", "updates"],
            ].map(([k, v]) => (
              <div key={v}>
                <p className="font-display text-[1.9rem] leading-none text-cream">{k}</p>
                <p className="mt-2 text-[0.55rem] uppercase tracking-[0.2em] text-cream/45">
                  {v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ STORY ============ */}
      <section className="bg-cream px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-4xl">
          <span className="eyebrow text-ember">Our story</span>
          <h2 className="mt-4 font-display text-[10vw] leading-[0.96] text-cocoa sm:text-5xl">
            Started because a phone
            <br />
            <span className="text-ember">should be openable.</span>
          </h2>

          <div className="mt-14 space-y-0">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.y}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
                className="group relative flex gap-6 border-l border-cocoa/15 pb-12 pl-8 last:pb-0 sm:gap-10 sm:pl-12"
              >
                <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-cream bg-ember transition-transform duration-700 group-hover:scale-125" />

                <span className="shrink-0 font-display text-[1.6rem] leading-none text-ember sm:w-24 sm:text-[2rem]">
                  {item.y}
                </span>

                <div className="min-w-0">
                  <h3 className="font-display text-[1.4rem] leading-tight text-cocoa transition-colors duration-500 group-hover:text-ember sm:text-[1.7rem]">
                    {item.t}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-[0.9rem] leading-relaxed text-cocoa/65">
                    {item.d}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ VALUES ============ */}
      <section className="relative bg-espresso px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow text-ember-soft">What we believe</span>
              <h2 className="mt-4 font-display text-[10vw] leading-[0.96] text-cream sm:text-5xl">
                Four rules we
                <br />
                <span className="text-ember-soft">refuse to break.</span>
              </h2>
            </div>
            <p className="max-w-sm text-[0.85rem] leading-relaxed text-cream/55">
              These are not marketing points. Each one is a decision that cost us
              money, time, or a retail partner — and we kept it anyway.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <motion.article
                key={v.t}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.1 }}
                className="group lift edge-glow relative overflow-hidden rounded-[22px] border border-cream/12 bg-white/[0.03] p-8"
              >
                <span className="absolute right-7 top-8 font-display text-3xl text-cream/12 transition-colors duration-500 group-hover:text-ember/50">
                  0{i + 1}
                </span>

                <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-ember/12 text-ember transition-colors duration-500 group-hover:bg-ember group-hover:text-cream">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-[22px] w-[22px]"
                  >
                    {ICONS[v.icon]}
                  </svg>
                </span>

                <h3 className="mt-6 font-display text-[1.5rem] leading-tight text-cream">
                  {v.t}
                </h3>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-cream/60">
                  {v.d}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TEAM ============ */}
      <section className="bg-cream px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow text-ember">The people</span>
              <h2 className="mt-4 font-display text-[10vw] leading-[0.96] text-cocoa sm:text-5xl">
                Nine of us,
                <br />
                <span className="text-ember">and we sign our work.</span>
              </h2>
            </div>
            <p className="max-w-xs text-[0.85rem] leading-relaxed text-cocoa/60">
              Every Volta has a name written inside the shell. These are the
              people whose handwriting you might find.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <motion.div
                key={m.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
                className="group lift overflow-hidden rounded-[22px] border border-cocoa/12 bg-white text-center"
              >
                <div
                  className="relative flex h-36 items-center justify-center overflow-hidden"
                  style={{ background: m.c }}
                >
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-[0.14]"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, #F8FAE7 1.3px, transparent 1.3px)",
                      backgroundSize: "18px 18px",
                    }}
                  />
                  <span className="font-display text-[2.6rem] leading-none text-cream/90 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
                    {m.i}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-[1.15rem] text-cocoa transition-colors duration-500 group-hover:text-ember">
                    {m.n}
                  </h3>
                  <p className="mt-1.5 text-[0.72rem] uppercase tracking-[0.14em] text-cocoa/50">
                    {m.r}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bg-cream-dim px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow text-ember">Questions</span>
          <h2 className="mt-4 font-display text-[10vw] leading-[0.96] text-cocoa sm:text-5xl">
            Fair to ask.
          </h2>

          <div className="mt-12 text-left">
            {FAQ.map((f, i) => (
              <div key={f.q} className="border-b border-cocoa/12">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-display text-[1.2rem] leading-snug text-cocoa sm:text-2xl">
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="shrink-0 text-2xl leading-none text-ember"
                  >
                    +
                  </motion.span>
                </button>

                <motion.div
                  initial={false}
                  animate={
                    open === i
                      ? { height: "auto", opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-xl pb-6 text-[0.88rem] leading-relaxed text-cocoa/60">
                    {f.a}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="relative overflow-hidden bg-espresso-ink px-6 py-24 sm:px-10 sm:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(192,86,0,0.2) 0%, rgba(192,86,0,0) 66%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="eyebrow text-ember-soft">Come see for yourself</span>
          <h2 className="mt-6 font-display text-[11vw] leading-[0.94] text-cream sm:text-[4rem]">
            <MaskLike text="Hold one before" />
            <br />
            <span className="text-ember-soft">
              <MaskLike text="you judge it." delay={0.12} />
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[0.9rem] leading-relaxed text-cream/60">
            Our studio in Amsterdam is open Monday to Friday. Bring your old
            phone — we will take it back and give you credit toward a Volta.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="shine rounded-full bg-ember px-8 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream"
            >
              See the lineup
            </Link>
            <a
              href="mailto:hello@voltamobile.com"
              className="ring-draw rounded-full border border-cream/25 px-8 py-4 text-[0.65rem] uppercase tracking-[0.2em] text-cream/85 transition-colors duration-500 hover:border-ember hover:text-ember-soft"
            >
              Email the lab
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/** small local variant of MaskText so About stays self-contained */
function MaskLike({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className="inline-block">
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
              delay: delay + i * 0.05,
            }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
