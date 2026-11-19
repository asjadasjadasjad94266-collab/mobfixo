import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/motion";
import { NAV_LINKS } from "@/lib/data";
import { Link } from "@/Router";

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
              className={`font-display text-xl tracking-[0.28em] transition-colors duration-500 ${
                scrolled ? "text-cocoa" : "text-cream"
              }`}
            >
              VOLTA
            </span>
            <span
              className={`mt-1 text-[0.5rem] tracking-[0.34em] uppercase transition-colors duration-500 ${
                scrolled ? "text-cocoa/50" : "text-cream/50"
              }`}
            >
              Precision Mobile
            </span>
          </a>

          <nav className="hidden items-center gap-5 xl:flex">
            <Link
              href="/about"
              className={`group relative text-[0.68rem] uppercase tracking-[0.18em] transition-colors duration-500 ${
                scrolled ? "text-cocoa/70 hover:text-cocoa" : "text-cream/70 hover:text-cream"
              }`}
            >
              About
              <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-ember transition-all duration-500 group-hover:w-full" />
            </Link>
            <Link
              href="/admin"
              className={`group relative text-[0.68rem] uppercase tracking-[0.18em] transition-colors duration-500 ${
                scrolled ? "text-cocoa/70 hover:text-cocoa" : "text-cream/70 hover:text-cream"
              }`}
            >
              Admin
              <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-ember transition-all duration-500 group-hover:w-full" />
            </Link>
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`group relative text-[0.7rem] tracking-[0.2em] uppercase transition-colors duration-500 ${
                  scrolled ? "text-cocoa/70 hover:text-cocoa" : "text-cream/70 hover:text-cream"
                }`}
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-ember transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#collection"
              className={`hidden rounded-none px-5 py-2.5 text-[0.65rem] tracking-[0.2em] uppercase transition-colors duration-500 sm:inline-block ${
                scrolled
                  ? "bg-cocoa text-cream hover:bg-ember"
                  : "bg-cream text-cocoa hover:bg-ember hover:text-cream"
              }`}
            >
              Pre-order
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={`flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-none border transition-colors duration-500 ${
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
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-espresso-ink px-6 py-7"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl tracking-[0.28em] text-cream">VOLTA</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-none border border-cream/25 text-cream"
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

            <nav className="my-6 flex min-h-0 flex-col gap-2 overflow-y-auto">
              {NAV_LINKS.map((l, i) => (
                <div key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block font-display text-[9vw] leading-[1.05] text-cream sm:text-5xl"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.12 + i * 0.08 }}
                  >
                    <span className="mr-3 align-top text-[0.65rem] tracking-[0.3em] text-ember-soft">
                      0{i + 1}
                    </span>
                    {l.label}
                  </motion.a>
                </div>
              ))}
              <Link href="/warranty" onClick={() => setOpen(false)} className="mt-4 block text-sm text-ember-soft">Warranty claim</Link>
              <Link href="/franchise" onClick={() => setOpen(false)} className="block text-sm text-ember-soft">Franchise stock request</Link>
            </nav>

            <motion.div
              className="flex items-end justify-between border-t border-cream/10 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className="text-[0.7rem] leading-relaxed tracking-[0.12em] text-cream/50 uppercase">
                hello@voltamobile.com
                <br />
                <a
                  href="#/admin"
                  onClick={() => setOpen(false)}
                  className="mt-1 inline-block text-ember-soft text-[11px] font-mono tracking-normal underline"
                >
                  Admin Console ↗
                </a>
              </div>
              <span className="eyebrow text-ember-soft">Small batch · NL</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
