import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE } from "@/lib/motion";
import { Link } from "@/Router";

/* ------------------------------------------------------------------ */
/* Exact MobFixo Admin Workspace — light theme, dark sidebar, orange  */
/* ------------------------------------------------------------------ */

const ORANGE = "#f2540a";
const INK = "#111111";
const PAGE = "#f4f3f1";

/* 12-week sample activity, ascending with small dips (like the shot) */
const ACTIVITY = [2, 3, 2.5, 4, 5, 4.5, 6, 5.5, 7, 6.5, 8, 9];

const SERVICE_MIX = [
  { label: "Screen", count: 2, color: ORANGE },
  { label: "Battery", count: 2, color: INK },
  { label: "Water Damage", count: 1, color: INK },
];

const NAV = [
  { id: "overview", label: "Overview", badge: null, icon: "grid" },
  { id: "bookings", label: "Bookings", badge: "1", icon: "calendar" },
  { id: "services", label: "Services", badge: null, icon: "wrench" },
  { id: "customers", label: "Customers", badge: null, icon: "users" },
];

const ICONS: Record<string, React.ReactNode> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7Z" />
  ),
  users: (
    <>
      <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M21 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  bell: <path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10.5 21a2 2 0 0 0 3 0" />,
  warn: <path d="M12 3 1.5 21h21L12 3Zm0 7v5m0 3v.5" />,
  clipboard: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1H9V4Zm-1 6h8M8 14h8M8 17h5" />
    </>
  ),
  chart: (
    <>
      <path d="M3 21h18" />
      <path d="M6 21V13M11 21V9M16 21v-6M21 21V5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

function Icon({
  name,
  className = "h-4 w-4",
  strokeWidth = 1.6,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {ICONS[name]}
    </svg>
  );
}

/* ------------------------- line chart ------------------------- */
function ActivityChart() {
  const W = 640;
  const H = 210;
  const PAD = 14;
  const max = 10;
  const step = (W - PAD * 2) / (ACTIVITY.length - 1);
  const pts = ACTIVITY.map((v, i) => ({
    x: PAD + i * step,
    y: H - PAD - (v / max) * (H - PAD * 2),
  }));

  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L ${pts[pts.length - 1].x} ${H - PAD} L ${pts[0].x} ${H - PAD} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 h-52 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="actFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={ORANGE} stopOpacity="0.22" />
          <stop offset="100%" stopColor={ORANGE} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* horizontal grid */}
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <line
          key={f}
          x1={PAD}
          x2={W - PAD}
          y1={H - PAD - f * (H - PAD * 2)}
          y2={H - PAD - f * (H - PAD * 2)}
          stroke="#e9e7e3"
          strokeDasharray="4 5"
        />
      ))}

      <motion.path
        d={area}
        fill="url(#actFill)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke={ORANGE}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
      />
      {pts.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="3.5"
          fill="#fff"
          stroke={ORANGE}
          strokeWidth="2"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.35, ease: EASE, delay: 0.15 + i * 0.09 }}
        />
      ))}
    </svg>
  );
}

/* ------------------------- stat cards ------------------------- */
const CARDS = [
  {
    label: "Repair enquiries",
    value: "8",
    sub: "All recorded requests",
    icon: "clipboard",
    dark: false,
    orange: true,
  },
  {
    label: "In the workshop",
    value: "02",
    sub: "New + in progress",
    icon: "wrench",
    dark: true,
    orange: false,
  },
  {
    label: "Completed value",
    value: "₹6,595",
    sub: "From completed sample jobs",
    icon: "chart",
    dark: false,
    orange: false,
  },
  {
    label: "Warranty cover",
    value: "90 days",
    sub: "5 completed demo repairs",
    icon: "shield",
    dark: false,
    orange: true,
  },
];

const BOOKINGS = [
  { id: "BK-1042", customer: "Aarav Sharma", device: "iPhone 14 Pro", issue: "Screen", when: "Today · 14:20", status: "New" },
];

export default function AdminDashboard({ onAuth }: { onAuth: (v: boolean) => void }) {
  const [tab, setTab] = useState("overview");

  return (
    <div
      className="flex min-h-screen"
      style={{ background: PAGE, fontFamily: "Inter, system-ui, sans-serif" }}
    >
      {/* ================= SIDEBAR ================= */}
      <aside
        className="sticky top-0 flex h-screen w-[240px] shrink-0 flex-col px-4 py-6"
        style={{ background: INK }}
      >
        {/* brand */}
        <div className="px-3">
          <p className="text-[1.35rem] font-bold leading-none tracking-tight text-white">
            Mob<span style={{ color: ORANGE }}>Fixo</span>
          </p>
          <p className="mt-2 text-[0.55rem] font-medium uppercase tracking-[0.3em] text-white/40">
            Admin workspace
          </p>
        </div>

        {/* nav */}
        <nav className="mt-10 flex flex-col gap-1.5">
          {NAV.map((n) => {
            const active = tab === n.id;
            return (
              <button
                key={n.id}
                onClick={() => setTab(n.id)}
                className="group flex items-center gap-3 rounded-lg px-3.5 py-3 text-[0.86rem] font-medium transition-all duration-500"
                style={
                  active
                    ? { background: ORANGE, color: "#fff" }
                    : { color: "rgba(255,255,255,0.55)" }
                }
              >
                <Icon
                  name={n.icon}
                  className="h-[18px] w-[18px]"
                  strokeWidth={active ? 1.8 : 1.5}
                />
                <span className="flex-1 text-left">{n.label}</span>
                {n.badge && (
                  <span
                    className="flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[0.62rem] font-bold"
                    style={
                      active
                        ? { background: "#fff", color: ORANGE }
                        : { background: "#2a2a2a", color: "#fff" }
                    }
                  >
                    {n.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* bottom */}
        <div className="mt-auto flex flex-col gap-1.5 border-t border-white/10 pt-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-[0.8rem] text-white/45 transition-colors duration-500 hover:text-white"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
              <path d="M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5" />
            </svg>
            View public site
          </Link>
          <button
            onClick={() => onAuth(false)}
            className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-[0.8rem] text-white/45 transition-colors duration-500 hover:text-white"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            Sign out
          </button>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="min-w-0 flex-1 px-6 py-7 sm:px-9 sm:py-9">
        {/* top row */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p
              className="text-[0.62rem] font-semibold uppercase tracking-[0.28em]"
              style={{ color: ORANGE }}
            >
              Workshop control
            </p>
            <h1
              className="mt-2 text-[2.1rem] leading-none tracking-[-0.01em]"
              style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}
            >
              {tab === "overview" && "Overview"}
              {tab === "bookings" && "Bookings"}
              {tab === "services" && "Services"}
              {tab === "customers" && "Customers"}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.68rem] font-medium"
              style={{ borderColor: "#e2e0dc", color: "#6b6b66", background: "#fff" }}
            >
              <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
              Demo data
            </span>
            <button
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border"
              style={{ borderColor: "#e2e0dc", background: "#fff", color: "#555" }}
              aria-label="Notifications"
            >
              <Icon name="bell" className="h-4 w-4" />
              <span
                className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full"
                style={{ background: ORANGE }}
              />
            </button>
            <span
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[0.68rem] font-bold text-white"
              style={{ background: INK }}
            >
              MF
            </span>
          </div>
        </div>

        {/* demo banner */}
        <div
          className="mt-6 flex items-start gap-3 rounded-xl border px-4 py-3.5"
          style={{ background: "#fdf1ea", borderColor: "#f6d9c6" }}
        >
          <Icon name="warn" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.8} />
          <p className="text-[0.78rem] leading-relaxed" style={{ color: "#7a4a34" }}>
            <strong style={{ color: INK }}>Demo dashboard.</strong> Sample records
            and edits are stored only in this browser. Connect a real
            authentication/API backend before using customer data in production.
          </p>
        </div>

        {/* content per tab */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mt-6"
          >
            {tab === "overview" && (
              <>
                {/* 4 stat cards */}
                <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                  {CARDS.map((c, i) => (
                    <motion.div
                      key={c.label}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.05 + i * 0.07 }}
                      whileHover={{ y: -3 }}
                      className="group relative overflow-hidden rounded-2xl p-5"
                      style={{
                        background: c.orange ? ORANGE : c.dark ? INK : "#ffffff",
                        border: c.orange || c.dark ? "none" : "1px solid #e7e5e1",
                        color: c.orange || c.dark ? "#fff" : INK,
                        boxShadow: c.orange || c.dark ? "0 10px 24px -12px rgba(0,0,0,0.35)" : "none",
                      }}
                    >
                      {/* decorative corner ring */}
                      <span
                        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border"
                        style={{ borderColor: c.orange || c.dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)" }}
                      />

                      <div className="flex items-start justify-between">
                        <p
                          className="text-[0.58rem] font-semibold uppercase tracking-[0.18em]"
                          style={{ opacity: 0.8 }}
                        >
                          {c.label}
                        </p>
                        <span
                          className="flex h-9 w-9 items-center justify-center rounded-lg border"
                          style={{
                            borderColor: c.orange || c.dark ? "rgba(255,255,255,0.25)" : "#e2e0dc",
                            color: c.orange || c.dark ? "#fff" : "#8a8a85",
                          }}
                        >
                          <Icon name={c.icon} className="h-4 w-4" />
                        </span>
                      </div>

                      <p
                        className="mt-6 text-[2.6rem] leading-none tracking-[-0.02em]"
                        style={{ fontFamily: "Fraunces, Georgia, serif" }}
                      >
                        {c.value}
                      </p>
                      <p className="mt-2.5 text-[0.72rem]" style={{ opacity: 0.72 }}>
                        {c.sub}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* bottom: activity chart + service mix */}
                <div className="mt-5 grid gap-5 lg:grid-cols-3">
                  {/* activity */}
                  <div
                    className="rounded-2xl border p-6 lg:col-span-2"
                    style={{ background: "#fff", borderColor: "#e7e5e1" }}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3
                          className="text-[1.35rem] leading-tight"
                          style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}
                        >
                          Repair activity
                        </h3>
                        <p className="mt-1 text-[0.75rem]" style={{ color: "#8a8a85" }}>
                          Sample bookings · last 12 weeks
                        </p>
                      </div>
                      <span
                        className="rounded-md border px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em]"
                        style={{ borderColor: "#e2e0dc", color: "#6b6b66" }}
                      >
                        12 weeks
                      </span>
                    </div>
                    <ActivityChart />
                  </div>

                  {/* service mix */}
                  <div
                    className="rounded-2xl border p-6"
                    style={{ background: "#fff", borderColor: "#e7e5e1" }}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3
                          className="text-[1.35rem] leading-tight"
                          style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}
                        >
                          Service mix
                        </h3>
                        <p className="mt-1 text-[0.75rem]" style={{ color: "#8a8a85" }}>
                          Bookings by repair type
                        </p>
                      </div>
                      <Icon name="chart" className="h-5 w-5" />
                    </div>

                    <div className="mt-8 space-y-6">
                      {SERVICE_MIX.map((s, i) => (
                        <motion.div
                          key={s.label}
                          initial={{ opacity: 0, x: -14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.6, ease: EASE, delay: 0.25 + i * 0.1 }}
                        >
                          <div className="flex items-center justify-between text-[0.8rem]">
                            <span style={{ color: INK, fontWeight: 500 }}>{s.label}</span>
                            <span className="font-mono text-[0.72rem]" style={{ color: "#8a8a85" }}>
                              {s.count}
                            </span>
                          </div>
                          <div
                            className="mt-2 h-2.5 w-full overflow-hidden rounded-full"
                            style={{ background: "#efedea" }}
                          >
                            <motion.div
                              className="h-full rounded-full"
                              style={{ background: s.color }}
                              initial={{ width: 0 }}
                              animate={{ width: `${(s.count / 2) * 100}%` }}
                              transition={{ duration: 1, ease: EASE, delay: 0.35 + i * 0.1 }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {tab === "bookings" && (
              <div
                className="overflow-hidden rounded-2xl border"
                style={{ background: "#fff", borderColor: "#e7e5e1" }}
              >
                <div
                  className="grid grid-cols-12 gap-4 border-b px-6 py-3.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em]"
                  style={{ borderColor: "#eceae6", color: "#9a978f" }}
                >
                  <span className="col-span-3">Booking</span>
                  <span className="col-span-3">Customer</span>
                  <span className="col-span-3">Device · Issue</span>
                  <span className="col-span-3">When · Status</span>
                </div>
                {BOOKINGS.map((b) => (
                  <div
                    key={b.id}
                    className="grid grid-cols-12 gap-4 border-b px-6 py-4 text-[0.82rem] last:border-0"
                    style={{ borderColor: "#f0eeea" }}
                  >
                    <span className="col-span-3 font-mono font-medium" style={{ color: ORANGE }}>
                      {b.id}
                    </span>
                    <span className="col-span-3" style={{ color: INK }}>{b.customer}</span>
                    <span className="col-span-3" style={{ color: "#6b6b66" }}>
                      {b.device} · {b.issue}
                    </span>
                    <span className="col-span-3" style={{ color: "#6b6b66" }}>
                      {b.when} ·{" "}
                      <span
                        className="rounded-full px-2 py-0.5 text-[0.62rem] font-semibold"
                        style={{ background: `${ORANGE}1a`, color: ORANGE }}
                      >
                        {b.status}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            )}

            {(tab === "services" || tab === "customers") && (
              <div
                className="rounded-2xl border p-10 text-center"
                style={{ background: "#fff", borderColor: "#e7e5e1", color: "#8a8a85" }}
              >
                <p className="font-display text-xl" style={{ color: INK }}>
                  {tab === "services" ? "Services catalogue" : "Customer directory"}
                </p>
                <p className="mt-2 text-[0.8rem]">
                  Demo workspace — this panel is illustrative in the sample build.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
