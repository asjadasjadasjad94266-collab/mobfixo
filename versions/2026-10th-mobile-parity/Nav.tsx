import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/motion";
import { BRAND, NAV_LINKS } from "@/lib/data";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 60));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.15 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-cocoa/10 bg-cream/85 py-3 backdrop-blur-xl"
            : "border-b border-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex flex-col leading-none">
            <span
              className={`font-display text-xl tracking-[0.2em] transition-colors duration-500 ${
                scrolled ? "text-cocoa" : "text-cream"
              }`}
            >
              Mob<span className="text-ember-soft">Fixo</span>
            </span>
            <span
              className={`mt-1 text-[0.45rem] tracking-[0.3em] uppercase transition-colors duration-500 ${
                scrolled ? "text-cocoa/50" : "text-cream/50"
              }`}
            >
              Repair · Dwarka Delhi
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`group relative text-[0.68rem] tracking-[0.18em] uppercase transition-colors duration-500 ${
                  scrolled ? "text-cocoa/70 hover:text-cocoa" : "text-cream/70 hover:text-cream"
                }`}
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-ember transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#book"
              className={`hidden rounded-full px-5 py-2.5 text-[0.62rem] font-medium tracking-[0.18em] uppercase transition-colors duration-500 sm:inline-block ${
                scrolled
                  ? "bg-cocoa text-cream hover:bg-ember"
                  : "bg-cream text-cocoa hover:bg-ember hover:text-cream"
              }`}
            >
              Book repair
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={`flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border transition-colors duration-500 ${
                scrolled ? "border-cocoa/20 text-cocoa" : "border-cream/25 text-cream"
              }`}
            >
              <span className="h-[1.5px] w-4 bg-current" />
              <span className="h-[1.5px] w-4 bg-current" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col justify-between overflow-y-auto bg-espresso-ink px-6 py-7"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl tracking-[0.2em] text-cream">
                Mob<span className="text-ember-soft">Fixo</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream"
              >
                <motion.span
                  className="absolute text-lg leading-none"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                >
                  ✕
                </motion.span>
              </button>
            </div>

            <nav className="my-10 flex flex-col gap-1.5">
              {NAV_LINKS.map((l, i) => (
                <div key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block font-display text-[10vw] leading-[1.1] text-cream sm:text-5xl"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.12 + i * 0.07 }}
                  >
                    <span className="mr-3 align-top text-[0.6rem] tracking-[0.3em] text-ember-soft">
                      0{i + 1}
                    </span>
                    {l.label}
                  </motion.a>
                </div>
              ))}
            </nav>

            <motion.div
              className="flex flex-col gap-3 border-t border-cream/10 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <a
                href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
                className="font-display text-2xl text-ember-soft"
              >
                {BRAND.phone}
              </a>
              <p className="text-[0.7rem] leading-relaxed tracking-[0.1em] text-cream/50 uppercase">
                {BRAND.address}
                <br />
                {BRAND.hours}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
