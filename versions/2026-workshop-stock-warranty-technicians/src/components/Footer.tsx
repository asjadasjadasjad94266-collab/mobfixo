import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { EASE } from "@/lib/motion";
import { MaskText, VelocityMarquee } from "@/components/Primitives";

const LINKS = [
  { label: "Lineup", href: "#collection" },
  { label: "Engineering", href: "#craft" },
  { label: "Atelier", href: "#gallery" },
  { label: "Materials", href: "#palette" },
  { label: "Reviews", href: "#voices" },
  { label: "About us", href: "#/about" },
  { label: "Warranty claim", href: "#/warranty" },
  { label: "Franchise stock request", href: "#/franchise" },
];

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const wordY = useTransform(scrollYProgress, [0, 1], [90, -10]);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
    window.setTimeout(() => setSent(false), 3200);
  };

  return (
    <footer className="relative overflow-hidden bg-espresso-ink">
      {/* CTA */}
      <div className="grain relative px-6 pb-24 pt-24 sm:px-10 sm:pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <span className="eyebrow text-ember-soft">Reserve yours</span>
          <h2 className="mt-6 font-display text-[13vw] leading-[0.9] text-cream sm:text-7xl">
            <MaskText text="HOLD THE" />
            <br />
            <span className="text-ember-soft">
              <MaskText text="FUTURE." delay={0.12} />
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[0.88rem] leading-relaxed text-muted-dark">
            First access to each drop, a monthly note from the lab, and free
            worldwide shipping on your first unit.
          </p>

          <form
            onSubmit={submit}
            className="mx-auto mt-10 flex max-w-md items-center gap-2 rounded-none border border-cream/20 bg-cream/5 p-1.5 backdrop-blur-sm focus-within:border-ember"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="min-w-0 flex-1 bg-transparent px-5 py-3 text-[0.8rem] text-cream placeholder:text-cream/35 focus:outline-none"
            />
            <button
              type="submit"
              className="group relative shrink-0 overflow-hidden rounded-none bg-ember px-6 py-3 text-[0.62rem] tracking-[0.2em] text-cream uppercase"
            >
              <span className="relative z-10">Join</span>
              <span className="absolute inset-0 translate-y-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
            </button>
          </form>

          <AnimatePresence>
            {sent && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mt-5 text-[0.7rem] tracking-[0.2em] text-ember-soft uppercase"
              >
                You&rsquo;re on the list — check your inbox ✦
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ribbon */}
      <div className="border-y border-cream/10 py-5">
        <VelocityMarquee baseVelocity={-2.2}>
          <span className="flex shrink-0 items-center gap-8 pr-8">
            {[
              "Free worldwide shipping",
              "7 years of updates",
              "Repairable by design",
              "30-day returns",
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
          <p className="font-display text-2xl tracking-[0.26em] text-cream">VOLTA</p>
          <p className="mt-4 max-w-[16rem] text-[0.8rem] leading-relaxed text-muted-dark">
            Precision mobile, engineered slowly in Rotterdam since 2014.
          </p>
        </div>
        <div>
          <p className="eyebrow text-cream/35">Explore</p>
          <ul className="mt-5 space-y-3">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={
                    l.href === "#/about"
                      ? "group inline-flex items-center gap-2 text-[0.8rem] font-medium text-cream transition-colors hover:text-ember-soft"
                      : "group inline-flex items-center gap-2 text-[0.8rem] text-cream/70 transition-colors hover:text-ember-soft"
                  }
                >
                  <span className="h-[1px] w-0 bg-ember transition-all duration-500 group-hover:w-5" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-cream/35">Studio</p>
          <p className="mt-5 text-[0.8rem] leading-relaxed text-cream/70">
            12 Keizersgracht 481
            <br />
            1015 CJ Amsterdam, NL
            <br />
            <span className="text-muted-dark">Mon – Fri · 09 – 18</span>
          </p>
          <div className="mt-5 flex gap-3">
            {["IG", "TT", "YT"].map((s) => (
              <a
                key={s}
                href="#top"
                className="flex h-9 w-9 items-center justify-center rounded-none border border-cream/20 text-[0.6rem] tracking-[0.1em] text-cream/70 transition-colors duration-500 hover:border-ember hover:bg-ember hover:text-cream"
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
          className="text-stroke-cream select-none text-center font-display text-[26vw] leading-[0.78] tracking-[-0.02em]"
        >
          VOLTA
        </motion.p>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/10 px-2 py-6 sm:flex-row">
          <p className="text-[0.6rem] tracking-[0.2em] text-cream/35 uppercase">
            © {new Date().getFullYear()} Volta Precision Mobile
          </p>
          <div className="flex items-center gap-5">
            <p className="text-[0.6rem] tracking-[0.2em] text-cream/35 uppercase">
              Chocolate Brown · Cream · Burnt Orange
            </p>
            <a
              href="#/admin"
              title="Staff sign-in"
              className="text-[0.55rem] tracking-[0.18em] text-cream/20 uppercase transition-colors duration-500 hover:text-ember-soft"
            >
              Staff
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
