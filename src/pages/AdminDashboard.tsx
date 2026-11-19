import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE } from "@/lib/motion";
import { Link } from "@/Router";
import SpareParts from "@/components/admin/SpareParts";
import WarrantyClaims from "@/components/admin/WarrantyClaims";
import Technicians from "@/components/admin/Technicians";
import Franchises from "@/components/admin/Franchises";
import { useWorkshop } from "@/lib/workshop/storage";
import { ORDER_STATUSES, type OrderStatus, type RepairOrder as Order } from "@/lib/workshop/orders";

/* ------------------------------------------------------------------ */
/* MobFixo Admin Workspace — BOX format (sharp, no circles)           */
/* ------------------------------------------------------------------ */

const ORANGE = "#c05600";
const INK = "#362620";
const PAGE = "#f8fae7";
const BORDER = "#e4dcc4";

/* 12-week sample activity, ascending with small dips */
const ACTIVITY = [2, 3, 2.5, 4, 5, 4.5, 6, 5.5, 7, 6.5, 8, 9];

const SERVICE_MIX = [
  { label: "Screen", count: 2, color: ORANGE },
  { label: "Battery", count: 2, color: INK },
  { label: "Water Damage", count: 1, color: INK },
];

const NAV = [
  { id: "overview", label: "Overview", badge: null, icon: "grid" },
  { id: "bookings", label: "Bookings", badge: "new", icon: "calendar" },
  { id: "services", label: "Services", badge: null, icon: "wrench" },
  { id: "customers", label: "Customers", badge: null, icon: "users" },
  { id: "brands", label: "Manage Brands", badge: null, icon: "tag" },
  { id: "phones", label: "Manage Phones", badge: null, icon: "phone" },
  { id: "mservices", label: "Manage Services", badge: null, icon: "list" },
  { id: "sprice", label: "Services Price", badge: null, icon: "rupee" },
  { id: "bulk", label: "Bulk Price Update", badge: null, icon: "bulk" },
  { id: "orders", label: "Manage Orders", badge: "newOrders", icon: "box" },
  { id: "spares", label: "Spare Parts", badge: "stockRequests", icon: "box" },
  { id: "warranty", label: "Warranty Claims", badge: "claims", icon: "shield" },
  { id: "technicians", label: "Manage Technicians", badge: null, icon: "users" },
  { id: "franchises", label: "Franchise", badge: null, icon: "tag" },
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
      <rect x="3" y="5" width="18" height="16" rx="1" />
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
      <rect x="5" y="4" width="14" height="17" rx="1" />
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
  home: <path d="M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5" />,
  list: (
    <>
      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
    </>
  ),
  tag: (
    <>
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
      <path d="M7.5 7.5h.01" />
    </>
  ),
  pencil: <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" />,
  rupee: <path d="M6 4h12M6 8h12M6 12h5a4 4 0 0 0 0-8M8 20l6-8M6 16l5 4" />,
  box: (
    <>
      <path d="M21 8 12 3 3 8l9 5 9-5Z" />
      <path d="M3 8v8l9 5 9-5V8" />
      <path d="M12 13v8" />
    </>
  ),
  bulk: (
    <>
      <path d="M12 3v11m0 0 4-4m-4 4-4-4" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
      <path d="M8 7h8" />
    </>
  ),
  phone: (
    <>
      <rect x="6" y="2" width="12" height="20" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  trash: <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6" />,
  out: <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />,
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

  const line = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L ${pts[pts.length - 1].x} ${H - PAD} L ${pts[0].x} ${H - PAD} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 h-52 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="actFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={ORANGE} stopOpacity="0.2" />
          <stop offset="100%" stopColor={ORANGE} stopOpacity="0" />
        </linearGradient>
      </defs>

      {[0.25, 0.5, 0.75, 1].map((f) => (
        <line
          key={f}
          x1={PAD}
          x2={W - PAD}
          y1={H - PAD - f * (H - PAD * 2)}
          y2={H - PAD - f * (H - PAD * 2)}
          stroke="#e7dfcb"
          strokeDasharray="4 5"
        />
      ))}

      <motion.path
        d={area}
        fill="url(#actFill)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.3 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke={ORANGE}
        strokeWidth="2.5"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
      />
      {pts.map((p, i) => (
        <motion.rect
          key={i}
          x={p.x - 3}
          y={p.y - 3}
          width="6"
          height="6"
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

/* ------------------------- bookings data ------------------------- */
type BookingStatus = "New" | "In progress" | "Ready" | "Complete";

type Booking = {
  id: string;
  customer: string;
  phone: string;
  repair: string;
  quote: number;
  when: string;
  status: BookingStatus;
};

const INITIAL_BOOKINGS: Booking[] = [
  { id: "MF-2045", customer: "Nisha Rao", phone: "+91 98···0957", repair: "Chip-Level Repair", quote: 2499, when: "03 Nov, 01:15 pm", status: "Complete" },
  { id: "MF-2044", customer: "Rohan Das", phone: "+91 96···3412", repair: "Screen Replacement", quote: 1499, when: "01 Nov, 11:15 am", status: "Complete" },
  { id: "MF-2043", customer: "Isha Kapoor", phone: "+91 95···7821", repair: "Software & Data", quote: 499, when: "30 Oct, 02:15 pm", status: "In progress" },
  { id: "MF-2042", customer: "Dev Malhotra", phone: "+91 99···5208", repair: "Battery Replacement", quote: 899, when: "27 Oct, 12:15 pm", status: "Ready" },
  { id: "MF-2041", customer: "Aarav Sharma", phone: "+91 98···1104", repair: "Screen Replacement", quote: 1499, when: "26 Oct, 04:40 pm", status: "New" },
  { id: "MF-2040", customer: "Simran Kaur", phone: "+91 97···6633", repair: "Water Damage", quote: 999, when: "25 Oct, 10:05 am", status: "In progress" },
  { id: "MF-2039", customer: "Kabir Nair", phone: "+91 90···4417", repair: "Charging Port", quote: 799, when: "24 Oct, 06:30 pm", status: "Complete" },
];

const STATUS_FILTERS: ("All" | BookingStatus)[] = ["All", "New", "In progress", "Ready", "Complete"];

const REPAIR_TYPES = [
  "Screen Replacement",
  "Battery Replacement",
  "Chip-Level Repair",
  "Water Damage",
  "Software & Data",
  "Charging Port",
];

/* ------------------------- services data ------------------------- */
const SERVICES = [
  { name: "Screen Replacement", price: 1499, duration: "45 min", warranty: "90 days", jobs: 128 },
  { name: "Battery Replacement", price: 899, duration: "30 min", warranty: "90 days", jobs: 96 },
  { name: "Chip-Level Repair", price: 2499, duration: "24 hrs", warranty: "180 days", jobs: 41 },
  { name: "Water Damage", price: 999, duration: "4–24 hrs", warranty: "90 days", jobs: 33 },
  { name: "Software & Data", price: 499, duration: "1 hr", warranty: "30 days", jobs: 57 },
  { name: "Charging Port", price: 799, duration: "45 min", warranty: "90 days", jobs: 62 },
];

/* ------------------------- customers data ------------------------- */
const CUSTOMERS = [
  { name: "Nisha Rao", phone: "+91 98···0957", email: "nisha@example.com", jobs: 3, spend: 4897, last: "03 Nov" },
  { name: "Rohan Das", phone: "+91 96···3412", email: "rohan@example.com", jobs: 1, spend: 1499, last: "01 Nov" },
  { name: "Isha Kapoor", phone: "+91 95···7821", email: "isha@example.com", jobs: 2, spend: 998, last: "30 Oct" },
  { name: "Dev Malhotra", phone: "+91 99···5208", email: "dev@example.com", jobs: 4, spend: 3296, last: "27 Oct" },
  { name: "Aarav Sharma", phone: "+91 98···1104", email: "aarav@example.com", jobs: 1, spend: 1499, last: "26 Oct" },
];

/* ------------------------- brands data ------------------------- */
const INITIAL_BRANDS = [
  "Apple",
  "Google",
  "Honor/Huwaei",
  "Micromax",
  "Motorola",
  "Nokia",
  "OnePlus",
  "Oppo",
  "Realme",
  "Samsung",
  "Vivo",
  "Xiaomi",
];

/* ------------------------- phones data ------------------------- */
type Phone = { id: number; brand: string; name: string; discount: number };

const INITIAL_PHONES: Phone[] = [
  { id: 1, brand: "Vivo", name: "S1", discount: 500 },
  { id: 2, brand: "Vivo", name: "S1 pro", discount: 500 },
  { id: 3, brand: "Vivo", name: "U10", discount: 0 },
  { id: 4, brand: "Vivo", name: "V 25 PRO", discount: 2000 },
  { id: 5, brand: "Vivo", name: "V 27", discount: 2000 },
  { id: 6, brand: "Vivo", name: "V 27 PRO", discount: 2000 },
  { id: 7, brand: "Vivo", name: "V 29 PRO", discount: 2000 },
  { id: 8, brand: "Vivo", name: "V 30 PRO", discount: 2000 },
  { id: 9, brand: "Vivo", name: "Y18", discount: 1500 },
  { id: 10, brand: "Vivo", name: "Y28", discount: 1500 },
  { id: 11, brand: "Vivo", name: "V11 Pro", discount: 0 },
  { id: 12, brand: "Vivo", name: "V15", discount: 0 },
  { id: 26, brand: "Vivo", name: "V15 pro", discount: 0 },
  { id: 13, brand: "Apple", name: "iPhone 12", discount: 2500 },
  { id: 14, brand: "Apple", name: "iPhone 13", discount: 3000 },
  { id: 15, brand: "Apple", name: "iPhone 14 Pro", discount: 4000 },
  { id: 16, brand: "Apple", name: "iPhone 15", discount: 4500 },
  { id: 17, brand: "Samsung", name: "Galaxy S22", discount: 2500 },
  { id: 18, brand: "Samsung", name: "Galaxy S23 Ultra", discount: 4000 },
  { id: 19, brand: "Samsung", name: "Galaxy A54", discount: 1500 },
  { id: 20, brand: "Xiaomi", name: "Redmi Note 13", discount: 1000 },
  { id: 21, brand: "Xiaomi", name: "Xiaomi 14", discount: 2500 },
  { id: 22, brand: "OnePlus", name: "OnePlus 12", discount: 3000 },
  { id: 23, brand: "OnePlus", name: "Nord CE 4", discount: 1500 },
  { id: 24, brand: "Oppo", name: "Reno 11", discount: 2000 },
  { id: 25, brand: "Realme", name: "Realme 12 Pro", discount: 1800 },
];

const PHONE_PAGE_SIZE = 8;

/* --------------------- manage services (names) --------------------- */
const INITIAL_SERVICE_NAMES = [
  "Audio Jack",
  "Back Camera",
  "Back Glass",
  "Back Panel",
  "Battery",
  "Cabinet Or Frame",
  "Camera Glass",
  "Charge Port",
  "Charging Flex",
  "Chart Port PCB",
  "Charging Jack",
  "Connector",
  "Earpiece",
  "Face ID",
  "Fingerprint Sensor",
  "Frame",
  "Front Camera",
  "Home Button",
  "LCD Backlight",
  "Loud Speaker",
  "Microphone",
  "Motherboard",
  "Power IC",
  "Proximity Sensor",
  "Receiver",
  "Screen / Display",
  "SIM Tray",
  "Speaker",
  "Touch And Lcd",
  "Touch IC",
  "Touch Screen / Glass",
  "Vibration Motor",
  "Volume Button",
  "Wifi IC",
];

const SERVICE_PAGE_SIZE = 10;

/* ------------------------ service prices ------------------------ */
/** key = brand|phone|service -> price (number | null = not set) */
type PriceMap = Record<string, number | null>;

const INITIAL_PRICES: PriceMap = {
  "Vivo|V15 pro|Touch And Lcd": 4200,
  "Vivo|V15 pro|Touch Screen / Glass": 2520,
  "Vivo|V15 pro|Battery": 2142,
  "Vivo|V15 pro|Charge Port": 1285,
  "Vivo|V15 pro|Back Camera": 1890,
  "Vivo|V15 pro|Frame": null,
  "Vivo|S1|Touch And Lcd": 3100,
  "Vivo|S1|Battery": 1590,
  "Vivo|S1|Charge Port": 990,
  "Apple|iPhone 14 Pro|Touch And Lcd": 12400,
  "Apple|iPhone 14 Pro|Battery": 5600,
  "Apple|iPhone 14 Pro|Back Glass": 6800,
  "Samsung|Galaxy S23 Ultra|Touch And Lcd": 9800,
  "Samsung|Galaxy S23 Ultra|Battery": 3400,
};

const priceKey = (brand: string, phone: string, service: string) =>
  `${brand}|${phone}|${service}`;


const statusTone = (s: string) =>
  s === "Complete"
    ? { bg: "#e7dfcb", fg: "#4b342e" }
    : s === "Ready"
      ? { bg: "#e6e9cf", fg: "#5a6630" }
      : s === "In progress"
        ? { bg: "#f7e7d6", fg: ORANGE }
        : { bg: "#eae6d6", fg: "#6b5a3e" };

export default function AdminDashboard({ onAuth }: { onAuth: (v: boolean) => void }) {
  const [tab, setTab] = useState("overview");
  const { state: workshop, dispatch: dispatchWorkshop } = useWorkshop();
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [filter, setFilter] = useState<"All" | BookingStatus>("All");
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({
    customer: "",
    phone: "",
    repair: "Screen Replacement",
    quote: "1499",
    status: "New" as BookingStatus,
  });

  const [brands, setBrands] = useState<string[]>(INITIAL_BRANDS);
  const [brandInput, setBrandInput] = useState("");
  const [brandSearch, setBrandSearch] = useState("");
  const [brandQuery, setBrandQuery] = useState("");
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");
  const [brandMsg, setBrandMsg] = useState<string | null>(null);

  const visibleBrands = brands
    .map((name, idx) => ({ name, idx }))
    .filter((b) => b.name.toLowerCase().includes(brandQuery.trim().toLowerCase()));

  const flash = (m: string) => {
    setBrandMsg(m);
    window.setTimeout(() => setBrandMsg(null), 2200);
  };

  const addBrand = (e: React.FormEvent) => {
    e.preventDefault();
    const name = brandInput.trim();
    if (!name) return;
    if (brands.some((b) => b.toLowerCase() === name.toLowerCase())) {
      flash(`"${name}" already exists.`);
      return;
    }
    setBrands((prev) => [...prev, name]);
    setBrandInput("");
    flash(`Added "${name}".`);
  };

  const startEdit = (idx: number) => {
    setEditIdx(idx);
    setEditValue(brands[idx]);
  };

  /**
   * Prices are stored under "brand|phone|service". When one of those names is edited,
   * move the stored prices to the new name — otherwise a rename silently orphans them.
   */
  const renamePriceKeys = (part: 0 | 1 | 2, from: string, to: string, brand?: string) =>
    setPrices((prev) => {
      const next: PriceMap = {};
      for (const [key, value] of Object.entries(prev)) {
        const parts = key.split("|");
        if (parts[part] === from && (brand === undefined || parts[0] === brand)) parts[part] = to;
        next[parts.join("|")] = value;
      }
      return next;
    });

  const saveEdit = () => {
    if (editIdx === null) return;
    const name = editValue.trim();
    if (!name) return;
    const dup = brands.some((b, i) => i !== editIdx && b.toLowerCase() === name.toLowerCase());
    if (dup) {
      flash(`"${name}" already exists.`);
      return;
    }
    const old = brands[editIdx];
    setBrands((prev) => prev.map((b, i) => (i === editIdx ? name : b)));
    if (old !== name) {
      // carry the brand's phones, prices and any open selections over to the new name
      setPhones((prev) => prev.map((ph) => (ph.brand === old ? { ...ph, brand: name } : ph)));
      renamePriceKeys(0, old, name);
      setPhoneBrand((cur) => (cur === old ? name : cur));
      setPriceBrand((cur) => (cur === old ? name : cur));
      setBulkBrand((cur) => (cur === old ? name : cur));
    }
    flash(`Renamed to "${name}".`);
    setEditIdx(null);
    setEditValue("");
  };

  const deleteBrand = (idx: number) => {
    const name = brands[idx];
    if (!window.confirm(`Delete brand "${name}"?`)) return;
    setBrands((prev) => prev.filter((_, i) => i !== idx));
    if (editIdx === idx) setEditIdx(null);
    flash(`Deleted "${name}".`);
  };

  const [phones, setPhones] = useState<Phone[]>(INITIAL_PHONES);
  const [phoneBrandSel, setPhoneBrand] = useState("");
  /* a stored selection goes stale if that brand is deleted on the Manage Brands tab */
  const phoneBrand = brands.includes(phoneBrandSel) ? phoneBrandSel : "";
  const [phoneSearch, setPhoneSearch] = useState("");
  const [phoneQuery, setPhoneQuery] = useState("");
  const [phoneName, setPhoneName] = useState("");
  const [phoneDiscount, setPhoneDiscount] = useState("");
  const [editPhone, setEditPhone] = useState<{ id: number; name: string; discount: number } | null>(null);
  const [phoneMsg, setPhoneMsg] = useState<string | null>(null);
  const [phonePage, setPhonePage] = useState(1);

  const brandPhones = phoneBrand
    ? phones.filter(
        (ph) =>
          ph.brand === phoneBrand &&
          ph.name.toLowerCase().includes(phoneQuery.trim().toLowerCase())
      )
    : [];

  const phonePages = Math.max(1, Math.ceil(brandPhones.length / PHONE_PAGE_SIZE));
  const safePhonePage = Math.min(phonePage, phonePages);
  const phoneRows = brandPhones.slice(
    (safePhonePage - 1) * PHONE_PAGE_SIZE,
    safePhonePage * PHONE_PAGE_SIZE
  );

  const flashPhone = (m: string) => {
    setPhoneMsg(m);
    window.setTimeout(() => setPhoneMsg(null), 2200);
  };

  const addPhone = (e: React.FormEvent) => {
    e.preventDefault();
    const name = phoneName.trim();
    if (!name || !phoneBrand) return;
    const dup = phones.some(
      (ph) => ph.brand === phoneBrand && ph.name.toLowerCase() === name.toLowerCase()
    );
    if (dup) {
      flashPhone(`"${name}" already exists for ${phoneBrand}.`);
      return;
    }
    setPhones((prev) => [
      ...prev,
      {
        id: Math.max(0, ...prev.map((p) => p.id)) + 1,
        brand: phoneBrand,
        name,
        discount: Number(phoneDiscount) || 0,
      },
    ]);
    setPhoneName("");
    setPhoneDiscount("");
    flashPhone(`Added "${name}" to ${phoneBrand}.`);
  };

  const savePhone = () => {
    if (!editPhone) return;
    const name = editPhone.name.trim();
    if (!name) return;
    const dup = phones.some(
      (ph) =>
        ph.id !== editPhone.id &&
        ph.brand === phoneBrand &&
        ph.name.toLowerCase() === name.toLowerCase()
    );
    if (dup) {
      flashPhone(`"${name}" already exists for ${phoneBrand}.`);
      return;
    }
    const old = phones.find((ph) => ph.id === editPhone.id)?.name;
    setPhones((prev) =>
      prev.map((ph) =>
        ph.id === editPhone.id ? { ...ph, name, discount: editPhone.discount } : ph
      )
    );
    if (old && old !== name) {
      renamePriceKeys(1, old, name, phoneBrand);
      if (priceBrand === phoneBrand) setPricePhone((cur) => (cur === old ? name : cur));
      if (bulkBrand === phoneBrand) setBulkDevice((cur) => (cur === old ? name : cur));
    }
    flashPhone(`Updated "${name}".`);
    setEditPhone(null);
  };

  const deletePhone = (id: number) => {
    const target = phones.find((ph) => ph.id === id);
    if (!target) return;
    if (!window.confirm(`Delete phone "${target.name}" from ${target.brand}?`)) return;
    setPhones((prev) => prev.filter((ph) => ph.id !== id));
    if (editPhone?.id === id) setEditPhone(null);
    flashPhone(`Deleted "${target.name}".`);
  };

  const [svcList, setSvcList] = useState<string[]>(INITIAL_SERVICE_NAMES);
  const [svcSearch, setSvcSearch] = useState("");
  const [svcQuery, setSvcQuery] = useState("");
  const [svcPage, setSvcPage] = useState(1);
  const [svcName, setSvcName] = useState("");
  const [editSvcIdx, setEditSvcIdx] = useState<number | null>(null);
  const [editSvcValue, setEditSvcValue] = useState("");
  const [svcMsg, setSvcMsg] = useState<string | null>(null);

  const visibleServices = svcList
    .map((name, idx) => ({ name, idx }))
    .filter((x) => x.name.toLowerCase().includes(svcQuery.trim().toLowerCase()));

  const svcPages = Math.max(1, Math.ceil(visibleServices.length / SERVICE_PAGE_SIZE));
  const safeSvcPage = Math.min(svcPage, svcPages);
  const svcRows = visibleServices.slice(
    (safeSvcPage - 1) * SERVICE_PAGE_SIZE,
    safeSvcPage * SERVICE_PAGE_SIZE
  );

  const flashSvc = (m: string) => {
    setSvcMsg(m);
    window.setTimeout(() => setSvcMsg(null), 2200);
  };

  const addService = (e: React.FormEvent) => {
    e.preventDefault();
    const name = svcName.trim();
    if (!name) return;
    if (svcList.some((x) => x.toLowerCase() === name.toLowerCase())) {
      flashSvc(`"${name}" already exists.`);
      return;
    }
    setSvcList((prev) => [...prev, name]);
    setSvcName("");
    flashSvc(`Added "${name}".`);
  };

  const startEditSvc = (idx: number) => {
    setEditSvcIdx(idx);
    setEditSvcValue(svcList[idx]);
  };

  const saveService = () => {
    if (editSvcIdx === null) return;
    const name = editSvcValue.trim();
    if (!name) return;
    const dup = svcList.some((x, i) => i !== editSvcIdx && x.toLowerCase() === name.toLowerCase());
    if (dup) {
      flashSvc(`"${name}" already exists.`);
      return;
    }
    const old = svcList[editSvcIdx];
    setSvcList((prev) => prev.map((x, i) => (i === editSvcIdx ? name : x)));
    if (old !== name) {
      renamePriceKeys(2, old, name);
      setPriceService((cur) => (cur === old ? name : cur));
    }
    flashSvc(`Renamed to "${name}".`);
    setEditSvcIdx(null);
    setEditSvcValue("");
  };

  const deleteService = (idx: number) => {
    const name = svcList[idx];
    if (!window.confirm(`Delete service "${name}"?`)) return;
    setSvcList((prev) => prev.filter((_, i) => i !== idx));
    if (editSvcIdx === idx) setEditSvcIdx(null);
    flashSvc(`Deleted "${name}".`);
  };

  const [prices, setPrices] = useState<PriceMap>(INITIAL_PRICES);
  const [priceBrandSel, setPriceBrand] = useState("Vivo");
  const [pricePhoneSel, setPricePhone] = useState("V15 pro");
  const [priceServiceSel, setPriceService] = useState("Touch And Lcd");
  const [priceInput, setPriceInput] = useState("");
  const [priceMsg, setPriceMsg] = useState<string | null>(null);

  /* Resolve the stored selection against what actually exists, so a dropdown can never
     show one item while the price underneath belongs to another (e.g. after a delete). */
  const priceBrand = brands.includes(priceBrandSel) ? priceBrandSel : (brands[0] ?? "");
  const priceBrandPhones = phones.filter((ph) => ph.brand === priceBrand).map((ph) => ph.name);
  const pricePhone = priceBrandPhones.includes(pricePhoneSel) ? pricePhoneSel : (priceBrandPhones[0] ?? "");
  const priceService = svcList.includes(priceServiceSel) ? priceServiceSel : (svcList[0] ?? "");
  const currentPriceKey = priceKey(priceBrand, pricePhone, priceService);
  const fetchedPrice = prices[currentPriceKey] ?? null;

  /** auto-fetch into the input whenever the selection changes */
  useEffect(() => {
    const v = prices[currentPriceKey] ?? null;
    setPriceInput(v === null ? "" : v.toFixed(2));
  }, [priceBrand, pricePhone, priceService, prices, currentPriceKey]);

  const flashPrice = (m: string) => {
    setPriceMsg(m);
    window.setTimeout(() => setPriceMsg(null), 2400);
  };

  const updatePrice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pricePhone || !priceService) {
      flashPrice("Add a phone and a service for this brand first.");
      return;
    }
    const num = Number(priceInput);
    if (priceInput.trim() === "" || Number.isNaN(num) || num < 0) {
      flashPrice("Enter a valid price first.");
      return;
    }
    setPrices((prev) => ({ ...prev, [currentPriceKey]: num }));
    flashPrice(`Updated ${priceService} for ${pricePhone} → ₹${num.toFixed(2)}`);
  };

  /** rows for the selected phone across all services */
  const phonePriceRows = svcList
    .map((name, idx) => ({ name, idx, price: prices[priceKey(priceBrand, pricePhone, name)] ?? null }))
    .sort((a, b) => (a.price === null ? 1 : b.price === null ? -1 : b.price - a.price));

  /* ------------------- bulk price update ------------------- */
  const [bulkBrandSel, setBulkBrand] = useState("Vivo");
  const [bulkDeviceSel, setBulkDevice] = useState("");
  const [bulkUploadType, setBulkUploadType] = useState("");
  const [bulkFile, setBulkFile] = useState<File | null>(null);
  const [bulkMsg, setBulkMsg] = useState<string | null>(null);
  const [bulkMsgTone, setBulkMsgTone] = useState<"ok" | "warn">("ok");

  const bulkBrand = brands.includes(bulkBrandSel) ? bulkBrandSel : (brands[0] ?? "");
  const bulkDevices = phones.filter((ph) => ph.brand === bulkBrand).map((ph) => ph.name);
  const bulkDevice = bulkDeviceSel === "ALL" || bulkDevices.includes(bulkDeviceSel) ? bulkDeviceSel : "";

  const flashBulk = (m: string, tone: "ok" | "warn" = "ok") => {
    setBulkMsg(m);
    setBulkMsgTone(tone);
    window.setTimeout(() => setBulkMsg(null), 4200);
  };

  /** empty template CSV — one row per service name, blank price cells */
  const downloadTemplate = () => {
    const rows: string[][] = [
      ["Brand", "Phone", "Service Name", "Price (Rs.)"],
    ];

    const targetDevices =
      bulkDevice && bulkDevice !== "ALL" ? [bulkDevice] : bulkDevices;

    if (!targetDevices.length) {
      flashBulk(`No phones available for ${bulkBrand}. Add phones first.`, "warn");
      return;
    }

    targetDevices.forEach((ph) => {
      svcList.forEach((sv) => {
        rows.push([bulkBrand, ph, sv, ""]);
      });
    });

    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `bulk-prices-${bulkBrand}${bulkDevice && bulkDevice !== "ALL" ? `-${bulkDevice}` : "-all"}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    flashBulk(
      `Downloaded ${targetDevices.length > 1 ? `${targetDevices.length} devices` : `"${targetDevices[0]}"`} · ${rows.length - 1} rows. Fill the Price column, then upload.`
    );
  };

  /** parse uploaded CSV and write prices straight into the price map */
  const handleUpload = (file: File) => {
    if (!bulkUploadType) {
      flashBulk("Please choose the upload type first.", "warn");
      return;
    }
    if (!file.name.toLowerCase().endsWith(".csv")) {
      flashBulk("Only .csv files are accepted.", "warn");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      const lines = text.split(/\r?\n/).filter((l) => l.trim());
      if (lines.length < 2) {
        flashBulk("That file looks empty. Re-download the template and fill it.", "warn");
        return;
      }

      const parseRow = (line: string): string[] =>
        line
          .split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/)
          .map((c) => c.trim().replace(/^"|"$/g, ""));

      let updated = 0;
      let added = 0;
      let skipped = 0;
      const seenPhones = new Set<string>();

      lines.slice(1).forEach((line) => {
        const cols = parseRow(line);
        if (cols.length < 4) {
          skipped++;
          return;
        }
        const [brand, phone, service, priceRaw] = cols;
        const price = Number(priceRaw.replace(/[^0-9.-]/g, ""));
        if (!brand || !phone || !service || priceRaw.trim() === "" || Number.isNaN(price)) {
          skipped++;
          return;
        }

        const key = priceKey(brand, phone, service);
        const existed = key in prices && prices[key] !== null;
        setPrices((prev) => ({ ...prev, [key]: price }));
        existed ? updated++ : added++;
        seenPhones.add(phone);

        // make sure the phone exists in the catalogue for its brand
        setPhones((prev) =>
          prev.some((ph) => ph.brand === brand && ph.name === phone)
            ? prev
            : [
                ...prev,
                {
                  id: Math.max(0, ...prev.map((p) => p.id)) + 1,
                  brand,
                  name: phone,
                  discount: 0,
                },
              ]
        );
      });

      if (added + updated === 0) {
        flashBulk("No prices found in that file — fill the Price (Rs.) column, then upload again.", "warn");
        return;
      }
      setBulkFile(null);

      const phoneList = Array.from(seenPhones).slice(0, 3).join(", ");
      flashBulk(
        `${file.name} uploaded · ${added} added, ${updated} updated${skipped ? `, ${skipped} skipped` : ""}. ${
          seenPhones.size ? `Phones: ${phoneList}${seenPhones.size > 3 ? "…" : ""}` : ""
        }`
      );
    };
    reader.onerror = () => flashBulk("Could not read that file.", "warn");
    reader.readAsText(file);
  };

  /* --------------------- manage orders --------------------- */
  const orders = workshop?.orders ?? [];
  const [orderSearch, setOrderSearch] = useState("");
  const [orderQuery, setOrderQuery] = useState("");
  const [orderMsg, setOrderMsg] = useState<string | null>(null);
  const [invDraft, setInvDraft] = useState<Record<string, string>>({});
  const [storeDraft, setStoreDraft] = useState<Record<string, string>>({});

  const visibleOrders = orders.filter((o) => {
    const q = orderQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      o.id.includes(q) ||
      o.name.toLowerCase().includes(q) ||
      o.email.toLowerCase().includes(q) ||
      o.store.toLowerCase().includes(q) ||
      o.status.toLowerCase().includes(q)
    );
  });

  const flashOrder = (m: string) => {
    setOrderMsg(m);
    window.setTimeout(() => setOrderMsg(null), 2600);
  };

  const updateOrder = async (id: string, patch: Partial<Order>) => {
    try {
      await dispatchWorkshop({ type: "update-order", id, patch });
      return true;
    } catch (e) {
      flashOrder(e instanceof Error ? e.message : "Order could not be saved.");
      return false;
    }
  };

  const deleteOrder = async (id: string) => {
    if (!window.confirm(`Delete order ${id}?`)) return;
    try {
      await dispatchWorkshop({ type: "delete-order", id });
      flashOrder(`Order ${id} deleted. Issued repair bills remain in the warranty register.`);
    } catch (e) { flashOrder(e instanceof Error ? e.message : "Unable to delete order."); }
  };

  const saveStore = (id: string, fallback: string) =>
    updateOrder(id, { store: storeDraft[id] ?? fallback });

  const saveInventory = async (id: string) => {
    const order = orders.find((o) => o.id === id);
    if (!order || order.inventoryLocked) return;
    const raw = invDraft[id] ?? "";
    const val = Number(raw);
    if (raw.trim() === "" || Number.isNaN(val) || val < 0) {
      flashOrder("Enter a valid inventory cost first.");
      return;
    }
    if (await updateOrder(id, { inventoryCost: val, inventoryLocked: true })) {
      flashOrder(`Inventory cost for ${id} set to ₹${val.toFixed(2)} — locked.`);
    }
  };

  const filtered = bookings.filter((b) => filter === "All" || b.status === filter);
  const counts = {
    All: bookings.length,
    New: bookings.filter((b) => b.status === "New").length,
    "In progress": bookings.filter((b) => b.status === "In progress").length,
    Ready: bookings.filter((b) => b.status === "Ready").length,
    Complete: bookings.filter((b) => b.status === "Complete").length,
  } as Record<string, number>;

  const updateStatus = (id: string, status: BookingStatus) =>
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));

  const addBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customer.trim()) return;
    setBookings((prev) => [
      {
        id: `MF-${2046 + prev.length - INITIAL_BOOKINGS.length}`,
        customer: form.customer,
        phone: form.phone || "+91 90···0000",
        repair: form.repair,
        quote: Number(form.quote) || 999,
        when: "Just now",
        status: form.status,
      },
      ...prev,
    ]);
    setForm({ customer: "", phone: "", repair: "Screen Replacement", quote: "1499", status: "New" });
    setShowNew(false);
  };

  const exportCsv = () => {
    const rows = [
      ["Job", "Customer", "Phone", "Repair", "Quote", "Status", "Date"],
      ...bookings.map((b) => [b.id, b.customer, b.phone, b.repair, String(b.quote), b.status, b.when]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "mobfixo-bookings.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="flex min-h-screen flex-col md:flex-row"
      style={{ background: PAGE, fontFamily: "Inter, system-ui, sans-serif" }}
    >
      {/* ================= SIDEBAR ================= */}
      <aside
        className="flex w-full shrink-0 flex-col px-4 py-5 md:sticky md:top-0 md:h-[100svh] md:w-[240px] md:py-6"
        style={{ background: INK }}
      >
        <div className="px-2">
          <p className="text-[1.35rem] font-bold leading-none tracking-tight text-white">
            Mob<span style={{ color: ORANGE }}>Fixo</span>
          </p>
          <p className="mt-2 text-[0.55rem] font-medium uppercase tracking-[0.3em] text-white/40">
            Admin workspace
          </p>
        </div>

        <nav className="mt-6 flex min-h-0 gap-1.5 overflow-x-auto pb-2 md:flex-1 md:flex-col md:overflow-y-auto md:overflow-x-hidden" aria-label="Admin navigation">
          {NAV.map((n) => {
            const active = tab === n.id;
            return (
              <button
                key={n.id}
                onClick={() => setTab(n.id)}
                className="flex shrink-0 items-center gap-3 whitespace-nowrap rounded-none px-3.5 py-3 text-[0.86rem] font-medium transition-colors duration-300"
                aria-current={active ? "page" : undefined}
                style={
                  active
                    ? { background: ORANGE, color: "#fff" }
                    : { color: "rgba(255,255,255,0.55)" }
                }
              >
                <Icon name={n.icon} className="h-[18px] w-[18px]" strokeWidth={active ? 1.8 : 1.5} />
                <span className="flex-1 text-left">{n.label}</span>
                {n.badge && (() => {
                  const value =
                    n.badge === "new"
                      ? counts.New
                      : n.badge === "newOrders"
                        ? orders.filter((o) => o.status === "Order Received").length
                        : n.badge === "stockRequests"
                          ? workshop?.requests.filter((r) => r.status === "Pending").length ?? 0
                          : n.badge === "claims"
                            ? workshop?.claims.filter((c) => c.status === "Pending").length ?? 0
                            : Number(n.badge);
                  if (!value) return null;
                  return (
                    <span
                      className="flex h-5 min-w-5 items-center justify-center rounded-none px-1 text-[0.62rem] font-bold"
                      style={active ? { background: "#fffdf6", color: ORANGE } : { background: "#4a362d", color: "#fff" }}
                    >
                      {value}
                    </span>
                  );
                })()}
              </button>
            );
          })}
        </nav>

        <div className="mt-2 flex shrink-0 gap-1.5 border-t border-white/10 pt-3 md:mt-auto md:flex-col md:pt-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-none px-3.5 py-2.5 text-[0.8rem] text-white/45 transition-colors duration-500 hover:text-white"
          >
            <Icon name="home" className="h-4 w-4" />
            View public site
          </Link>
          <button
            onClick={() => onAuth(false)}
            className="flex items-center gap-3 rounded-none px-3.5 py-2.5 text-left text-[0.8rem] text-white/45 transition-colors duration-500 hover:text-white"
          >
            <Icon name="out" className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="min-w-0 flex-1 px-6 py-7 sm:px-9 sm:py-9">
        {/* header row */}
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
              {tab === "brands" && "Manage Brands"}
              {tab === "phones" && "Manage Phones"}
              {tab === "mservices" && "Manage Services"}
              {tab === "sprice" && "Services Price"}
              {tab === "bulk" && "Bulk Price Update"}
              {tab === "orders" && "Manage Orders (New)"}
              {tab === "spares" && "Spare Parts"}
              {tab === "warranty" && "Warranty Claims"}
              {tab === "technicians" && "Manage Technicians"}
              {tab === "franchises" && "Franchise"}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className="flex items-center gap-2 rounded-none border px-3 py-1.5 text-[0.68rem] font-medium"
              style={{ borderColor: BORDER, color: "#7d6a5c", background: "#fffdf6" }}
            >
              <span className="h-2 w-2 rounded-none bg-[#7a8f4a]" />
              Demo data
            </span>
            <button
              className="relative flex h-9 w-9 items-center justify-center rounded-none border"
              style={{ borderColor: BORDER, background: "#fffdf6", color: "#6b5a4a" }}
              aria-label="Notifications"
            >
              <Icon name="bell" className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-none" style={{ background: ORANGE }} />
            </button>
            <span
              className="flex h-9 w-9 items-center justify-center rounded-none text-[0.68rem] font-bold text-white"
              style={{ background: INK }}
            >
              MF
            </span>
          </div>
        </div>

        {/* demo banner */}
        <div
          className="mt-6 flex items-start gap-3 rounded-none border px-4 py-3.5"
          style={{ background: "#f6ece0", borderColor: "#e8d3bd" }}
        >
          <Icon name="warn" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.8} />
          <p className="text-[0.78rem] leading-relaxed" style={{ color: "#6b4a38" }}>
            <strong style={{ color: INK }}>Demo dashboard.</strong> Orders, spare parts,
            warranty claims and employee files are saved only in this browser. Other
            sample tools use temporary data. A secure authentication/API backend is
            required before using real customer information.
          </p>
        </div>

        {/* content */}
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
                {/* 4 stat cards — BOX style */}
                <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                  {CARDS.map((c, i) => (
                    <motion.div
                      key={c.label}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.05 + i * 0.07 }}
                      whileHover={{ y: -3 }}
                      className="group relative overflow-hidden rounded-none border p-5"
                      style={{
                        background: c.orange ? ORANGE : c.dark ? INK : "#fffdf6",
                        borderColor: c.orange || c.dark ? "transparent" : BORDER,
                        color: c.orange || c.dark ? "#fff" : INK,
                        boxShadow: c.orange || c.dark ? "0 10px 24px -12px rgba(0,0,0,0.35)" : "none",
                      }}
                    >
                      {/* square corner accent */}
                      <span
                        className="pointer-events-none absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2"
                        style={{ borderColor: c.orange || c.dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.08)" }}
                      />

                      <div className="flex items-start justify-between">
                        <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em]" style={{ opacity: 0.8 }}>
                          {c.label}
                        </p>
                        <span
                          className="flex h-9 w-9 items-center justify-center rounded-none border"
                          style={{
                            borderColor: c.orange || c.dark ? "rgba(255,255,255,0.28)" : BORDER,
                            color: c.orange || c.dark ? "#fff" : "#a2937f",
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

                {/* bottom row */}
                <div className="mt-5 grid gap-5 lg:grid-cols-3">
                  {/* activity chart */}
                  <div className="rounded-none border p-6 lg:col-span-2" style={{ background: "#fffdf6", borderColor: BORDER }}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3
                          className="text-[1.35rem] leading-tight"
                          style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}
                        >
                          Repair activity
                        </h3>
                        <p className="mt-1 text-[0.75rem]" style={{ color: "#a2937f" }}>
                          Sample bookings · last 12 weeks
                        </p>
                      </div>
                      <span
                        className="rounded-none border px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em]"
                        style={{ borderColor: BORDER, color: "#7d6a5c" }}
                      >
                        12 weeks
                      </span>
                    </div>
                    <ActivityChart />
                  </div>

                  {/* service mix */}
                  <div className="rounded-none border p-6" style={{ background: "#fffdf6", borderColor: BORDER }}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3
                          className="text-[1.35rem] leading-tight"
                          style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}
                        >
                          Service mix
                        </h3>
                        <p className="mt-1 text-[0.75rem]" style={{ color: "#a2937f" }}>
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
                            <span className="font-mono text-[0.72rem]" style={{ color: "#a2937f" }}>
                              {s.count}
                            </span>
                          </div>
                          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-none" style={{ background: "#e7dfcb" }}>
                            <motion.div
                              className="h-full rounded-none"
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

            {tab === "spares" && <SpareParts />}
            {tab === "warranty" && <WarrantyClaims />}
            {tab === "technicians" && <Technicians />}
            {tab === "franchises" && <Franchises />}

            {tab === "bookings" && (
              <div>
                {/* page head */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2
                      className="text-[1.9rem] leading-none"
                      style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}
                    >
                      Bookings
                    </h2>
                    <p className="mt-2 text-[0.82rem]" style={{ color: "#7d6a5c" }}>
                      Manage the repair queue and export a CSV.
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => setShowNew(true)}
                      className="flex items-center gap-2 rounded-none px-4 py-3 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white transition-opacity duration-300 hover:opacity-90"
                      style={{ background: ORANGE }}
                    >
                      <Icon name="clipboard" className="h-3.5 w-3.5" strokeWidth={2} />
                      New booking
                    </button>
                    <button
                      onClick={exportCsv}
                      className="flex items-center gap-2 rounded-none border px-4 py-3 text-[0.62rem] font-bold uppercase tracking-[0.14em] transition-colors duration-300"
                      style={{ borderColor: BORDER, color: "#4b342e", background: "#fffdf6" }}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
                        <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" />
                      </svg>
                      Export CSV
                    </button>
                  </div>
                </div>

                {/* filters */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {STATUS_FILTERS.map((f) => {
                    const active = filter === f;
                    return (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className="rounded-none border px-3.5 py-2 text-[0.7rem] font-semibold transition-colors duration-300"
                        style={
                          active
                            ? { background: INK, borderColor: INK, color: "#fff" }
                            : { background: "#fffdf6", borderColor: BORDER, color: "#5a4a40" }
                        }
                      >
                        {f === "All" ? `All (${counts.All})` : f}
                      </button>
                    );
                  })}
                </div>

                {/* table */}
                <div className="mt-4 overflow-x-auto rounded-none border" style={{ background: "#fffdf6", borderColor: BORDER }}>
                  <table className="w-full min-w-[760px] text-left text-[0.82rem]">
                    <thead>
                      <tr
                        className="border-b text-[0.56rem] font-bold uppercase tracking-[0.18em]"
                        style={{ borderColor: BORDER, color: "#a2937f" }}
                      >
                        <th className="px-5 py-4">Job</th>
                        <th className="px-5 py-4">Customer</th>
                        <th className="px-5 py-4">Repair</th>
                        <th className="px-5 py-4">Quote</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4">Change status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((b, i) => {
                        const tone = statusTone(b.status);
                        return (
                          <motion.tr
                            key={b.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, ease: EASE, delay: i * 0.03 }}
                            className="border-b last:border-0"
                            style={{ borderColor: "#e7dfcb" }}
                          >
                            <td className="px-5 py-4">
                              <span className="block font-semibold" style={{ color: INK }}>
                                {b.id}
                              </span>
                              <span className="block text-[0.7rem] whitespace-nowrap" style={{ color: "#a2937f" }}>
                                {b.when}
                              </span>
                            </td>

                            <td className="px-5 py-4">
                              <span className="block font-semibold" style={{ color: INK }}>
                                {b.customer}
                              </span>
                              <span className="block text-[0.7rem]" style={{ color: "#a2937f" }}>
                                {b.phone}
                              </span>
                            </td>

                            <td className="px-5 py-4" style={{ color: "#4b342e" }}>
                              {b.repair}
                            </td>

                            <td className="px-5 py-4 font-semibold" style={{ color: INK }}>
                              ₹{b.quote.toLocaleString("en-IN")}
                            </td>

                            <td className="px-5 py-4">
                              <span
                                className="inline-flex items-center gap-1.5 rounded-none px-2.5 py-1 text-[0.7rem] font-semibold"
                                style={{ background: tone.bg, color: tone.fg }}
                              >
                                <span className="inline-block h-1.5 w-1.5" style={{ background: tone.fg }} />
                                {b.status}
                              </span>
                            </td>

                            <td className="px-5 py-4">
                              <select
                                value={b.status}
                                onChange={(e) => updateStatus(b.id, e.target.value as BookingStatus)}
                                className="rounded-none border px-2.5 py-2 text-[0.72rem]"
                                style={{ borderColor: BORDER, color: "#4b342e", background: "#fffdf6" }}
                              >
                                {STATUS_FILTERS.filter((f) => f !== "All").map((s2) => (
                                  <option key={s2} value={s2}>
                                    {s2}
                                  </option>
                                ))}
                              </select>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </tbody>
                  </table>

                  {filtered.length === 0 && (
                    <p className="px-5 py-12 text-center text-[0.82rem]" style={{ color: "#a2937f" }}>
                      No bookings with this status yet.
                    </p>
                  )}
                </div>
              </div>
            )}

            {tab === "services" && (
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2
                      className="text-[1.9rem] leading-none"
                      style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}
                    >
                      Services
                    </h2>
                    <p className="mt-2 text-[0.82rem]" style={{ color: "#7d6a5c" }}>
                      Published repair catalogue, pricing and warranty terms.
                    </p>
                  </div>
                  <span
                    className="rounded-none border px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em]"
                    style={{ borderColor: BORDER, color: "#7d6a5c", background: "#fffdf6" }}
                  >
                    {SERVICES.length} services live
                  </span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {SERVICES.map((sv, i) => (
                    <motion.div
                      key={sv.name}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: EASE, delay: i * 0.05 }}
                      className="rounded-none border p-5"
                      style={{ background: "#fffdf6", borderColor: BORDER }}
                    >
                      <div className="flex items-start justify-between">
                        <h3 className="text-[1.02rem] font-semibold" style={{ color: INK }}>
                          {sv.name}
                        </h3>
                        <Icon name="wrench" className="h-4 w-4" />
                      </div>
                      <p className="mt-3 text-[1.6rem] leading-none" style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}>
                        ₹{sv.price.toLocaleString("en-IN")}
                      </p>
                      <div className="mt-4 space-y-1.5 text-[0.74rem]" style={{ color: "#7d6a5c" }}>
                        <p>Turnaround · {sv.duration}</p>
                        <p>Warranty · {sv.warranty}</p>
                        <p>{sv.jobs} jobs completed</p>
                      </div>
                      <div className="mt-4 h-1.5 w-full" style={{ background: "#e7dfcb" }}>
                        <div className="h-full" style={{ width: `${Math.min(100, sv.jobs / 1.3)}%`, background: ORANGE }} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {tab === "brands" && (
              <div>
                {/* head: title + search */}
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2
                      className="text-[1.9rem] leading-none"
                      style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}
                    >
                      Manage Brands
                    </h2>
                    <p className="mt-2 text-[0.82rem]" style={{ color: "#7d6a5c" }}>
                      {brands.length} brands · add, rename or remove device makers.
                    </p>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setBrandQuery(brandSearch);
                    }}
                    className="flex items-stretch"
                  >
                    <input
                      value={brandSearch}
                      onChange={(e) => {
                        setBrandSearch(e.target.value);
                        if (!e.target.value) setBrandQuery("");
                      }}
                      placeholder="Search here"
                      className="w-56 rounded-none border px-3 py-2.5 text-[0.82rem] outline-none"
                      style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                    />
                    <button
                      type="submit"
                      className="rounded-none px-4 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white"
                      style={{ background: ORANGE }}
                    >
                      Search
                    </button>
                  </form>
                </div>

                {/* table */}
                <div className="mt-5 overflow-x-auto rounded-none border" style={{ background: "#fffdf6", borderColor: BORDER }}>
                  <table className="w-full min-w-[560px] text-left text-[0.84rem]">
                    <thead>
                      <tr
                        className="border-b text-[0.6rem] font-bold uppercase tracking-[0.16em]"
                        style={{ borderColor: BORDER, color: "#7d6a5c", background: "#f1eddd" }}
                      >
                        <th className="w-20 px-5 py-3.5 text-center">Sl no.</th>
                        <th className="px-5 py-3.5 text-center">Brand</th>
                        <th className="w-48 px-5 py-3.5 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleBrands.map(({ name, idx }, i) => {
                        const editing = editIdx === idx;
                        return (
                          <motion.tr
                            key={`${name}-${idx}`}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, ease: EASE, delay: i * 0.02 }}
                            className="border-b last:border-0"
                            style={{ borderColor: "#e7dfcb" }}
                          >
                            <td className="px-5 py-3.5 text-center" style={{ color: "#7d6a5c" }}>
                              {i + 1}
                            </td>
                            <td className="px-5 py-3.5 text-center">
                              {editing ? (
                                <input
                                  autoFocus
                                  value={editValue}
                                  onChange={(e) => setEditValue(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") saveEdit();
                                    if (e.key === "Escape") setEditIdx(null);
                                  }}
                                  className="w-full max-w-xs rounded-none border px-3 py-2 text-center text-[0.84rem] outline-none"
                                  style={{ borderColor: ORANGE, color: INK }}
                                />
                              ) : (
                                <span style={{ color: "#4b342e" }}>{name}</span>
                              )}
                            </td>
                            <td className="px-5 py-3.5">
                              <div className="flex items-center justify-center gap-2">
                                {editing ? (
                                  <>
                                    <button
                                      onClick={saveEdit}
                                      className="rounded-none px-3.5 py-2 text-[0.7rem] font-semibold text-white"
                                      style={{ background: "#5a6630" }}
                                    >
                                      Save
                                    </button>
                                    <button
                                      onClick={() => setEditIdx(null)}
                                      className="rounded-none border px-3.5 py-2 text-[0.7rem] font-semibold"
                                      style={{ borderColor: BORDER, color: "#4b342e", background: "#fffdf6" }}
                                    >
                                      Cancel
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    <button
                                      onClick={() => startEdit(idx)}
                                      className="flex items-center gap-1.5 rounded-none px-3.5 py-2 text-[0.7rem] font-semibold text-white"
                                      style={{ background: ORANGE }}
                                    >
                                      <Icon name="pencil" className="h-3 w-3" strokeWidth={2} />
                                      Edit
                                    </button>
                                    <button
                                      onClick={() => deleteBrand(idx)}
                                      className="flex items-center gap-1.5 rounded-none px-3.5 py-2 text-[0.7rem] font-semibold text-white"
                                      style={{ background: "#8f3f00" }}
                                    >
                                      <Icon name="trash" className="h-3 w-3" strokeWidth={2} />
                                      Delete
                                    </button>
                                  </>
                                )}
                              </div>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </tbody>
                  </table>

                  {visibleBrands.length === 0 && (
                    <p className="px-5 py-10 text-center text-[0.82rem]" style={{ color: "#a2937f" }}>
                      No brands match "{brandQuery}".
                    </p>
                  )}
                </div>

                {/* info strip */}
                <div
                  className="mt-5 rounded-none border px-4 py-3 text-[0.82rem]"
                  style={{ background: "#eef0d8", borderColor: "#d8dcb6", color: "#5a6630" }}
                >
                  Use this option to manage brands!
                </div>

                {/* add brand */}
                <form onSubmit={addBrand} className="mt-5">
                  <label className="block text-[0.95rem] font-semibold" style={{ color: INK }}>
                    Brand Name:
                  </label>
                  <input
                    value={brandInput}
                    onChange={(e) => setBrandInput(e.target.value)}
                    placeholder="e.g. Nothing"
                    className="mt-3 w-full rounded-none border px-3 py-2.5 text-[0.86rem] outline-none"
                    style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                  />
                  <div className="mt-5 flex justify-center">
                    <button
                      type="submit"
                      className="rounded-none px-5 py-2.5 text-[0.76rem] font-semibold text-white"
                      style={{ background: ORANGE }}
                    >
                      Add Brand
                    </button>
                  </div>
                </form>

                <AnimatePresence>
                  {brandMsg && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 text-center text-[0.8rem]"
                      style={{ color: ORANGE }}
                    >
                      {brandMsg}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            )}

            {tab === "phones" && (
              <div>
                <h2
                  className="text-[1.55rem] leading-none"
                  style={{ fontFamily: "Fraunces, Georgia, serif", color: "#7d6a5c" }}
                >
                  Use this option to manage phones!
                </h2>

                {/* brand select */}
                <select
                  value={phoneBrand}
                  onChange={(e) => {
                    setPhoneBrand(e.target.value);
                    setPhoneQuery("");
                    setPhoneSearch("");
                    setPhonePage(1);
                    setEditPhone(null);
                  }}
                  className="mt-6 w-full rounded-none border px-4 py-3.5 text-[0.92rem] outline-none"
                  style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                >
                  <option value="">Select a brand!</option>
                  {brands.map((b) => (
                    <option key={b} value={b}>
                      {b.toUpperCase()}
                    </option>
                  ))}
                </select>

                {phoneBrand ? (
                  <>
                    {/* search */}
                    <div className="mt-5 flex justify-end">
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          setPhoneQuery(phoneSearch);
                          setPhonePage(1);
                        }}
                        className="flex items-stretch"
                      >
                        <input
                          value={phoneSearch}
                          onChange={(e) => {
                            setPhoneSearch(e.target.value);
                            if (!e.target.value) {
                              setPhoneQuery("");
                              setPhonePage(1);
                            }
                          }}
                          placeholder="Search here"
                          className="w-56 rounded-none border px-3 py-2.5 text-[0.82rem] outline-none"
                          style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                        />
                        <button
                          type="submit"
                          className="rounded-none px-4 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white"
                          style={{ background: ORANGE }}
                        >
                          Search
                        </button>
                      </form>
                    </div>

                    {/* brand selected title */}
                    <h3
                      className="mt-4 text-center text-[1.35rem] leading-none"
                      style={{ fontFamily: "Fraunces, Georgia, serif", color: "#7d6a5c" }}
                    >
                      Brand Selected : {phoneBrand.toUpperCase()}
                    </h3>

                    {/* table */}
                    <div className="mt-5 overflow-x-auto rounded-none border" style={{ background: "#fffdf6", borderColor: BORDER }}>
                      <table className="w-full min-w-[620px] text-left text-[0.84rem]">
                        <thead>
                          <tr
                            className="border-b text-[0.6rem] font-bold uppercase tracking-[0.16em]"
                            style={{ borderColor: BORDER, color: "#7d6a5c", background: "#f1eddd" }}
                          >
                            <th className="w-20 px-5 py-3.5 text-center">Sl no.</th>
                            <th className="px-5 py-3.5 text-center">Phone Name</th>
                            <th className="px-5 py-3.5 text-center">Max Discount (in Rs.)</th>
                            <th className="w-48 px-5 py-3.5 text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {phoneRows.map((ph, i) => {
                            const editing = editPhone?.id === ph.id;
                            return (
                              <motion.tr
                                key={ph.id}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.28, ease: EASE, delay: i * 0.02 }}
                                className="border-b last:border-0"
                                style={{ borderColor: "#e7dfcb" }}
                              >
                                <td className="px-5 py-3.5 text-center" style={{ color: "#7d6a5c" }}>
                                  {(safePhonePage - 1) * PHONE_PAGE_SIZE + i + 1}
                                </td>

                                <td className="px-5 py-3.5 text-center">
                                  {editing ? (
                                    <input
                                      autoFocus
                                      value={editPhone!.name}
                                      onChange={(e) =>
                                        setEditPhone({ ...editPhone!, name: e.target.value })
                                      }
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") savePhone();
                                        if (e.key === "Escape") setEditPhone(null);
                                      }}
                                      className="w-full max-w-[200px] rounded-none border px-3 py-2 text-center text-[0.84rem] outline-none"
                                      style={{ borderColor: ORANGE, color: INK }}
                                    />
                                  ) : (
                                    <span style={{ color: "#4b342e" }}>{ph.name}</span>
                                  )}
                                </td>

                                <td className="px-5 py-3.5 text-center">
                                  {editing ? (
                                    <input
                                      type="number"
                                      value={editPhone!.discount}
                                      onChange={(e) =>
                                        setEditPhone({
                                          ...editPhone!,
                                          discount: Number(e.target.value) || 0,
                                        })
                                      }
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") savePhone();
                                        if (e.key === "Escape") setEditPhone(null);
                                      }}
                                      className="w-full max-w-[140px] rounded-none border px-3 py-2 text-center text-[0.84rem] outline-none"
                                      style={{ borderColor: ORANGE, color: INK }}
                                    />
                                  ) : (
                                    <span style={{ color: "#4b342e" }}>
                                      {ph.discount.toFixed(2)}
                                    </span>
                                  )}
                                </td>

                                <td className="px-5 py-3.5">
                                  <div className="flex items-center justify-center gap-2">
                                    {editing ? (
                                      <>
                                        <button
                                          onClick={savePhone}
                                          className="rounded-none px-3.5 py-2 text-[0.7rem] font-semibold text-white"
                                          style={{ background: "#5a6630" }}
                                        >
                                          Save
                                        </button>
                                        <button
                                          onClick={() => setEditPhone(null)}
                                          className="rounded-none border px-3.5 py-2 text-[0.7rem] font-semibold"
                                          style={{ borderColor: BORDER, color: "#4b342e", background: "#fffdf6" }}
                                        >
                                          Cancel
                                        </button>
                                      </>
                                    ) : (
                                      <>
                                        <button
                                          onClick={() =>
                                            setEditPhone({
                                              id: ph.id,
                                              name: ph.name,
                                              discount: ph.discount,
                                            })
                                          }
                                          className="flex items-center gap-1.5 rounded-none px-3.5 py-2 text-[0.7rem] font-semibold text-white"
                                          style={{ background: ORANGE }}
                                        >
                                          <Icon name="pencil" className="h-3 w-3" strokeWidth={2} />
                                          Edit
                                        </button>
                                        <button
                                          onClick={() => deletePhone(ph.id)}
                                          className="flex items-center gap-1.5 rounded-none px-3.5 py-2 text-[0.7rem] font-semibold text-white"
                                          style={{ background: "#8f3f00" }}
                                        >
                                          <Icon name="trash" className="h-3 w-3" strokeWidth={2} />
                                          Delete
                                        </button>
                                      </>
                                    )}
                                  </div>
                                </td>
                              </motion.tr>
                            );
                          })}
                        </tbody>
                      </table>

                      {brandPhones.length === 0 && (
                        <p className="px-5 py-10 text-center text-[0.82rem]" style={{ color: "#a2937f" }}>
                          {phoneQuery
                            ? `No phones match "${phoneQuery}" for ${phoneBrand}.`
                            : `No phones added for ${phoneBrand} yet.`}
                        </p>
                      )}
                    </div>

                    {/* pagination */}
                    {phonePages > 1 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {Array.from({ length: phonePages }).map((_, i) => {
                          const page = i + 1;
                          const active = page === safePhonePage;
                          return (
                            <button
                              key={page}
                              onClick={() => {
                                setPhonePage(page);
                                setEditPhone(null);
                              }}
                              className="rounded-none px-3.5 py-2 text-[0.72rem] font-semibold"
                              style={
                                active
                                  ? { background: "#fffdf6", border: `1px solid ${ORANGE}`, color: ORANGE }
                                  : { background: ORANGE, border: "1px solid transparent", color: "#fff" }
                              }
                            >
                              {page}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* green strip */}
                    <div
                      className="mt-5 rounded-none border px-4 py-3 text-[0.82rem]"
                      style={{ background: "#eef0d8", borderColor: "#d8dcb6", color: "#5a6630" }}
                    >
                      Use this option to add phones for this brand!
                    </div>

                    {/* add phone form */}
                    <form onSubmit={addPhone} className="mt-6 space-y-5">
                      <label className="block">
                        <span className="text-[0.95rem] font-semibold" style={{ color: INK }}>
                          Phone Name:
                        </span>
                        <input
                          value={phoneName}
                          onChange={(e) => setPhoneName(e.target.value)}
                          placeholder="e.g. V 31 PRO"
                          className="mt-3 w-full rounded-none border px-3 py-2.5 text-[0.86rem] outline-none"
                          style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                        />
                      </label>

                      <label className="block">
                        <span className="text-[0.95rem] font-semibold" style={{ color: INK }}>
                          Max Discount amount:
                        </span>
                        <span className="mt-3 flex items-stretch">
                          <span
                            className="flex items-center justify-center border border-r-0 px-3.5 text-[0.85rem]"
                            style={{ borderColor: BORDER, color: "#7d6a5c", background: "#efe9d8" }}
                          >
                            ₹
                          </span>
                          <input
                            type="number"
                            min="0"
                            value={phoneDiscount}
                            onChange={(e) => setPhoneDiscount(e.target.value)}
                            placeholder="0"
                            className="w-full rounded-none border px-3 py-2.5 text-[0.86rem] outline-none"
                            style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                          />
                        </span>
                      </label>

                      <div className="flex justify-center">
                        <button
                          type="submit"
                          className="rounded-none px-5 py-2.5 text-[0.76rem] font-semibold text-white"
                          style={{ background: ORANGE }}
                        >
                          Add Phone
                        </button>
                      </div>
                    </form>

                    <AnimatePresence>
                      {phoneMsg && (
                        <motion.p
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mt-4 text-center text-[0.8rem]"
                          style={{ color: ORANGE }}
                        >
                          {phoneMsg}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <p
                    className="mt-16 text-center text-[0.85rem]"
                    style={{ color: "#a2937f" }}
                  >
                    Select a brand above to view and manage its phone models.
                  </p>
                )}
              </div>
            )}

            {tab === "mservices" && (
              <div>
                {/* head: title + search */}
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2
                      className="text-[1.9rem] leading-none"
                      style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}
                    >
                      Manage Services
                    </h2>
                    <p className="mt-2 text-[0.82rem]" style={{ color: "#7d6a5c" }}>
                      {svcList.length} service names · used across bookings and quotes.
                    </p>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSvcQuery(svcSearch);
                      setSvcPage(1);
                    }}
                    className="flex items-stretch"
                  >
                    <input
                      value={svcSearch}
                      onChange={(e) => {
                        setSvcSearch(e.target.value);
                        if (!e.target.value) {
                          setSvcQuery("");
                          setSvcPage(1);
                        }
                      }}
                      placeholder="Search here"
                      className="w-56 rounded-none border px-3 py-2.5 text-[0.82rem] outline-none"
                      style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                    />
                    <button
                      type="submit"
                      className="rounded-none px-4 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white"
                      style={{ background: ORANGE }}
                    >
                      Search
                    </button>
                  </form>
                </div>

                {/* table */}
                <div className="mt-5 overflow-x-auto rounded-none border" style={{ background: "#fffdf6", borderColor: BORDER }}>
                  <table className="w-full min-w-[520px] text-left text-[0.84rem]">
                    <thead>
                      <tr
                        className="border-b text-[0.6rem] font-bold uppercase tracking-[0.16em]"
                        style={{ borderColor: BORDER, color: "#7d6a5c", background: "#f1eddd" }}
                      >
                        <th className="w-20 px-5 py-3.5 text-center">Sl no.</th>
                        <th className="px-5 py-3.5 text-center">Service Name</th>
                        <th className="w-48 px-5 py-3.5 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {svcRows.map(({ name, idx }, i) => {
                        const editing = editSvcIdx === idx;
                        return (
                          <motion.tr
                            key={`${name}-${idx}`}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, ease: EASE, delay: i * 0.02 }}
                            className="border-b last:border-0"
                            style={{ borderColor: "#e7dfcb" }}
                          >
                            <td className="px-5 py-3.5 text-center" style={{ color: "#7d6a5c" }}>
                              {(safeSvcPage - 1) * SERVICE_PAGE_SIZE + i + 1}
                            </td>
                            <td className="px-5 py-3.5 text-center">
                              {editing ? (
                                <input
                                  autoFocus
                                  value={editSvcValue}
                                  onChange={(e) => setEditSvcValue(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") saveService();
                                    if (e.key === "Escape") setEditSvcIdx(null);
                                  }}
                                  className="w-full max-w-xs rounded-none border px-3 py-2 text-center text-[0.84rem] outline-none"
                                  style={{ borderColor: ORANGE, color: INK }}
                                />
                              ) : (
                                <span style={{ color: "#4b342e" }}>{name}</span>
                              )}
                            </td>
                            <td className="px-5 py-3.5">
                              <div className="flex items-center justify-center gap-2">
                                {editing ? (
                                  <>
                                    <button
                                      onClick={saveService}
                                      className="rounded-none px-3.5 py-2 text-[0.7rem] font-semibold text-white"
                                      style={{ background: "#5a6630" }}
                                    >
                                      Save
                                    </button>
                                    <button
                                      onClick={() => setEditSvcIdx(null)}
                                      className="rounded-none border px-3.5 py-2 text-[0.7rem] font-semibold"
                                      style={{ borderColor: BORDER, color: "#4b342e", background: "#fffdf6" }}
                                    >
                                      Cancel
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    <button
                                      onClick={() => startEditSvc(idx)}
                                      className="flex items-center gap-1.5 rounded-none px-3.5 py-2 text-[0.7rem] font-semibold text-white"
                                      style={{ background: ORANGE }}
                                    >
                                      <Icon name="pencil" className="h-3 w-3" strokeWidth={2} />
                                      Edit
                                    </button>
                                    <button
                                      onClick={() => deleteService(idx)}
                                      className="flex items-center gap-1.5 rounded-none px-3.5 py-2 text-[0.7rem] font-semibold text-white"
                                      style={{ background: "#8f3f00" }}
                                    >
                                      <Icon name="trash" className="h-3 w-3" strokeWidth={2} />
                                      Delete
                                    </button>
                                  </>
                                )}
                              </div>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </tbody>
                  </table>

                  {visibleServices.length === 0 && (
                    <p className="px-5 py-10 text-center text-[0.82rem]" style={{ color: "#a2937f" }}>
                      No services match "{svcQuery}".
                    </p>
                  )}
                </div>

                {/* pagination */}
                {svcPages > 1 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {Array.from({ length: svcPages }).map((_, i) => {
                      const page = i + 1;
                      const active = page === safeSvcPage;
                      return (
                        <button
                          key={page}
                          onClick={() => {
                            setSvcPage(page);
                            setEditSvcIdx(null);
                          }}
                          className="rounded-none px-3.5 py-2 text-[0.72rem] font-semibold"
                          style={
                            active
                              ? { background: "#fffdf6", border: `1px solid ${ORANGE}`, color: ORANGE }
                              : { background: ORANGE, border: "1px solid transparent", color: "#fff" }
                          }
                        >
                          {page}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* green strip */}
                <div
                  className="mt-5 rounded-none border px-4 py-3 text-[0.82rem]"
                  style={{ background: "#eef0d8", borderColor: "#d8dcb6", color: "#5a6630" }}
                >
                  Use this option to manage services!
                </div>

                {/* add service form */}
                <form onSubmit={addService} className="mt-6">
                  <label className="block">
                    <span className="text-[0.95rem] font-semibold" style={{ color: INK }}>
                      Service Name:
                    </span>
                    <input
                      value={svcName}
                      onChange={(e) => setSvcName(e.target.value)}
                      placeholder="e.g. Wireless Charging Coil"
                      className="mt-3 w-full rounded-none border px-3 py-2.5 text-[0.86rem] outline-none"
                      style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                    />
                  </label>

                  <div className="mt-5 flex justify-center">
                    <button
                      type="submit"
                      className="rounded-none px-5 py-2.5 text-[0.76rem] font-semibold text-white"
                      style={{ background: ORANGE }}
                    >
                      Add Service
                    </button>
                  </div>
                </form>

                <AnimatePresence>
                  {svcMsg && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 text-center text-[0.8rem]"
                      style={{ color: ORANGE }}
                    >
                      {svcMsg}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            )}

            {tab === "sprice" && (
              <div>
                <h2
                  className="text-[1.75rem] leading-none"
                  style={{ fontFamily: "Fraunces, Georgia, serif", color: "#7d6a5c" }}
                >
                  Manage phone services price!
                </h2>

                {/* green strip */}
                <div
                  className="mt-5 rounded-none border px-4 py-3 text-[0.82rem]"
                  style={{ background: "#eef0d8", borderColor: "#d8dcb6", color: "#5a6630" }}
                >
                  Use this option to manage services!
                </div>

                {/* Select Brand */}
                <label className="mt-6 block">
                  <span className="text-[0.98rem] font-semibold" style={{ color: INK }}>
                    Select Brand
                  </span>
                  <select
                    value={priceBrand}
                    onChange={(e) => {
                      const b = e.target.value;
                      setPriceBrand(b);
                      const first = phones.find((ph) => ph.brand === b);
                      setPricePhone(first ? first.name : "");
                    }}
                    className="mt-3 w-full rounded-none border px-4 py-3.5 text-[0.92rem] outline-none"
                    style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                  >
                    {brands.map((b) => (
                      <option key={b} value={b}>
                        {b.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Select Phone */}
                <label className="mt-5 block">
                  <span className="text-[0.98rem] font-semibold" style={{ color: INK }}>
                    Select Phone
                  </span>
                  <select
                    value={pricePhone}
                    onChange={(e) => setPricePhone(e.target.value)}
                    className="mt-3 w-full rounded-none border px-4 py-3.5 text-[0.92rem] outline-none"
                    style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                  >
                    {priceBrandPhones.length === 0 && <option value="">No phones for this brand</option>}
                    {priceBrandPhones.map((ph) => (
                      <option key={ph} value={ph}>
                        {ph}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Select Service */}
                <label className="mt-5 block">
                  <span className="text-[0.98rem] font-semibold" style={{ color: INK }}>
                    Select Service
                  </span>
                  <select
                    value={priceService}
                    onChange={(e) => setPriceService(e.target.value)}
                    className="mt-3 w-full rounded-none border px-4 py-3.5 text-[0.92rem] outline-none"
                    style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                  >
                    {svcList.map((sv) => (
                      <option key={sv} value={sv}>
                        {sv}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Price row: label + input + update */}
                <div className="mt-6">
                  <p className="text-[0.98rem] font-semibold" style={{ color: INK }}>
                    Price for {priceService}
                  </p>

                  <form onSubmit={updatePrice} className="mt-3 flex flex-wrap items-center gap-3">
                    <input
                      value={priceInput}
                      onChange={(e) => setPriceInput(e.target.value)}
                      placeholder={fetchedPrice === null ? "No price available." : ""}
                      inputMode="decimal"
                      className="w-full max-w-[180px] rounded-none border px-3 py-2.5 text-[0.88rem] outline-none"
                      style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                    />
                    <button
                      type="submit"
                      className="rounded-none px-5 py-2.5 text-[0.76rem] font-semibold text-white"
                      style={{ background: ORANGE }}
                    >
                      Update Price
                    </button>

                    {fetchedPrice === null ? (
                      <span className="text-[0.74rem]" style={{ color: "#a2937f" }}>
                        No price available.
                      </span>
                    ) : (
                      <span className="text-[0.74rem]" style={{ color: "#5a6630" }}>
                        Auto-fetched ₹{fetchedPrice.toFixed(2)}
                      </span>
                    )}
                  </form>

                  <AnimatePresence>
                    {priceMsg && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-3 text-[0.8rem]"
                        style={{ color: ORANGE }}
                      >
                        {priceMsg}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* price table for the selected phone */}
                <div
                  className="mt-8 overflow-hidden rounded-none border"
                  style={{ background: "#fffdf6", borderColor: BORDER }}
                >
                  <h3
                    className="border-b px-5 py-4 text-center text-[1.25rem] leading-none"
                    style={{ borderColor: BORDER, color: "#7d6a5c", fontFamily: "Fraunces, Georgia, serif" }}
                  >
                    Service Price for {pricePhone || "—"}
                  </h3>

                  <table className="w-full min-w-[520px] text-left text-[0.84rem]">
                    <thead>
                      <tr
                        className="border-b text-[0.6rem] font-bold uppercase tracking-[0.16em]"
                        style={{ borderColor: BORDER, color: "#7d6a5c", background: "#f1eddd" }}
                      >
                        <th className="w-20 px-5 py-3.5 text-center">Sl no.</th>
                        <th className="px-5 py-3.5">Service Name</th>
                        <th className="w-40 px-5 py-3.5 text-right">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {phonePriceRows.map((row, i) => {
                        const isCurrent = row.name === priceService;
                        return (
                          <motion.tr
                            key={row.name}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.28, ease: EASE, delay: Math.min(i, 12) * 0.015 }}
                            onClick={() => setPriceService(row.name)}
                            className="cursor-pointer border-b last:border-0"
                            style={{
                              borderColor: "#e7dfcb",
                              background: isCurrent ? "#fbf3e6" : "transparent",
                            }}
                          >
                            <td className="px-5 py-3.5 text-center" style={{ color: "#7d6a5c" }}>
                              {i + 1}
                            </td>
                            <td
                              className="px-5 py-3.5 font-medium"
                              style={{ color: isCurrent ? ORANGE : "#4b342e" }}
                            >
                              {row.name}
                            </td>
                            <td
                              className="px-5 py-3.5 text-right font-semibold"
                              style={{ color: row.price === null ? "#b6a894" : INK }}
                            >
                              {row.price === null ? "No price available." : row.price.toFixed(2)}
                            </td>
                          </motion.tr>
                        );
                      })}
                    </tbody>
                  </table>

                  {phonePriceRows.length === 0 && (
                    <p className="px-5 py-10 text-center text-[0.82rem]" style={{ color: "#a2937f" }}>
                      No services yet. Add names in Manage Services first.
                    </p>
                  )}
                </div>
              </div>
            )}

            {tab === "bulk" && (
              <div>
                <h2
                  className="text-[1.75rem] leading-none"
                  style={{ fontFamily: "Fraunces, Georgia, serif", color: "#7d6a5c" }}
                >
                  Bulk Price Update
                </h2>

                {/* ===== row 1: brand + device + download ===== */}
                <div className="mt-8 grid gap-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                  <label className="block">
                    <span className="text-[0.88rem]" style={{ color: "#7d6a5c" }}>
                      Select Brand:
                    </span>
                    <select
                      value={bulkBrand}
                      onChange={(e) => {
                        setBulkBrand(e.target.value);
                        setBulkDevice("");
                      }}
                      className="mt-2 w-full rounded-none border px-3 py-2.5 text-[0.88rem] outline-none"
                      style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                    >
                      {brands.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[0.88rem]" style={{ color: "#7d6a5c" }}>
                      Select Device:
                    </span>
                    <select
                      value={bulkDevice}
                      onChange={(e) => setBulkDevice(e.target.value)}
                      className="mt-2 w-full rounded-none border px-3 py-2.5 text-[0.88rem] outline-none"
                      style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                    >
                      <option value="">Select phone!</option>
                      {bulkDevices.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                      {bulkDevices.length > 0 && (
                        <option value="ALL">All {bulkBrand} phones</option>
                      )}
                    </select>
                  </label>

                  <button
                    onClick={downloadTemplate}
                    className="rounded-none px-5 py-2.5 text-[0.76rem] font-semibold text-white"
                    style={{ background: ORANGE }}
                  >
                    Download CSV
                  </button>
                </div>

                {/* ===== row 2: upload type + file + upload ===== */}
                <div className="mt-8 grid gap-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                  <label className="block">
                    <span className="text-[0.88rem]" style={{ color: "#7d6a5c" }}>
                      Select Upload Type
                    </span>
                    <select
                      value={bulkUploadType}
                      onChange={(e) => setBulkUploadType(e.target.value)}
                      className="mt-2 w-full rounded-none border px-3 py-2.5 text-[0.88rem] outline-none"
                      style={{
                        borderColor: bulkUploadType ? BORDER : ORANGE,
                        color: bulkUploadType ? INK : "#a2937f",
                        background: "#fffdf6",
                      }}
                    >
                      <option value="">Select Upload Type</option>
                      <option value="single">Single device price</option>
                      <option value="all">All device price</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[0.88rem]" style={{ color: "#7d6a5c" }}>
                      Upload Serives Price
                    </span>
                    <span
                      className="mt-2 flex w-full items-center overflow-hidden rounded-none border"
                      style={{ borderColor: BORDER, background: "#fffdf6" }}
                    >
                      <span
                        className="cursor-pointer border-r px-3.5 py-2.5 text-[0.8rem] font-medium"
                        style={{ borderColor: BORDER, color: "#4b342e", background: "#efe9d8" }}
                        onClick={() => document.getElementById("bulk-file")?.click()}
                      >
                        Choose File
                      </span>
                      <span
                        className="truncate px-3 text-[0.8rem]"
                        style={{ color: bulkFile ? INK : "#a2937f" }}
                        onClick={() => document.getElementById("bulk-file")?.click()}
                      >
                        {bulkFile ? bulkFile.name : "No file chosen"}
                      </span>
                      <input
                        id="bulk-file"
                        type="file"
                        accept=".csv,text/csv"
                        className="hidden"
                        onChange={(e) => {
                          // only remember the file here — it is sent when "Upload" is pressed
                          const f = e.target.files?.[0];
                          if (f) setBulkFile(f);
                          e.target.value = ""; // lets the same file be picked again later
                        }}
                      />
                    </span>
                  </label>

                  <button
                    onClick={() => {
                      if (!bulkFile) {
                        flashBulk("Choose a CSV file first.", "warn");
                        return;
                      }
                      handleUpload(bulkFile);
                    }}
                    className="rounded-none px-5 py-2.5 text-[0.76rem] font-semibold text-white"
                    style={{ background: ORANGE }}
                  >
                    Upload
                  </button>
                </div>

                {/* note */}
                <p
                  className="mt-6 text-center text-[0.82rem] leading-relaxed"
                  style={{ color: "#8f3f00" }}
                >
                  <strong>Note :</strong> Please choose correct upload option according to
                  downloaded file.
                  <br />
                  Do not upload single device price using all device option and vice versa
                </p>

                {/* feedback */}
                <AnimatePresence>
                  {bulkMsg && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-5 rounded-none border px-4 py-3 text-[0.82rem]"
                      style={{
                        background: bulkMsgTone === "ok" ? "#eef0d8" : "#f8e7dd",
                        borderColor: bulkMsgTone === "ok" ? "#d8dcb6" : "#e8c9b4",
                        color: bulkMsgTone === "ok" ? "#5a6630" : "#8f3f00",
                      }}
                    >
                      {bulkMsg}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* how it works */}
                <div
                  className="mt-8 rounded-none border p-5"
                  style={{ background: "#fffdf6", borderColor: BORDER }}
                >
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em]" style={{ color: ORANGE }}>
                    How it works
                  </p>
                  <ol className="mt-4 space-y-2.5 text-[0.84rem]" style={{ color: "#4b342e" }}>
                    {[
                      "Pick a brand, then a device (or All phones) and download the empty CSV sheet.",
                      "Fill only the Price (Rs.) column — keep brand, phone and service names untouched.",
                      "Select the matching upload type: single device price or all device price.",
                      "Choose the filled file and press Upload — prices are added and updated instantly.",
                    ].map((t, i) => (
                      <li key={i} className="flex gap-3">
                        <span
                          className="flex h-5 w-5 shrink-0 items-center justify-center text-[0.62rem] font-bold text-white"
                          style={{ background: ORANGE }}
                        >
                          {i + 1}
                        </span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* live preview of what will change */}
                {bulkDevice && (
                  <div
                    className="mt-6 overflow-hidden rounded-none border"
                    style={{ background: "#fffdf6", borderColor: BORDER }}
                  >
                    <h3
                      className="border-b px-5 py-4 text-center text-[1.15rem] leading-none"
                      style={{ borderColor: BORDER, color: "#7d6a5c", fontFamily: "Fraunces, Georgia, serif" }}
                    >
                      Template rows for {bulkDevice === "ALL" ? `all ${bulkBrand} phones` : `${bulkBrand} · ${bulkDevice}`}
                    </h3>
                    <div className="max-h-72 overflow-y-auto">
                      <table className="w-full min-w-[460px] text-left text-[0.82rem]">
                        <thead>
                          <tr
                            className="border-b text-[0.58rem] font-bold uppercase tracking-[0.16em]"
                            style={{ borderColor: BORDER, color: "#7d6a5c", background: "#f1eddd" }}
                          >
                            <th className="px-5 py-3">Service Name</th>
                            <th className="w-40 px-5 py-3 text-right">Price (Rs.)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {svcList.map((sv) => {
                            const val =
                              prices[priceKey(bulkBrand, bulkDevice === "ALL" ? (bulkDevices[0] ?? "") : bulkDevice, sv)] ?? null;
                            return (
                              <tr key={sv} className="border-b last:border-0" style={{ borderColor: "#e7dfcb" }}>
                                <td className="px-5 py-2.5" style={{ color: "#4b342e" }}>
                                  {sv}
                                </td>
                                <td
                                  className="px-5 py-2.5 text-right"
                                  style={{ color: val === null ? "#b6a894" : INK }}
                                >
                                  {val === null ? "—" : val.toFixed(2)}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {tab === "orders" && (
              <div>
                {/* head: title + search */}
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2
                      className="text-[1.85rem] leading-none"
                      style={{ fontFamily: "Fraunces, Georgia, serif", color: "#7d6a5c" }}
                    >
                      Manage Orders (New)
                    </h2>
                    <p className="mt-2 text-[0.82rem]" style={{ color: "#a2937f" }}>
                      {orders.length} live orders · inventory cost locks after the first save.
                    </p>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setOrderQuery(orderSearch);
                    }}
                    className="flex items-stretch"
                  >
                    <input
                      value={orderSearch}
                      onChange={(e) => {
                        setOrderSearch(e.target.value);
                        if (!e.target.value) setOrderQuery("");
                      }}
                      placeholder="search here"
                      className="w-56 rounded-none border px-3 py-2.5 text-[0.82rem] outline-none"
                      style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                    />
                    <button
                      type="submit"
                      className="rounded-none px-4 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white"
                      style={{ background: ORANGE }}
                    >
                      Search
                    </button>
                  </form>
                </div>

                <AnimatePresence>
                  {orderMsg && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 rounded-none border px-4 py-3 text-[0.8rem]"
                      style={{ background: "#eef0d8", borderColor: "#d8dcb6", color: "#5a6630" }}
                    >
                      {orderMsg}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* wide order board */}
                <div className="mt-5 overflow-x-auto rounded-none border" style={{ background: "#fffdf6", borderColor: BORDER }}>
                  <table className="w-full min-w-[1180px] border-collapse text-left text-[0.78rem]">
                    <thead>
                      <tr
                        className="border-b text-[0.58rem] font-bold uppercase tracking-[0.14em]"
                        style={{ borderColor: BORDER, color: "#7d6a5c", background: "#f1eddd" }}
                      >
                        <th className="w-[112px] border-r px-3 py-3" style={{ borderColor: BORDER }}>Order Id:</th>
                        <th className="w-[190px] border-r px-3 py-3" style={{ borderColor: BORDER }}>User:</th>
                        <th className="w-[290px] border-r px-3 py-3" style={{ borderColor: BORDER }}>Details:</th>
                        <th className="w-[168px] border-r px-3 py-3" style={{ borderColor: BORDER }}>Address:</th>
                        <th className="w-[120px] border-r px-3 py-3" style={{ borderColor: BORDER }}>Pickup/visit:</th>
                        <th className="w-[112px] border-r px-3 py-3" style={{ borderColor: BORDER }}>Payment Type:</th>
                        <th className="w-[128px] border-r px-3 py-3" style={{ borderColor: BORDER }}>Date:</th>
                        <th className="w-[110px] border-r px-3 py-3" style={{ borderColor: BORDER }}>Delivery Date:</th>
                        <th className="w-[178px] px-3 py-3" style={{ borderColor: BORDER }}>Status:</th>
                      </tr>
                    </thead>

                    <tbody>
                      {visibleOrders.map((o) => {
                        const total = o.items.reduce((sum, it) => sum + it.cost, 0);
                        const editingInv = !o.inventoryLocked;

                        return (
                          <motion.tr
                            key={o.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="border-b align-top last:border-0"
                            style={{ borderColor: BORDER }}
                          >
                            {/* Order id + delete */}
                            <td className="border-r px-3 py-4" style={{ borderColor: "#e7dfcb" }}>
                              <p className="font-semibold" style={{ color: ORANGE }}>{o.id}</p>
                              <button
                                onClick={() => deleteOrder(o.id)}
                                className="mt-4 rounded-none px-3 py-1.5 text-[0.66rem] font-semibold text-white"
                                style={{ background: "#a33a12" }}
                              >
                                Delete this Order!
                              </button>
                            </td>

                            {/* User */}
                            <td className="border-r px-3 py-4" style={{ borderColor: "#e7dfcb" }}>
                              <p style={{ color: "#4b342e" }}>
                                <strong>Name:</strong> {o.name}
                              </p>
                              <p className="mt-0.5 break-all" style={{ color: "#7d6a5c" }}>
                                <strong>Email:</strong> {o.email}
                              </p>
                              <p className="mt-0.5" style={{ color: "#7d6a5c" }}>
                                <strong>Store:</strong> {o.store}
                              </p>

                              <select
                                value={storeDraft[o.id] ?? o.store}
                                onChange={(e) => setStoreDraft({ ...storeDraft, [o.id]: e.target.value })}
                                className="mt-3 w-full rounded-none border px-2 py-1.5 text-[0.7rem]"
                                style={{ borderColor: BORDER, color: "#4b342e", background: "#fffdf6" }}
                              >
                                {[o.store, ...(workshop?.franchises.map((f) => f.name) ?? []).filter((st) => st !== o.store)].map((st) => (
                                  <option key={st} value={st}>
                                    {st.length > 22 ? `${st.slice(0, 22)}…` : st}
                                  </option>
                                ))}
                              </select>

                              <button
                                onClick={async () => {
                                  if (await saveStore(o.id, o.store)) flashOrder(`Store updated for ${o.id}.`);
                                }}
                                className="mt-2 w-full rounded-none border px-2 py-1.5 text-[0.7rem] font-semibold"
                                style={{ borderColor: BORDER, color: "#4b342e", background: "#fffdf6" }}
                              >
                                Update Store
                              </button>

                              {o.viaWeb && (
                                <p
                                  className="mt-3 px-2 py-3 text-center text-[0.94rem] leading-snug text-white"
                                  style={{ background: "#4d5c2c" }}
                                >
                                  Order placed
                                  <br />
                                  through web
                                </p>
                              )}
                            </td>

                            {/* Details */}
                            <td className="border-r px-2 py-3" style={{ borderColor: "#e7dfcb" }}>
                              <table className="w-full border-collapse text-[0.72rem]">
                                <thead>
                                  <tr style={{ color: "#4b342e", background: "#f7f2e3" }}>
                                    <th className="w-8 border px-1.5 py-1.5 text-center" style={{ borderColor: "#c05600" }}>No.</th>
                                    <th className="border px-1.5 py-1.5 text-center" style={{ borderColor: "#c05600" }}>Device</th>
                                    <th className="border px-1.5 py-1.5 text-center" style={{ borderColor: "#c05600" }}>Service</th>
                                    <th className="w-16 border px-1.5 py-1.5 text-center" style={{ borderColor: "#c05600" }}>Cost</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {o.items.map((it, idx) => (
                                    <tr key={idx}>
                                      <td className="border px-1.5 py-1.5 text-center" style={{ borderColor: "#c05600", color: "#4b342e" }}>
                                        {idx + 1}.
                                      </td>
                                      <td className="border px-1.5 py-1.5 text-center" style={{ borderColor: "#c05600", color: "#4b342e" }}>
                                        {it.device}
                                      </td>
                                      <td className="border px-1.5 py-1.5 text-center" style={{ borderColor: "#c05600", color: "#4b342e" }}>
                                        {it.service}
                                      </td>
                                      <td className="border px-1.5 py-1.5 text-center whitespace-nowrap" style={{ borderColor: "#c05600", color: "#4b342e" }}>
                                        ₹{it.cost}
                                      </td>
                                    </tr>
                                  ))}
                                  <tr>
                                    <td colSpan={3} className="border px-1.5 py-1.5 text-left" style={{ borderColor: "#c05600", color: "#4b342e" }}>
                                      Total Amount :
                                    </td>
                                    <td className="border px-1.5 py-1.5 text-center" style={{ borderColor: "#c05600", color: "#8f3f00" }}>
                                      ₹{total.toFixed(2)}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td colSpan={3} className="border px-1.5 py-1.5 text-left" style={{ borderColor: "#c05600", color: "#4b342e" }}>
                                      Inventory Cost :
                                    </td>
                                    <td className="border px-1.5 py-1.5 text-center" style={{ borderColor: "#c05600", color: o.inventoryCost === null ? "#8f3f00" : "#4b342e" }}>
                                      {o.inventoryCost === null ? "Not Updated" : `₹${o.inventoryCost.toFixed(2)}`}
                                    </td>
                                  </tr>
                                </tbody>
                              </table>

                              {editingInv ? (
                                <>
                                  <textarea
                                    value={invDraft[o.id] ?? ""}
                                    onChange={(e) => setInvDraft({ ...invDraft, [o.id]: e.target.value })}
                                    placeholder="Enter inventory cost"
                                    rows={2}
                                    className="mt-2 w-full resize-none rounded-none border px-2 py-1.5 text-[0.72rem] outline-none"
                                    style={{ borderColor: "#c05600", color: INK }}
                                  />
                                  <p className="mt-1.5 text-[0.7rem] font-semibold" style={{ color: "#8f3f00" }}>
                                    * You can update inventory cost one time only
                                  </p>
                                  <button
                                    onClick={() => saveInventory(o.id)}
                                    className="mt-2 rounded-none px-3 py-1.5 text-[0.68rem] font-semibold text-white"
                                    style={{ background: "#a33a12" }}
                                  >
                                    Update Cost
                                  </button>
                                </>
                              ) : (
                                <p className="mt-1.5 text-[0.7rem] font-semibold" style={{ color: "#8f3f00" }}>
                                  * You have already updated inventory cost one time
                                </p>
                              )}
                            </td>

                            {/* Address */}
                            <td className="border-r px-3 py-4" style={{ borderColor: "#e7dfcb", color: "#7d6a5c" }}>
                              {o.address}
                            </td>

                            {/* Pickup */}
                            <td className="border-r px-3 py-4" style={{ borderColor: "#e7dfcb", color: "#7d6a5c" }}>
                              {o.pickup}
                            </td>

                            {/* Payment */}
                            <td className="border-r px-3 py-4" style={{ borderColor: "#e7dfcb", color: "#7d6a5c" }}>
                              {o.payment}
                            </td>

                            {/* Date */}
                            <td className="border-r px-3 py-4" style={{ borderColor: "#e7dfcb", color: "#7d6a5c" }}>
                              {o.date}
                            </td>

                            {/* Delivery */}
                            <td className="border-r px-3 py-4" style={{ borderColor: "#e7dfcb", color: "#7d6a5c" }}>
                              {o.delivery}
                            </td>

                            {/* Status */}
                            <td className="px-3 py-4">
                              <select
                                value={o.status}
                                onChange={async (e) => {
                                  const next = e.target.value as OrderStatus;
                                  if (await updateOrder(o.id, { status: next })) {
                                    flashOrder(next === "DELIVERED"
                                      ? `Order ${o.id} delivered. Bill MF-${o.id} is available in the warranty register. Diagnosis-only services have no warranty.`
                                      : `Order ${o.id} → ${next}`);
                                  }
                                }}
                                className="w-full rounded-none border px-2 py-2 text-[0.72rem]"
                                style={{ borderColor: BORDER, color: "#4b342e", background: "#fffdf6" }}
                              >
                                <option value="Order Received">Status!</option>
                                {ORDER_STATUSES.filter((st) => st !== "Order Received").map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                                {o.status === "Order Received" && (
                                  <option value="Order Received">Order Received</option>
                                )}
                              </select>

                              <p className="mt-2 text-[0.7rem]" style={{ color: "#7d6a5c" }}>
                                Current Status:{" "}
                                <span style={{ color: INK, fontWeight: 600 }}>{o.status}</span>
                              </p>

                              <button
                                onClick={() => flashOrder(`Device receiving form opened for ${o.id}.`)}
                                className="mt-2.5 w-full rounded-none px-2 py-1.5 text-[0.68rem] font-semibold text-white"
                                style={{ background: "#a33a12" }}
                              >
                                Device Receving form!
                              </button>
                              <button
                                onClick={() => flashOrder(`Invoice generated for ${o.id} · ₹${total.toFixed(2)}`)}
                                className="mt-2 w-full rounded-none px-2 py-1.5 text-[0.68rem] font-semibold text-white"
                                style={{ background: "#a33a12" }}
                              >
                                Invoice!
                              </button>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </tbody>
                  </table>

                  {visibleOrders.length === 0 && (
                    <p className="px-5 py-12 text-center text-[0.85rem]" style={{ color: "#a2937f" }}>
                      No orders match "{orderQuery}".
                    </p>
                  )}
                </div>
              </div>
            )}

            {tab === "customers" && (
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2
                      className="text-[1.9rem] leading-none"
                      style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}
                    >
                      Customers
                    </h2>
                    <p className="mt-2 text-[0.82rem]" style={{ color: "#7d6a5c" }}>
                      Everyone who has booked a repair with the workshop.
                    </p>
                  </div>
                  <span
                    className="rounded-none border px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em]"
                    style={{ borderColor: BORDER, color: "#7d6a5c", background: "#fffdf6" }}
                  >
                    {CUSTOMERS.length} customers
                  </span>
                </div>

                <div className="mt-5 overflow-x-auto rounded-none border" style={{ background: "#fffdf6", borderColor: BORDER }}>
                  <table className="w-full min-w-[680px] text-left text-[0.82rem]">
                    <thead>
                      <tr
                        className="border-b text-[0.56rem] font-bold uppercase tracking-[0.18em]"
                        style={{ borderColor: BORDER, color: "#a2937f" }}
                      >
                        <th className="px-5 py-4">Name</th>
                        <th className="px-5 py-4">Contact</th>
                        <th className="px-5 py-4">Jobs</th>
                        <th className="px-5 py-4">Lifetime spend</th>
                        <th className="px-5 py-4">Last visit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CUSTOMERS.map((c, i) => (
                        <motion.tr
                          key={c.name}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, ease: EASE, delay: i * 0.04 }}
                          className="border-b last:border-0"
                          style={{ borderColor: "#e7dfcb" }}
                        >
                          <td className="px-5 py-4">
                            <span className="flex items-center gap-3">
                              <span
                                className="flex h-8 w-8 items-center justify-center text-[0.7rem] font-bold text-white"
                                style={{ background: INK }}
                              >
                                {c.name.split(" ").map((w) => w[0]).join("")}
                              </span>
                              <span className="font-semibold" style={{ color: INK }}>
                                {c.name}
                              </span>
                            </span>
                          </td>
                          <td className="px-5 py-4" style={{ color: "#4b342e" }}>
                            <span className="block">{c.phone}</span>
                            <span className="block text-[0.7rem]" style={{ color: "#a2937f" }}>
                              {c.email}
                            </span>
                          </td>
                          <td className="px-5 py-4" style={{ color: "#4b342e" }}>{c.jobs}</td>
                          <td className="px-5 py-4 font-semibold" style={{ color: INK }}>
                            ₹{c.spend.toLocaleString("en-IN")}
                          </td>
                          <td className="px-5 py-4" style={{ color: "#7d6a5c" }}>{c.last}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ---------------- NEW BOOKING MODAL ---------------- */}
      <AnimatePresence>
        {showNew && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            style={{ background: "rgba(17,17,17,0.55)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="w-full max-w-md rounded-none border p-6"
              style={{ background: "#fffdf6", borderColor: BORDER }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[0.56rem] font-bold uppercase tracking-[0.2em]" style={{ color: ORANGE }}>
                    New booking
                  </p>
                  <h3 className="mt-1.5 text-[1.4rem]" style={{ fontFamily: "Fraunces, Georgia, serif", color: INK }}>
                    Add a repair job
                  </h3>
                </div>
                <button onClick={() => setShowNew(false)} aria-label="Close" className="text-[1.1rem]" style={{ color: "#a2937f" }}>
                  ✕
                </button>
              </div>

              <form onSubmit={addBooking} className="mt-5 space-y-3.5">
                <label className="block">
                  <span className="mb-1.5 block text-[0.6rem] font-bold uppercase tracking-[0.14em]" style={{ color: "#7d6a5c" }}>
                    Customer name
                  </span>
                  <input
                    required
                    value={form.customer}
                    onChange={(e) => setForm({ ...form, customer: e.target.value })}
                    placeholder="e.g. Nisha Rao"
                    className="w-full rounded-none border px-3 py-2.5 text-[0.84rem] outline-none"
                    style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[0.6rem] font-bold uppercase tracking-[0.14em]" style={{ color: "#7d6a5c" }}>
                    Phone
                  </span>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98···0000"
                    className="w-full rounded-none border px-3 py-2.5 text-[0.84rem] outline-none"
                    style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="mb-1.5 block text-[0.6rem] font-bold uppercase tracking-[0.14em]" style={{ color: "#7d6a5c" }}>
                      Repair
                    </span>
                    <select
                      value={form.repair}
                      onChange={(e) => {
                        const name = e.target.value;
                        const sv = SERVICES.find((x) => x.name === name);
                        setForm({ ...form, repair: name, quote: String(sv?.price ?? 999) });
                      }}
                      className="w-full rounded-none border px-3 py-2.5 text-[0.8rem]"
                      style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                    >
                      {REPAIR_TYPES.map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[0.6rem] font-bold uppercase tracking-[0.14em]" style={{ color: "#7d6a5c" }}>
                      Quote (₹)
                    </span>
                    <input
                      type="number"
                      value={form.quote}
                      onChange={(e) => setForm({ ...form, quote: e.target.value })}
                      className="w-full rounded-none border px-3 py-2.5 text-[0.84rem] outline-none"
                      style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-[0.6rem] font-bold uppercase tracking-[0.14em]" style={{ color: "#7d6a5c" }}>
                    Initial status
                  </span>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value as BookingStatus })}
                    className="w-full rounded-none border px-3 py-2.5 text-[0.8rem]"
                    style={{ borderColor: BORDER, color: INK, background: "#fffdf6" }}
                  >
                    <option>New</option>
                    <option>In progress</option>
                    <option>Ready</option>
                    <option>Complete</option>
                  </select>
                </label>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowNew(false)}
                    className="rounded-none border px-4 py-2.5 text-[0.64rem] font-bold uppercase tracking-[0.14em]"
                    style={{ borderColor: BORDER, color: "#7d6a5c", background: "#fffdf6" }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-none px-5 py-2.5 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-white"
                    style={{ background: ORANGE }}
                  >
                    Create booking
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
