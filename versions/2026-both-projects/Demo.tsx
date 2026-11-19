import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE } from "@/lib/motion";
import VoltaProject from "@/demo/VoltaProject";
import MobFixoProject from "@/demo/MobFixoProject";

type Key = "volta" | "mobfixo";

const TABS: { key: Key; label: string; sub: string; dot: string }[] = [
  { key: "volta", label: "Project A", sub: "VOLTA · Precision Mobile", dot: "#4B342E" },
  { key: "mobfixo", label: "Project B", sub: "MobFixo · Repair Service", dot: "#C05600" },
];

export default function Demo() {
  const [active, setActive] = useState<Key>("volta");

  return (
    <div className="min-h-screen bg-[#111113]">
      {/* ---------- switcher ---------- */}
      <div className="sticky top-0 z-[200] border-b border-white/10 bg-[#0d0d0f]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="eyebrow shrink-0 text-white/40">
            Both suggested projects
          </span>

          <div className="flex gap-2">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setActive(t.key)}
                className={`shine relative flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-left transition-all duration-500 sm:px-5 ${
                  active === t.key
                    ? "border-ember bg-ember/15"
                    : "border-white/12 bg-white/[0.03] hover:border-white/25"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-white/25"
                  style={{ backgroundColor: t.dot }}
                />
                <span className="leading-tight">
                  <span
                    className={`block text-[0.62rem] font-semibold tracking-[0.14em] uppercase transition-colors ${
                      active === t.key ? "text-ember" : "text-white/70"
                    }`}
                  >
                    {t.label}
                  </span>
                  <span className="hidden text-[0.58rem] text-white/35 sm:block">
                    {t.sub}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- project ---------- */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {active === "volta" ? <VoltaProject /> : <MobFixoProject />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
