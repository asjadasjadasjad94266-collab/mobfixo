import { useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { Link } from "@/Router";

/** Live-looking demo data for the console */
const TICKETS = [
  { id: "MFX-2481", dev: "iPhone 14 Pro", issue: "Screen", state: "Ready", tone: "#7cb342" },
  { id: "MFX-2480", dev: "Galaxy S23", issue: "Battery", state: "In repair", tone: "#C05600" },
  { id: "MFX-2478", dev: "Pixel 8", issue: "Water damage", state: "Diagnosing", tone: "#C05600" },
  { id: "MFX-2475", dev: "iPad Air", issue: "Charging port", state: "Ready", tone: "#7cb342" },
  { id: "MFX-2471", dev: "OnePlus 12", issue: "Board", state: "Waiting parts", tone: "#b5813a" },
  { id: "MFX-2469", dev: "iPhone 12", issue: "Camera", state: "Delivered", tone: "#8a8a8a" },
];

const BATCH = [
  { id: "VL-0912", stage: "Burn-in", pct: 72 },
  { id: "VL-0911", stage: "Assembly", pct: 45 },
  { id: "VL-0910", stage: "Machining", pct: 88 },
];

export default function AdminDashboard({ onAuth }: { onAuth: (v: boolean) => void }) {
  const [tab, setTab] = useState<"tickets" | "batches">("tickets");

  return (
    <div className="min-h-screen bg-espresso-ink" style={{ color: "#F8FAE7" }}>
      {/* top bar */}
      <div className="sticky top-0 z-50 border-b border-cream/10 bg-[#0f0f11]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-ember font-display text-[0.85rem] text-cream">
              V
            </span>
            <span>
              <span className="block font-display text-[0.95rem] tracking-[0.22em] text-cream">
                VOLTA
              </span>
              <span className="block text-[0.5rem] uppercase tracking-[0.22em] text-cream/40">
                Admin console
              </span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden rounded-full border border-cream/20 px-4 py-2 text-[0.58rem] uppercase tracking-[0.18em] text-cream/70 transition-colors duration-500 hover:border-ember hover:text-ember-soft sm:block"
            >
              View site
            </Link>
            <button
              onClick={() => onAuth(false)}
              className="rounded-full bg-ember px-5 py-2 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-cream transition-colors duration-500 hover:bg-ember-deep"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        {/* greeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <h1 className="font-display text-[2rem] leading-tight text-cream sm:text-[2.6rem]">
            Good day, Ilya.
          </h1>
          <p className="mt-2 text-[0.88rem] text-cream/55">
            Here is what the lab looks like right now.
          </p>
        </motion.div>

        {/* stat tiles */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["6", "Open tickets", "#C05600"],
            ["2", "Ready for pickup", "#7cb342"],
            ["3", "Units in burn-in", "#E2792B"],
            ["12", "Parts low stock", "#b5813a"],
          ].map(([k, v, c], i) => (
            <motion.div
              key={v}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.08 + i * 0.07 }}
              className="group lift edge-glow relative overflow-hidden rounded-[20px] border border-cream/12 bg-white/[0.03] p-6"
            >
              <span
                className="absolute right-5 top-5 h-2 w-2 rounded-full"
                style={{ backgroundColor: c }}
              />
              <p className="font-display text-[2.2rem] leading-none text-cream">{k}</p>
              <p className="mt-3 text-[0.62rem] uppercase tracking-[0.18em] text-cream/45">
                {v}
              </p>
            </motion.div>
          ))}
        </div>

        {/* tabs */}
        <div className="mt-12 flex gap-2">
          {(["tickets", "batches"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full border px-5 py-2.5 text-[0.6rem] uppercase tracking-[0.2em] transition-all duration-500 ${
                tab === t
                  ? "border-ember bg-ember/15 text-ember-soft"
                  : "border-cream/15 text-cream/50 hover:border-cream/30"
              }`}
            >
              {t === "tickets" ? "Repair tickets" : "Production batches"}
            </button>
          ))}
        </div>

        {/* panels */}
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mt-6"
        >
          {tab === "tickets" ? (
            <div className="overflow-hidden rounded-[22px] border border-cream/12">
              {/* header */}
              <div className="hidden grid-cols-12 gap-4 border-b border-cream/12 bg-white/[0.03] px-6 py-3.5 text-[0.58rem] uppercase tracking-[0.18em] text-cream/40 sm:grid">
                <span className="col-span-3">Ticket</span>
                <span className="col-span-3">Device</span>
                <span className="col-span-3">Issue</span>
                <span className="col-span-3">Status</span>
              </div>

              {TICKETS.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group grid grid-cols-2 gap-3 border-b border-cream/8 px-6 py-4 transition-colors duration-500 last:border-0 hover:bg-white/[0.04] sm:grid-cols-12 sm:items-center sm:gap-4"
                >
                  <span className="col-span-1 font-mono text-[0.78rem] text-ember-soft sm:col-span-3">
                    {t.id}
                  </span>
                  <span className="col-span-1 text-[0.85rem] text-cream/85 sm:col-span-3">
                    {t.dev}
                  </span>
                  <span className="col-span-1 text-[0.8rem] text-cream/55 sm:col-span-3">
                    {t.issue}
                  </span>
                  <span className="col-span-1 sm:col-span-3">
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.12em]"
                      style={{
                        backgroundColor: `${t.tone}22`,
                        color: t.tone,
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: t.tone }}
                      />
                      {t.state}
                    </span>
                  </span>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-3">
              {BATCH.map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
                  className="lift edge-glow rounded-[20px] border border-cream/12 bg-white/[0.03] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.8rem] text-ember-soft">{b.id}</span>
                    <span className="text-[0.6rem] uppercase tracking-[0.16em] text-cream/45">
                      {b.stage}
                    </span>
                  </div>

                  <p className="mt-5 font-display text-[1.8rem] leading-none text-cream">
                    {b.pct}%
                  </p>

                  <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full origin-left rounded-full bg-ember"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: b.pct / 100 }}
                      transition={{ duration: 1.2, ease: EASE, delay: 0.2 + i * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
