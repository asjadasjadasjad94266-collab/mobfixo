import { motion } from "framer-motion";
import { useState } from "react";
import { PALETTE } from "@/lib/data";
import { EASE } from "@/lib/motion";
import { MaskText, Parallax } from "@/components/Primitives";

export default function Palette() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      /* clipboard unavailable — still show feedback */
    }
    setCopied(hex);
    window.setTimeout(() => setCopied(null), 1400);
  };

  return (
    <section
      id="palette"
      className="relative overflow-hidden bg-cream px-6 pb-28 pt-6 sm:px-10 sm:pb-36"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 max-w-xl">
          <span className="eyebrow text-ember">The Palette</span>
          <h2 className="mt-4 font-display text-[11vw] leading-[0.92] text-cocoa sm:text-6xl">
            <MaskText text="Three colours," />
            <br />
            <span className="text-ember">
              <MaskText text="one mood." delay={0.1} />
            </span>
          </h2>
          <p className="mt-5 text-[0.85rem] leading-relaxed text-cocoa/60">
            Everything on this site is built from these three values. Tap a card
            to copy its hex.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3 sm:gap-6">
          {PALETTE.map((c, i) => (
            <Parallax key={c.hex} distance={i === 1 ? 18 : 46}>
              <motion.button
                onClick={() => copy(c.hex)}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1, ease: EASE, delay: i * 0.1 }}
                whileTap={{ scale: 0.97 }}
                className="group relative block h-[42vh] w-full overflow-hidden rounded-sm text-left shadow-[0_24px_60px_-34px_rgba(51,35,32,0.75)] sm:h-[380px]"
                style={{ backgroundColor: c.hex, color: c.dark ? "#F8FAE7" : "#4B342E" }}
              >
                <span className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-gradient-to-t from-black/25 to-transparent" />
                <span className="relative flex h-full flex-col justify-between p-5 sm:p-6">
                  <span className="text-[0.55rem] tracking-[0.28em] uppercase opacity-55">
                    0{i + 1} — Vela
                  </span>
                  <span>
                    <span className="block font-display text-[8vw] leading-[0.95] sm:text-3xl">
                      {c.name.split(" ").map((w) => (
                        <span key={w} className="block">
                          {w}
                        </span>
                      ))}
                    </span>
                    <span className="mt-4 block space-y-1 text-[0.6rem] tracking-[0.16em] opacity-70">
                      <span className="block">{c.hex}</span>
                      <span className="block">{c.rgb}</span>
                    </span>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-current px-3 py-1.5 text-[0.55rem] tracking-[0.22em] uppercase opacity-80">
                      {copied === c.hex ? "Copied ✓" : "Tap to copy"}
                    </span>
                  </span>
                </span>
              </motion.button>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}
