import { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE } from "@/lib/motion";
import { Link } from "@/Router";

/* ------------------------------------------------------------------ */
/* Types & Initial State for Full Add / Edit / Delete Access           */
/* ------------------------------------------------------------------ */

interface Ticket {
  id: string;
  customer: string;
  dev: string;
  issue: string;
  state: "Diagnosing" | "In repair" | "Waiting parts" | "Ready" | "Delivered";
  cost: number;
  priority: "Normal" | "Urgent" | "Express";
  date: string;
}

interface Batch {
  id: string;
  model: string;
  stage: "Machining" | "Assembly" | "Burn-in" | "Calibration" | "Sealed";
  pct: number;
  units: number;
}

interface InventoryPart {
  id: string;
  name: string;
  category: "Display" | "Battery" | "Mainboard" | "Frame" | "Sensor";
  stock: number;
  min: number;
  price: number;
}

const INITIAL_TICKETS: Ticket[] = [
  { id: "MFX-2481", customer: "Aarav Sharma", dev: "iPhone 14 Pro", issue: "Screen replacement", state: "Ready", cost: 1899, priority: "Urgent", date: "Today, 14:20" },
  { id: "MFX-2480", customer: "Pooja Verma", dev: "Galaxy S23 Ultra", issue: "Battery drain fix", state: "In repair", cost: 999, priority: "Normal", date: "Today, 13:05" },
  { id: "MFX-2478", customer: "Vikram Malhotra", dev: "Google Pixel 8", issue: "Water damage recovery", state: "Diagnosing", cost: 1299, priority: "Express", date: "Today, 11:40" },
  { id: "MFX-2475", customer: "Rohan Kapoor", dev: "iPad Air M1", issue: "Charging port replacement", state: "Ready", cost: 1499, priority: "Normal", date: "Yesterday" },
  { id: "MFX-2471", customer: "Simran Kaur", dev: "OnePlus 12", issue: "Logic board IC reball", state: "Waiting parts", cost: 2499, priority: "Urgent", date: "Yesterday" },
  { id: "MFX-2469", customer: "Amit Patel", dev: "Volta One 256GB", issue: "Camera sensor calibration", state: "Delivered", cost: 799, priority: "Normal", date: "2 days ago" },
];

const INITIAL_BATCHES: Batch[] = [
  { id: "VL-0912", model: "Volta One Pro", stage: "Burn-in", pct: 72, units: 120 },
  { id: "VL-0911", model: "Volta One", stage: "Assembly", pct: 45, units: 250 },
  { id: "VL-0910", model: "Volta Air", stage: "Machining", pct: 88, units: 180 },
  { id: "VL-0909", model: "Titanium Chassis", stage: "Calibration", pct: 95, units: 300 },
];

const INITIAL_INVENTORY: InventoryPart[] = [
  { id: "PRT-101", name: "6.3″ LTPO 120Hz Display", category: "Display", stock: 42, min: 15, price: 3400 },
  { id: "PRT-102", name: "Silicon-Carbon 5200mAh Cell", category: "Battery", stock: 8, min: 20, price: 1200 },
  { id: "PRT-103", name: "Grade-5 Titanium Midframe", category: "Frame", stock: 65, min: 25, price: 4500 },
  { id: "PRT-104", name: "OFC Copper 25W Charging Coil", category: "Sensor", stock: 110, min: 30, price: 650 },
  { id: "PRT-105", name: "Mainboard IC BGA Module", category: "Mainboard", stock: 12, min: 15, price: 2900 },
];

/* ------------------------------------------------------------------ */
/* Exact Image Visual Graphs: Statistics Bar, Subscribers Area, Pie   */
/* ------------------------------------------------------------------ */

function StatisticsBarChart() {
  const bars = [
    { label: "text04", top: 2.5, btm: 2.7, topVal: "2.5K", btmVal: "2.7K" },
    { label: "text03", top: 3.0, btm: 1.8, topVal: "3.0K", btmVal: "1.8K" },
    { label: "text02", top: 1.0, btm: 2.0, topVal: "1.0K", btmVal: "2.0K" },
    { label: "text01", top: 2.0, btm: 0.5, topVal: "2.0K", btmVal: "0.5K" },
  ];

  return (
    <div className="relative flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white/90 tracking-wide">Staristics</h3>
        <div className="flex items-center gap-3 text-[10px] text-white/50">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-[#fca58f]" /> Planned
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-[#ff5c38]" /> Actual
          </span>
        </div>
      </div>

      {/* Chart Canvas with Dual Horizontal Bars */}
      <div className="relative flex-1 flex flex-col justify-around py-2">
        {/* Vertical subtle grid lines for 0 to 3.5 */}
        <div className="absolute inset-x-12 inset-y-0 flex justify-between pointer-events-none opacity-15">
          {[0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5].map((v) => (
            <div key={v} className="h-full border-r border-dashed border-white/60" />
          ))}
        </div>

        {bars.map((item) => (
          <div key={item.label} className="relative z-10 flex items-center gap-3 my-1">
            <span className="w-12 text-right text-[11px] font-mono text-white/55 shrink-0">
              {item.label}
            </span>
            <div className="flex-1 flex flex-col gap-1.5 relative">
              {/* Top Bar - light peach/salmon */}
              <div className="relative h-2.5 bg-transparent rounded-r-sm overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.top / 3.5) * 100}%` }}
                  transition={{ duration: 0.85, ease: EASE }}
                  className="h-full bg-[#fca58f] rounded-r-[2px] shadow-sm"
                  title={`Planned: ${item.topVal}`}
                />
              </div>
              {/* Bottom Bar - vibrant coral/orange */}
              <div className="relative h-2.5 bg-transparent rounded-r-sm overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.btm / 3.5) * 100}%` }}
                  transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
                  className="h-full bg-[#ff5c38] rounded-r-[2px] shadow-sm"
                  title={`Actual: ${item.btmVal}`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* X-Axis scale */}
      <div className="flex justify-between pl-12 pr-1 text-[10px] font-mono text-white/40 pt-2 border-t border-white/10 mt-2">
        {["0", "0.5", "1", "1.5", "2", "2.5", "3", "3.5"].map((tick) => (
          <span key={tick}>{tick}</span>
        ))}
      </div>
    </div>
  );
}

function SubscribersAreaChart() {
  const gradientId = useId();

  return (
    <div className="relative flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-white/90 tracking-wide">Subscribers</h3>
        <span className="text-[11px] text-[#ff7a70] font-mono font-medium">+24.8% growth</span>
      </div>

      {/* Area chart SVG */}
      <div className="relative flex-1 min-h-[140px] flex items-center">
        {/* Y Axis labels */}
        <div className="absolute left-0 inset-y-1 flex flex-col justify-between text-[10px] font-mono text-white/40">
          <span>3</span>
          <span>2.5</span>
          <span>2</span>
          <span>1.5</span>
          <span>1</span>
          <span>0.5</span>
          <span>0</span>
        </div>

        {/* SVG Drawing area */}
        <div className="ml-7 flex-1 h-full relative">
          <svg viewBox="0 0 400 130" preserveAspectRatio="none" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ff7a70" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#ff8a3d" stopOpacity="0.20" />
                <stop offset="100%" stopColor="#1e1e22" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid lines */}
            {[20, 42, 64, 86, 108, 126].map((y) => (
              <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
            ))}

            {/* Filled Gradient Area (exact curve from screenshot) */}
            <motion.path
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: EASE }}
              d="M 0 105 Q 80 85, 120 75 T 240 85 T 350 45 L 400 35 L 400 126 L 0 126 Z"
              fill={`url(#${gradientId})`}
            />

            {/* Glowing Coral Spline Line */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: EASE }}
              d="M 0 105 Q 80 85, 120 75 T 240 85 T 350 45 L 400 35"
              fill="none"
              stroke="#ff7a70"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Key Data Nodes on curve */}
            <circle cx="120" cy="75" r="3.5" fill="#ffffff" stroke="#ff7a70" strokeWidth="2" />
            <circle cx="240" cy="85" r="3.5" fill="#ffffff" stroke="#ff7a70" strokeWidth="2" />
            <circle cx="350" cy="45" r="4.5" fill="#ff7a70" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
        </div>
      </div>

      {/* X Axis labels */}
      <div className="flex justify-between pl-7 pr-4 text-[10px] font-mono text-white/40 pt-2 border-t border-white/10">
        <span>text01</span>
        <span>text02</span>
        <span>text03</span>
        <span>text04</span>
      </div>
    </div>
  );
}

function BudgetPieChart() {
  return (
    <div className="relative flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-white/90 tracking-wide">Budget</h3>
        <span className="text-[10px] uppercase font-mono tracking-wider text-white/40">Q1 Allocation</span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5 my-auto">
        {/* 3-slice Pie Chart with 1, 2, 4 labels matching the screenshot */}
        <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
            {/* Slice 3: Purple #7a4696 (~58%) */}
            <circle
              cx="60"
              cy="60"
              r="40"
              fill="transparent"
              stroke="#76478f"
              strokeWidth="80"
              strokeDasharray="145 251.2"
              strokeDashoffset="0"
            />
            {/* Slice 2: Orange #fca566 (~25%) */}
            <circle
              cx="60"
              cy="60"
              r="40"
              fill="transparent"
              stroke="#ffa25b"
              strokeWidth="80"
              strokeDasharray="63 251.2"
              strokeDashoffset="-145"
            />
            {/* Slice 1: Peach #fec6b0 (~17%) */}
            <circle
              cx="60"
              cy="60"
              r="40"
              fill="transparent"
              stroke="#fec6b0"
              strokeWidth="80"
              strokeDasharray="43.2 251.2"
              strokeDashoffset="-208"
            />
          </svg>

          {/* Numbers inside slices placed as in screenshot */}
          <span className="absolute top-[32%] left-[45%] text-[11px] font-bold text-white drop-shadow">2</span>
          <span className="absolute bottom-[35%] left-[32%] text-[11px] font-bold text-[#4B342E] drop-shadow">1</span>
          <span className="absolute bottom-[32%] right-[35%] text-[12px] font-bold text-white drop-shadow">4</span>
        </div>

        {/* Legend matching screenshot */}
        <div className="flex-1 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#fec6b0] shrink-0" />
            <span className="text-xs text-white/80 font-medium">Lorem ipsum dolor</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffa25b] shrink-0" />
            <span className="text-xs text-white/80 font-medium">Lorem ipsum dolor</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#76478f] shrink-0" />
            <span className="text-xs text-white/80 font-medium">Lorem ipsum dolor</span>
          </div>
          <p className="pt-2 text-[10px] leading-relaxed text-white/40">
            Lorem ipsum dolor sit amet, viris dolore ad pri, ex ius iusto eleifend.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main Admin Dashboard Component with Full Add/Edit/Delete Access     */
/* ------------------------------------------------------------------ */

export default function AdminDashboard({ onAuth }: { onAuth: (v: boolean) => void }) {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<"overview" | "tickets" | "batches" | "inventory">("overview");

  // State arrays for true CRUD control
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [batches, setBatches] = useState<Batch[]>(INITIAL_BATCHES);
  const [inventory, setInventory] = useState<InventoryPart[]>(INITIAL_INVENTORY);

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  // Modals for Adding
  const [showAddTicket, setShowAddTicket] = useState(false);
  const [showAddBatch, setShowAddBatch] = useState(false);
  const [showAddPart, setShowAddPart] = useState(false);

  // Add Ticket Form State
  const [newTicket, setNewTicket] = useState({
    customer: "",
    dev: "iPhone 14 Pro",
    issue: "Screen replacement",
    cost: "1499",
    priority: "Normal" as Ticket["priority"],
    state: "Diagnosing" as Ticket["state"],
  });

  // Add Batch Form State
  const [newBatch, setNewBatch] = useState({
    id: `VL-${Math.floor(1000 + Math.random() * 9000)}`,
    model: "Volta One Pro",
    stage: "Assembly" as Batch["stage"],
    pct: "35",
    units: "150",
  });

  // Add Part Form State
  const [newPart, setNewPart] = useState({
    name: "",
    category: "Display" as InventoryPart["category"],
    stock: "25",
    min: "10",
    price: "1800",
  });

  // Handle Add Ticket
  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicket.customer.trim()) return;

    const created: Ticket = {
      id: `MFX-${Math.floor(2500 + Math.random() * 500)}`,
      customer: newTicket.customer,
      dev: newTicket.dev,
      issue: newTicket.issue,
      cost: Number(newTicket.cost) || 999,
      priority: newTicket.priority,
      state: newTicket.state,
      date: "Just now",
    };

    setTickets([created, ...tickets]);
    setNewTicket({
      customer: "",
      dev: "iPhone 14 Pro",
      issue: "Screen replacement",
      cost: "1499",
      priority: "Normal",
      state: "Diagnosing",
    });
    setShowAddTicket(false);
  };

  // Handle Delete Ticket
  const handleDeleteTicket = (id: string) => {
    setTickets(tickets.filter((t) => t.id !== id));
  };

  // Handle Update Ticket Status
  const handleUpdateStatus = (id: string, nextState: Ticket["state"]) => {
    setTickets(tickets.map((t) => (t.id === id ? { ...t, state: nextState } : t)));
  };

  // Handle Add Batch
  const handleCreateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Batch = {
      id: newBatch.id,
      model: newBatch.model,
      stage: newBatch.stage,
      pct: Number(newBatch.pct) || 20,
      units: Number(newBatch.units) || 100,
    };
    setBatches([created, ...batches]);
    setShowAddBatch(false);
  };

  // Handle Add Part
  const handleCreatePart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPart.name.trim()) return;
    const created: InventoryPart = {
      id: `PRT-${Math.floor(200 + Math.random() * 800)}`,
      name: newPart.name,
      category: newPart.category,
      stock: Number(newPart.stock) || 10,
      min: Number(newPart.min) || 5,
      price: Number(newPart.price) || 900,
    };
    setInventory([created, ...inventory]);
    setNewPart({ name: "", category: "Display", stock: "25", min: "10", price: "1800" });
    setShowAddPart(false);
  };

  // Filtered tickets
  const filteredTickets = tickets.filter((t) => {
    const matchSearch =
      t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.dev.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.issue.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === "All" || t.state === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="min-h-screen bg-[#242427] text-white flex flex-col font-sans selection:bg-[#ff5c00] selection:text-white">
      {/* ---------------- Top App Bar with Actions ---------------- */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1e1e21]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5c00] to-[#d94c00] text-sm font-bold text-white shadow-md">
              V
            </span>
            <div className="leading-tight">
              <span className="font-bold tracking-wider text-sm sm:text-base text-white">VOLTA LAB</span>
              <span className="hidden sm:inline-block ml-2 text-[10px] uppercase tracking-widest text-[#ff8a3d] bg-[#ff8a3d]/15 px-2 py-0.5 rounded-full font-mono">
                Admin Console
              </span>
            </div>
          </div>

          {/* Quick Global Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setShowAddTicket(true)}
              className="flex items-center gap-1.5 rounded-full bg-[#ff5c00] hover:bg-[#ff7a1f] px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-[#ff5c00]/25 transition-all active:scale-95"
            >
              <span className="text-base leading-none">+</span>
              <span className="hidden sm:inline">Add Ticket</span>
              <span className="sm:hidden">Ticket</span>
            </button>

            <button
              onClick={() => setShowAddBatch(true)}
              className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 px-3 py-2 text-xs font-medium text-white/90 transition-all active:scale-95"
            >
              <span>+</span>
              <span className="hidden sm:inline">New Batch</span>
              <span className="sm:hidden">Batch</span>
            </button>

            <Link
              href="/"
              className="rounded-full border border-white/15 px-3 py-2 text-xs text-white/70 hover:text-white hover:border-white/30 transition-colors"
            >
              Website ↗
            </Link>

            <button
              onClick={() => onAuth(false)}
              className="rounded-full bg-white/10 hover:bg-red-500/80 px-3 py-2 text-xs text-white/80 transition-colors"
              title="Sign out"
            >
              Exit
            </button>
          </div>
        </div>
      </header>

      {/* ---------------- Main Container ---------------- */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 space-y-6">
        {/* Prominent Page Title exactly matching the screenshot */}
        <div className="flex flex-col items-center justify-center text-center pt-2 pb-2">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white drop-shadow-sm"
          >
            Admin Dashboard
          </motion.h1>
          <p className="mt-1 text-xs sm:text-sm text-white/45">
            Real-time analytics, repair control, and live batch management.
          </p>
        </div>

        {/* Tab Navigation for Seamless Control */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 overflow-x-auto gap-2 no-scrollbar">
          <div className="flex gap-2 shrink-0">
            {[
              { id: "overview", label: "Dashboard & Charts", count: null },
              { id: "tickets", label: "Repair Tickets", count: tickets.length },
              { id: "batches", label: "Production Batches", count: batches.length },
              { id: "inventory", label: "Parts Inventory", count: inventory.length },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`relative px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== null && (
                  <span
                    className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                      activeTab === tab.id ? "bg-[#ff5c00] text-white" : "bg-white/10 text-white/50"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs text-white/40">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Systems live</span>
          </div>
        </div>

        {/* ---------------- Tab 1: OVERVIEW & EXACT IMAGE DASHBOARD ---------------- */}
        {activeTab === "overview" && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="space-y-6"
          >
            {/* ROW 1: 4 Gradient KPI Cards (Left) + Statistics Bar Chart (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left 4 Gradient Cards in a 2x2 grid */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Card 1: Soft Peach / Salmon Gradient */}
                <motion.div
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="relative overflow-hidden rounded-2xl p-5 shadow-lg flex flex-col justify-between min-h-[140px]"
                  style={{
                    background: "linear-gradient(135deg, #ff7b71 0%, #ffa590 100%)",
                  }}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight drop-shadow-sm">
                      12.7K
                    </span>
                    <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                      +10%
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-white/95">Lorem ipsum dolor sit</p>
                    <p className="text-[10px] text-white/80 mt-0.5">Total Devices Repaired</p>
                  </div>
                </motion.div>

                {/* Card 2: Vibrant Orange Gradient */}
                <motion.div
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="relative overflow-hidden rounded-2xl p-5 shadow-lg flex flex-col justify-between min-h-[140px]"
                  style={{
                    background: "linear-gradient(135deg, #ff8838 0%, #ffa84c 100%)",
                  }}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight drop-shadow-sm">
                      38%
                    </span>
                    <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                      +15%
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-white/95">Lorem ipsum dolor sit</p>
                    <p className="text-[10px] text-white/80 mt-0.5">Turnaround &lt; 45 Minutes</p>
                  </div>
                </motion.div>

                {/* Card 3: Fiery Red-Orange Gradient */}
                <motion.div
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="relative overflow-hidden rounded-2xl p-5 shadow-lg flex flex-col justify-between min-h-[140px]"
                  style={{
                    background: "linear-gradient(135deg, #ff2a00 0%, #ff6242 100%)",
                  }}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight drop-shadow-sm">
                      73
                    </span>
                    <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                      +0.5%
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-white/95">Lorem ipsum dolor sit</p>
                    <p className="text-[10px] text-white/80 mt-0.5">Active Burn-in Lab Queue</p>
                  </div>
                </motion.div>

                {/* Card 4: Rich Purple / Violet Gradient */}
                <motion.div
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="relative overflow-hidden rounded-2xl p-5 shadow-lg flex flex-col justify-between min-h-[140px]"
                  style={{
                    background: "linear-gradient(135deg, #5b2d79 0%, #7b3c9c 100%)",
                  }}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight drop-shadow-sm">
                      9M
                    </span>
                    <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                      +20%
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-white/95">Lorem ipsum dolor sit</p>
                    <p className="text-[10px] text-white/80 mt-0.5">Genuine Parts Annual Flow</p>
                  </div>
                </motion.div>
              </div>

              {/* Right Side: "Statistics" Horizontal Dual Bar Chart Card */}
              <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#1d1d20] p-5 shadow-md flex flex-col justify-between min-h-[290px]">
                <StatisticsBarChart />
              </div>
            </div>

            {/* ROW 2: Subscribers Area Chart (Left) + Budget Pie Chart (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left Side: "Subscribers" Smooth Area Line Chart */}
              <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#1d1d20] p-5 shadow-md flex flex-col justify-between min-h-[260px]">
                <SubscribersAreaChart />
              </div>

              {/* Right Side: "Budget" 3-slice Pie Chart */}
              <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#1d1d20] p-5 shadow-md flex flex-col justify-between min-h-[260px]">
                <BudgetPieChart />
              </div>
            </div>
          </motion.div>
        )}

        {/* ---------------- Tab 2: REPAIR TICKETS (Full CRUD) ---------------- */}
        {activeTab === "tickets" && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Filter and Action bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#1d1d20] p-3.5 rounded-xl border border-white/10">
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by ticket #, customer, model, issue..."
                  className="w-full sm:max-w-xs rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white placeholder:text-white/40 focus:border-[#ff5c00] focus:outline-none"
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-lg border border-white/15 bg-[#1d1d20] px-3 py-1.5 text-xs text-white focus:border-[#ff5c00] focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Diagnosing">Diagnosing</option>
                  <option value="In repair">In repair</option>
                  <option value="Waiting parts">Waiting parts</option>
                  <option value="Ready">Ready</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-white/50">{filteredTickets.length} tickets</span>
                <button
                  onClick={() => setShowAddTicket(true)}
                  className="rounded-lg bg-[#ff5c00] hover:bg-[#ff7a1f] px-3.5 py-1.5 text-xs font-semibold text-white transition-all shadow"
                >
                  + Add Ticket
                </button>
              </div>
            </div>

            {/* Tickets Table */}
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#1d1d20]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-white/10 bg-white/[0.03] text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                    <tr>
                      <th className="px-4 py-3">Ticket</th>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Device & Issue</th>
                      <th className="px-4 py-3">Priority</th>
                      <th className="px-4 py-3">Estimate</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredTickets.map((t) => (
                      <tr key={t.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-4 py-3 font-mono font-medium text-[#ff8a3d]">{t.id}</td>
                        <td className="px-4 py-3 font-medium text-white/90">{t.customer}</td>
                        <td className="px-4 py-3">
                          <span className="block text-white/80">{t.dev}</span>
                          <span className="block text-[11px] text-white/45">{t.issue}</span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider ${
                              t.priority === "Express"
                                ? "bg-red-500/20 text-red-300 border border-red-500/30"
                                : t.priority === "Urgent"
                                ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                                : "bg-white/10 text-white/60"
                            }`}
                          >
                            {t.priority}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-white/90">₹{t.cost.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          {/* Live Status Selector */}
                          <select
                            value={t.state}
                            onChange={(e) => handleUpdateStatus(t.id, e.target.value as any)}
                            className="rounded border border-white/15 bg-[#252529] px-2 py-1 text-[11px] text-white focus:outline-none focus:border-[#ff5c00]"
                          >
                            <option value="Diagnosing">Diagnosing</option>
                            <option value="In repair">In repair</option>
                            <option value="Waiting parts">Waiting parts</option>
                            <option value="Ready">Ready</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => handleDeleteTicket(t.id)}
                            className="text-white/40 hover:text-red-400 p-1 transition-colors text-xs"
                            title="Delete Ticket"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* ---------------- Tab 3: PRODUCTION BATCHES ---------------- */}
        {activeTab === "batches" && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between bg-[#1d1d20] p-4 rounded-xl border border-white/10">
              <div>
                <h3 className="text-sm font-semibold text-white">Active Lab Runs</h3>
                <p className="text-xs text-white/50">48-hour burn-in and titanium CNC milling queues.</p>
              </div>
              <button
                onClick={() => setShowAddBatch(true)}
                className="rounded-lg bg-[#ff5c00] hover:bg-[#ff7a1f] px-4 py-2 text-xs font-semibold text-white shadow"
              >
                + New Batch
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {batches.map((b) => (
                <div
                  key={b.id}
                  className="rounded-xl border border-white/10 bg-[#1d1d20] p-5 flex flex-col justify-between space-y-4 hover:border-white/20 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#ff8a3d]">{b.id}</span>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/60">
                      {b.stage}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-white text-base">{b.model}</h4>
                    <p className="text-xs text-white/50 mt-1">{b.units} units scheduled</p>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono text-white/70 mb-1.5">
                      <span>Progress</span>
                      <span>{b.pct}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#ff5c00] to-[#ffa566]"
                        style={{ width: `${b.pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ---------------- Tab 4: PARTS INVENTORY ---------------- */}
        {activeTab === "inventory" && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between bg-[#1d1d20] p-4 rounded-xl border border-white/10">
              <div>
                <h3 className="text-sm font-semibold text-white">Genuine Parts Inventory</h3>
                <p className="text-xs text-white/50">Stock levels for displays, batteries, and CNC titanium parts.</p>
              </div>
              <button
                onClick={() => setShowAddPart(true)}
                className="rounded-lg bg-[#ff5c00] hover:bg-[#ff7a1f] px-4 py-2 text-xs font-semibold text-white shadow"
              >
                + Add Part Stock
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#1d1d20]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-white/10 bg-white/[0.03] text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3">Code</th>
                    <th className="px-4 py-3">Part Name</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">In Stock</th>
                    <th className="px-4 py-3">Unit Price</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Adjust</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {inventory.map((item) => (
                    <tr key={item.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3 font-mono text-white/60">{item.id}</td>
                      <td className="px-4 py-3 font-medium text-white/90">{item.name}</td>
                      <td className="px-4 py-3 text-white/50">{item.category}</td>
                      <td className="px-4 py-3 font-mono font-bold text-white/90">{item.stock} pcs</td>
                      <td className="px-4 py-3 font-mono text-white/70">₹{item.price}</td>
                      <td className="px-4 py-3">
                        {item.stock <= item.min ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-red-500/20 text-red-300">
                            Low Stock
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300">
                            Healthy
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() =>
                            setInventory(
                              inventory.map((p) =>
                                p.id === item.id ? { ...p, stock: p.stock + 10 } : p
                              )
                            )
                          }
                          className="rounded bg-white/10 hover:bg-white/20 px-2 py-1 text-[11px] text-white/80"
                        >
                          +10 Stock
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </main>

      {/* ---------------- MODAL 1: ADD TICKET ---------------- */}
      <AnimatePresence>
        {showAddTicket && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#1f1f23] p-6 shadow-2xl text-white"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#ff5c00]" />
                  Add New Repair Ticket
                </h3>
                <button
                  onClick={() => setShowAddTicket(false)}
                  className="text-white/50 hover:text-white p-1 text-sm"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateTicket} className="mt-4 space-y-3.5 text-xs">
                <div>
                  <label className="block text-white/60 mb-1">Customer Full Name *</label>
                  <input
                    required
                    type="text"
                    value={newTicket.customer}
                    onChange={(e) => setNewTicket({ ...newTicket, customer: e.target.value })}
                    placeholder="e.g. Rahul Mehta"
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white placeholder:text-white/30 focus:border-[#ff5c00] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/60 mb-1">Device Model</label>
                    <input
                      type="text"
                      value={newTicket.dev}
                      onChange={(e) => setNewTicket({ ...newTicket, dev: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 mb-1">Estimated Cost (₹)</label>
                    <input
                      type="number"
                      value={newTicket.cost}
                      onChange={(e) => setNewTicket({ ...newTicket, cost: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 mb-1">Issue / Fault Description</label>
                  <input
                    type="text"
                    value={newTicket.issue}
                    onChange={(e) => setNewTicket({ ...newTicket, issue: e.target.value })}
                    placeholder="e.g. Shattered front AMOLED, touch responsive"
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/60 mb-1">Priority</label>
                    <select
                      value={newTicket.priority}
                      onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value as any })}
                      className="w-full rounded-lg border border-white/15 bg-[#2a2a2e] px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                    >
                      <option value="Normal">Normal</option>
                      <option value="Urgent">Urgent</option>
                      <option value="Express">Express</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/60 mb-1">Initial Status</label>
                    <select
                      value={newTicket.state}
                      onChange={(e) => setNewTicket({ ...newTicket, state: e.target.value as any })}
                      className="w-full rounded-lg border border-white/15 bg-[#2a2a2e] px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                    >
                      <option value="Diagnosing">Diagnosing</option>
                      <option value="In repair">In repair</option>
                      <option value="Waiting parts">Waiting parts</option>
                      <option value="Ready">Ready</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setShowAddTicket(false)}
                    className="rounded-lg px-4 py-2 text-white/60 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#ff5c00] hover:bg-[#ff7a1f] px-5 py-2 font-semibold text-white shadow"
                  >
                    Create Ticket
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ---------------- MODAL 2: ADD PRODUCTION BATCH ---------------- */}
      <AnimatePresence>
        {showAddBatch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#1f1f23] p-6 shadow-2xl text-white"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-base font-bold text-white">Queue New Production Batch</h3>
                <button onClick={() => setShowAddBatch(false)} className="text-white/50 hover:text-white text-sm">
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateBatch} className="mt-4 space-y-3.5 text-xs">
                <div>
                  <label className="block text-white/60 mb-1">Batch Code</label>
                  <input
                    type="text"
                    value={newBatch.id}
                    onChange={(e) => setNewBatch({ ...newBatch, id: e.target.value })}
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-white/60 mb-1">Model / Assembly Target</label>
                  <select
                    value={newBatch.model}
                    onChange={(e) => setNewBatch({ ...newBatch, model: e.target.value })}
                    className="w-full rounded-lg border border-white/15 bg-[#2a2a2e] px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                  >
                    <option value="Volta One Pro">Volta One Pro (Flagship)</option>
                    <option value="Volta One">Volta One (Standard)</option>
                    <option value="Volta Air">Volta Air (Featherweight)</option>
                    <option value="Titanium Chassis">Titanium CNC Chassis</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/60 mb-1">Target Units</label>
                    <input
                      type="number"
                      value={newBatch.units}
                      onChange={(e) => setNewBatch({ ...newBatch, units: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 mb-1">Initial %</label>
                    <input
                      type="number"
                      value={newBatch.pct}
                      onChange={(e) => setNewBatch({ ...newBatch, pct: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 mb-1">Starting Phase</label>
                  <select
                    value={newBatch.stage}
                    onChange={(e) => setNewBatch({ ...newBatch, stage: e.target.value as any })}
                    className="w-full rounded-lg border border-white/15 bg-[#2a2a2e] px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                  >
                    <option value="Machining">Machining</option>
                    <option value="Assembly">Assembly</option>
                    <option value="Burn-in">Burn-in (48 hours)</option>
                    <option value="Calibration">Calibration</option>
                  </select>
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-white/10">
                  <button type="button" onClick={() => setShowAddBatch(false)} className="px-4 py-2 text-white/60 hover:text-white">
                    Cancel
                  </button>
                  <button type="submit" className="rounded-lg bg-[#ff5c00] hover:bg-[#ff7a1f] px-5 py-2 font-semibold text-white shadow">
                    Queue Batch
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ---------------- MODAL 3: ADD INVENTORY PART ---------------- */}
      <AnimatePresence>
        {showAddPart && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#1f1f23] p-6 shadow-2xl text-white"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-base font-bold text-white">Add Part to Inventory</h3>
                <button onClick={() => setShowAddPart(false)} className="text-white/50 hover:text-white text-sm">
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreatePart} className="mt-4 space-y-3.5 text-xs">
                <div>
                  <label className="block text-white/60 mb-1">Part Name *</label>
                  <input
                    required
                    type="text"
                    value={newPart.name}
                    onChange={(e) => setNewPart({ ...newPart, name: e.target.value })}
                    placeholder="e.g. 1-inch Sony Camera Sensor"
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/60 mb-1">Category</label>
                    <select
                      value={newPart.category}
                      onChange={(e) => setNewPart({ ...newPart, category: e.target.value as any })}
                      className="w-full rounded-lg border border-white/15 bg-[#2a2a2e] px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                    >
                      <option value="Display">Display</option>
                      <option value="Battery">Battery</option>
                      <option value="Frame">Frame</option>
                      <option value="Mainboard">Mainboard</option>
                      <option value="Sensor">Sensor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/60 mb-1">Unit Cost (₹)</label>
                    <input
                      type="number"
                      value={newPart.price}
                      onChange={(e) => setNewPart({ ...newPart, price: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/60 mb-1">Starting Stock</label>
                    <input
                      type="number"
                      value={newPart.stock}
                      onChange={(e) => setNewPart({ ...newPart, stock: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 mb-1">Low-Stock Alert Qty</label>
                    <input
                      type="number"
                      value={newPart.min}
                      onChange={(e) => setNewPart({ ...newPart, min: e.target.value })}
                      className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white focus:border-[#ff5c00] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-white/10">
                  <button type="button" onClick={() => setShowAddPart(false)} className="px-4 py-2 text-white/60 hover:text-white">
                    Cancel
                  </button>
                  <button type="submit" className="rounded-lg bg-[#ff5c00] hover:bg-[#ff7a1f] px-5 py-2 font-semibold text-white shadow">
                    Save Part
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
