import { motion } from "framer-motion";
import { useState } from "react";
import { PALETTE } from "@/lib/data";
import { EASE } from "@/lib/motion";
import { MaskText } from "@/components/Primitives";

const TILTS = [-1.4, 1.1, -0.8];
const OFFSETS = ["sm:self-start", "sm:self-end sm:-mr-2", "sm:self-start sm:ml-6"];

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3 w-3"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

export default function Palette() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      /* clipboard unavailable — feedback still shows */
    }
    setCopied(code);
    window.setTimeout(() => setCopied(null), 1600);
  };

  return (
    <section
      id="palette"
      className="relative overflow-hidden bg-cream px-6 pb-28 pt-8 sm:px-10 sm:pb-36"
    >
      <div className="mx-auto flex max-w-5xl flex-col">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-[12vw] leading-[0.94] tracking-[-0.02em] text-cocoa sm:text-[5rem]">
            <MaskText text="Pick your" />
            <br />
            <MaskText text="part " delay={0.1} />
            <span className="italic text-ember">
              <MaskText text="grade." delay={0.18} />
            </span>
          </h2>

          <motion.span
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
            className="shrink-0 text-[0.55rem] tracking-[0.26em] text-cocoa/45 uppercase sm:pb-4"
          >
            Tap a card to copy its quote code
          </motion.span>
        </div>

        <div className="mt-14 flex flex-col gap-6 sm:mt-20 sm:gap-7">
          {PALETTE.map((c, i) => {
            const isCopied = copied === c.code;
            return (
              <motion.div
                key={c.code}
                initial={{ opacity: 0, y: 90, rotate: TILTS[i] * 2.6 }}
                whileInView={{ opacity: 1, y: 0, rotate: TILTS[i] }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.05, ease: EASE, delay: i * 0.1 }}
                whileHover={{ rotate: 0, y: -8 }}
                whileTap={{ scale: 0.985 }}
                className={`group relative w-full cursor-pointer overflow-hidden rounded-[2px] shadow-[0_28px_70px_-40px_rgba(51,35,32,0.85)] transition-shadow duration-700 hover:shadow-[0_40px_90px_-40px_rgba(51,35,32,0.9)] sm:w-[78%] ${OFFSETS[i]}`}
                style={{
                  backgroundColor: c.dark ? "#4B342E" : "#F8FAE7",
                  color: c.dark ? "#F8FAE7" : "#4B342E",
                }}
                onClick={() => copy(c.code)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") copy(c.code);
                }}
                aria-label={`Copy ${c.name} quote code ${c.code}`}
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/12 to-transparent transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />

                <div className="relative flex flex-col gap-4 px-6 py-7 sm:px-9 sm:py-9">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                    <div className="min-w-0">
                      <h3 className="font-display text-[7vw] leading-[1.05] tracking-[-0.01em] sm:text-[2.3rem]">
                        {c.name}
                      </h3>
                      <p className="mt-3 max-w-[19rem] text-[0.78rem] leading-relaxed opacity-60">
                        {c.desc}
                      </p>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copy(c.code);
                      }}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-[3px] border px-4 py-2.5 text-[0.6rem] tracking-[0.2em] uppercase transition-all duration-500 ${
                        isCopied
                          ? "border-current bg-current/10"
                          : "border-current/40 hover:border-current hover:bg-current/10"
                      }`}
                    >
                      {isCopied ? "✓" : <CopyIcon />}
                      <span>{isCopied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 pt-1">
                    <span className="text-[0.72rem] font-medium tracking-[0.16em]">
                      {c.code}
                    </span>
                    <span className="text-[0.62rem] tracking-[0.14em] opacity-55">
                      {c.spec} · {c.sub}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-cocoa/12 pt-7"
        >
          {[
            ["Warranty", "90 days in writing"],
            ["Diagnosis", "Always free"],
            ["Turnaround", "30 min – 24 hrs"],
            ["Payment", "After you test it"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-[0.55rem] tracking-[0.24em] text-ember uppercase">{k}</p>
              <p className="mt-1 text-[0.75rem] tracking-[0.04em] text-cocoa/60">{v}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
