/**
 * Project A — VOLTA · Precision Mobile
 * (hero + marquee + manifesto + stack cards + gallery + doors + footer)
 * Self-contained demo so it can be shown independently.
 */

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { EASE } from "@/lib/motion";
import exploded from "@/assets/exploded.jpg";

const C = { brown: "#4B342E", espresso: "#362620", ink: "#221914", cream: "#F8FAE7", ember: "#C05600" };

const FINISHES = [
  { n: "Umber Titanium", h: "#4B342E", d: "The anodized frame — deep, warm and quietly fingerprint shy." },
  { n: "Ceramic Cream", h: "#F8FAE7", d: "Micro-etched ceramic back. Soft as paper, hard as sapphire." },
  { n: "Signal Orange", h: "#C05600", d: "The copper coil, the power key, the one tap of colour." },
];

const PROMISES = [
  { n: "01", t: "One billet, nine hours", d: "The frame starts as a single block of grade-5 titanium and is machined for nine hours before it ever meets a screen.", tone: "bg-[#4B342E] text-[#F8FAE7]" },
  { n: "02", t: "Assembled by hand", d: "Nine technicians, forty minutes, one line. Every fastener torqued to the decimal, every seal pressure-tested.", tone: "bg-[#C05600] text-[#F8FAE7]" },
  { n: "03", t: "48 hours of torture", d: "Thermal cycling, drop rigs and signal chambers. Survive burn-in and your unit earns a signature inside the shell.", tone: "bg-[#EEE8D2] text-[#4B342E]" },
  { n: "04", t: "Seven years, in writing", d: "Seven years of OS updates, a published repair guide, and a battery you can swap in four minutes with one driver.", tone: "bg-[#221914] text-[#F8FAE7]" },
];

const PLATES = [
  { n: "01", t: "The Bench", d: "Where every unit begins — a bare frame, a tray of fasteners, and nine patient hours.", tone: "bg-[#362620]", txt: "text-[#F8FAE7]" },
  { n: "02", t: "Silicon, Up Close", d: "Our 5 nm platform under magnification. The trace work is ours, not licensed.", tone: "bg-[#4B342E]", txt: "text-[#F8FAE7]" },
  { n: "03", t: "Board Assembly", d: "Hand-placed components on a line that runs forty minutes per unit, start to seal.", tone: "bg-[#EEE8D2]", txt: "text-[#4B342E]" },
  { n: "04", t: "Calibration", d: "Colour and radio tuned by eye and by instrument, one unit at a time.", tone: "bg-[#C05600]", txt: "text-[#F8FAE7]" },
  { n: "05", t: "The Finished Thing", d: "Signed inside the shell, boxed within the hour, on a courier the same evening.", tone: "bg-[#221914]", txt: "text-[#F8FAE7]" },
];

function StackGroup() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  const measure = () => {
    const vh = window.innerHeight;
    refs.current.forEach((el, i) => {
      if (!el) return;
      const next = refs.current[i + 1];
      if (!next) {
        el.style.transform = "scale(1)";
        return;
      }
      const gap = next.getBoundingClientRect().top - el.getBoundingClientRect().top;
      const k = Math.min(1, Math.max(0, 1 - gap / (vh * 0.6)));
      el.style.transform = `scale(${1 - k * 0.06})`;
    });
  };
  measure();

  return (
    <section className="bg-[#F8FAE7] px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-3xl">
        <span className="eyebrow" style={{ color: C.ember }}>The Volta Standard</span>
        <h2 className="mt-4 font-display text-[11vw] leading-[0.94] sm:text-6xl" style={{ color: C.brown }}>
          Four promises,<br />
          <span className="text-stroke-cocoa">in writing.</span>
        </h2>
        <div className="mt-16" onScroll={measure}>
          {PROMISES.map((c, i) => (
            <div
              key={c.n}
              ref={(el) => { refs.current[i] = el; }}
              style={{ top: `${15 + i * 4}vh` }}
              className="sticky mb-[8vh] origin-top will-change-transform last:mb-0"
            >
              <div className={`min-h-[300px] rounded-none px-7 py-9 shadow-[0_22px_50px_rgba(36,24,22,0.28)] sm:px-12 sm:py-12 ${c.tone}`}>
                <span className="block font-display text-[clamp(56px,10vw,90px)] leading-[0.85] opacity-35">{c.n}</span>
                <h3 className="mt-3 font-display text-[clamp(28px,5.4vw,48px)] leading-[1.05]">{c.t}</h3>
                <p className="mt-3 max-w-lg text-[0.92rem] leading-relaxed opacity-80 sm:text-[1.02rem]">{c.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="bg-[#F8FAE7] py-24">
      <div className="mb-16 flex flex-col gap-6 px-6 sm:flex-row sm:items-end sm:justify-between sm:px-10">
        <div>
          <span className="eyebrow" style={{ color: C.ember }}>The Atelier</span>
          <h2 className="mt-4 font-display text-[11vw] leading-[0.94] sm:text-6xl" style={{ color: C.brown }}>
            Inside the<br /><span className="text-stroke-cocoa">workshop.</span>
          </h2>
        </div>
        <p className="max-w-[16rem] text-[0.8rem] leading-relaxed text-cocoa/55">
          Five plates from the floor. Keep scrolling — each one settles on top of the last.
        </p>
      </div>

      <div>
        {PLATES.map((p, i) => (
          <div
            key={p.n}
            style={{ top: `${8 + i * 3.5}vh` }}
            className="sticky mb-[10vh] origin-top will-change-transform last:mb-0"
          >
            <figure className={`flex flex-col overflow-hidden lg:flex-row ${p.tone} ${p.tone}`}>
              <div className="relative h-[62vh] w-full overflow-hidden sm:h-[74vh] lg:h-[86vh] lg:flex-1">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4B342E] via-[#33231f] to-[#221914]" />
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-[0.12]"
                  style={{
                    backgroundImage: "radial-gradient(circle, #F8FAE7 1.4px, transparent 1.4px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-none bg-[#C05600] font-display text-[0.95rem] text-[#F8FAE7] sm:right-8 sm:top-8 sm:h-14 sm:w-14 sm:text-lg">
                  {p.n}
                </span>
                <span className="absolute bottom-6 left-6 flex items-center gap-2.5 text-[0.55rem] uppercase tracking-[0.28em] text-cream/85 sm:bottom-8 sm:left-10">
                  <span className="h-1.5 w-1.5 rounded-none bg-[#C05600]" /> Plate {p.n} / 05
                </span>
              </div>
              <figcaption className="flex w-full flex-col justify-center px-7 py-10 sm:px-12 sm:py-14 lg:w-[26rem] lg:shrink-0 xl:w-[30rem]">
                <span className="text-[0.55rem] uppercase tracking-[0.3em] opacity-45">{p.n} — Volta Atelier</span>
                <h3 className="mt-4 font-display text-[clamp(30px,6vw,52px)] leading-[1.02]">{p.t}</h3>
                <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed opacity-65 sm:text-[1.02rem]">{p.d}</p>
                <span className="mt-8 h-[1px] w-14 bg-current opacity-25" />
              </figcaption>
            </figure>
          </div>
        ))}
      </div>
    </section>
  );
}

function Doors() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, (v) => Math.min(1, Math.max(0, v * 2.2 - 0.15)));
  const leftX = useTransform(raw, (v) => `${v * -100}%`);
  const rightX = useTransform(raw, (v) => `${v * 100}%`);
  const labelOpacity = useTransform(raw, [0, 0.5], [1, 0]);
  const scale = useTransform(raw, [0, 1], [1.08, 1]);

  return (
    <section ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden text-center bg-[linear-gradient(180deg,#f3c9a0_0%,#C05600_60%,#4B342E_100%)]">
        <motion.div style={{ scale }} className="relative z-10 px-7">
          <span className="eyebrow text-cream/75">No fix, no fee</span>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-[12vw] leading-[0.98] text-cream sm:text-[4.5rem]">
            Your next Volta is<br />
            <span className="italic">one tap</span> away.
          </h2>
          <p className="mx-auto mt-6 max-w-sm text-[0.9rem] leading-relaxed text-cream/80">
            Free 48-hour burn-in report with every unit. Thirty days to change your mind.
          </p>
          <a href="#top" className="shine mt-9 inline-block rounded-none bg-cream px-8 py-4 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#4B342E]">
            Reserve your Volta
          </a>
        </motion.div>

        <motion.div style={{ x: leftX }} className="absolute inset-y-0 left-0 z-20 grid w-1/2 place-items-center bg-[#362620]">
          <motion.span style={{ opacity: labelOpacity }} className="translate-x-1/2 font-display text-[clamp(44px,9vw,96px)] text-cream/30">VOL</motion.span>
        </motion.div>
        <motion.div style={{ x: rightX }} className="absolute inset-y-0 right-0 z-20 grid w-1/2 place-items-center bg-[#362620]">
          <motion.span style={{ opacity: labelOpacity }} className="-translate-x-1/2 font-display text-[clamp(44px,9vw,96px)] text-cream/30">TA</motion.span>
        </motion.div>
      </div>
    </section>
  );
}

export default function VoltaProject() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (h: string) => {
    navigator.clipboard?.writeText(h).catch(() => {});
    setCopied(h);
    window.setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8FAE7]" style={{ color: C.brown }}>
      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b border-transparent transition-colors duration-500">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <span className="font-display text-xl tracking-[0.28em] text-white drop-shadow-lg">VOLTA</span>
          <div className="hidden gap-8 md:flex">
            {["Lineup", "Engineering", "Atelier", "Materials"].map((l) => (
              <a key={l} href="#gallery" className="group relative text-[0.7rem] uppercase tracking-[0.2em] text-white/80 drop-shadow hover:text-white">
                {l}
                <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-[#E2792B] transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </div>
          <a href="#gallery" className="hidden rounded-none bg-[#F8FAE7] px-5 py-2.5 text-[0.65rem] uppercase tracking-[0.2em] text-[#4B342E] sm:block">
            Pre-order
          </a>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative -mt-[76px] flex min-h-[100svh] items-end overflow-hidden bg-[#221914]">
        <img src={exploded} alt="Exploded Volta One" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#221914] via-[#221914]/50 to-[#362620]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#221914]/90 via-transparent to-transparent" />

        {/* floating finish cards */}
        <div className="absolute right-3 top-[14%] z-20 flex w-[28vw] max-w-[150px] flex-col gap-2 sm:right-8 sm:w-[30vw] sm:gap-3">
          {FINISHES.map((f, i) => (
            <motion.div
              key={f.h}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.4 + i * 0.15 }}
              className="animate-float-slow rounded-none px-2.5 py-2 shadow-xl sm:px-3 sm:py-2.5"
              style={{ backgroundColor: f.h, color: f.h === "#F8FAE7" ? "#4B342E" : "#F8FAE7", animationDelay: `${i * 1.3}s` }}
            >
              <p className="font-display text-[0.62rem] leading-tight sm:text-[0.74rem]">{f.n}</p>
              <p className="mt-1 text-[0.4rem] tracking-[0.16em] opacity-70 sm:text-[0.45rem]">{f.h}</p>
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 w-full px-6 pb-20 sm:px-10 lg:px-16">
          <span className="eyebrow text-cream/70">The Art of Precision Mobile</span>
          <h1 className="mt-5 font-display text-[11.5vw] leading-[0.9] tracking-[-0.02em] text-cream sm:text-[9vw] lg:text-[6.5rem]">
            MORE THAN<br />JUST A<br /><span className="text-[#E2792B]">PHONE.</span>
          </h1>
          <p className="mt-6 max-w-[17rem] text-[0.9rem] leading-relaxed text-cream/75 sm:max-w-lg sm:text-base">
            Machined from a single billet of titanium, tuned by hand, and built in batches small enough to test every unit twice.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#gallery" className="shine rounded-none bg-[#F8FAE7] px-7 py-4 text-[0.65rem] uppercase tracking-[0.22em] text-[#4B342E]">
              Explore the lineup
            </a>
            <a href="#gallery" className="ring-draw rounded-none border border-cream/30 px-7 py-4 text-[0.65rem] uppercase tracking-[0.22em] text-cream/85">
              The engineering
            </a>
          </div>
        </div>
      </header>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-cocoa/12 bg-[#F8FAE7] py-4">
        <div className="flex w-max animate-marquee gap-8">
          {["Grade-5 Titanium", "LTPO 120Hz", "Copper Coil", "Zero Bloatware", "7 Years Of Updates"].map((t) => (
            <span key={t} className="flex shrink-0 items-center gap-8">
              <span className="font-display text-[7vw] text-[#4B342E] sm:text-3xl">{t}</span>
              <span className="text-[#C05600]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* MANIFESTO */}
      <section className="bg-[#362620] px-6 py-24 sm:px-10">
        <div className="mx-auto max-w-4xl">
          <span className="eyebrow text-cream/50">Our philosophy</span>
          <p className="mt-8 font-display text-[7vw] leading-[1.18] text-cream sm:text-[2.5rem]">
            We machine the frame from <span className="text-[#C05600]">one billet</span>, etch the board in-house, and burn every unit in for{" "}
            <span className="text-[#C05600]">forty-eight hours</span>. A phone should feel inevitable — not assembled.
          </p>
          <p className="mt-10 text-[0.7rem] uppercase tracking-[0.14em] text-[#a08d81]">
            Ilya Volta — founder &amp; chief engineer
          </p>
        </div>
      </section>

      {/* MATERIALS (copy hex) */}
      <section id="palette" className="bg-[#F8FAE7] px-6 py-24 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-[12vw] leading-[0.94] sm:text-[4.5rem]" style={{ color: C.brown }}>
            Three finishes<br />you can <span className="italic text-[#C05600]">hold.</span>
          </h2>
          <span className="mt-4 block text-[0.58rem] uppercase tracking-[0.26em] text-cocoa/45">
            Tap a swatch to copy its hex
          </span>

          <div className="mt-12 flex flex-col gap-6">
            {FINISHES.map((f, i) => (
              <motion.button
                key={f.h}
                initial={{ opacity: 0, y: 60, rotate: [-1.4, 1.1, -0.8][i] * 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: [-1.4, 1.1, -0.8][i] }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
                whileHover={{ rotate: 0, y: -8 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => copy(f.h)}
                className="group shine relative w-full overflow-hidden rounded-none p-7 text-left shadow-xl sm:w-[74%] sm:p-9"
                style={{
                  backgroundColor: f.h,
                  color: f.h === "#F8FAE7" ? "#4B342E" : "#F8FAE7",
                  alignSelf: i === 1 ? "flex-end" : "flex-start",
                }}
              >
                <h3 className="font-display text-[7vw] leading-[1.05] sm:text-[2.4rem]">{f.n}</h3>
                <p className="mt-3 max-w-xs text-[0.78rem] leading-relaxed opacity-60">{f.d}</p>
                <div className="mt-5 flex items-center gap-5">
                  <span className="text-[0.72rem] font-medium tracking-[0.14em]">{f.h}</span>
                  <span className="rounded-none border border-current/40 px-4 py-2.5 text-[0.6rem] uppercase tracking-[0.2em]">
                    {copied === f.h ? "✓ Copied" : "Copy"}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <StackGroup />
      <Gallery />
      <Doors />

      {/* FOOTER */}
      <footer className="bg-[#221914] px-6 py-16 text-center sm:px-10">
        <p className="text-stroke-cream select-none font-display text-[24vw] leading-[0.8]">VOLTA</p>
        <p className="mt-6 text-[0.6rem] uppercase tracking-[0.2em] text-cream/35">
          © {new Date().getFullYear()} Volta Precision Mobile · Project A
        </p>
      </footer>
    </div>
  );
}
