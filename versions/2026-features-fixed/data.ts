import exploded from "@/assets/exploded.jpg";
import phoneStand from "@/assets/phone-stand.jpg";

export const RENDER = { exploded, phoneStand };

const px = (id: number, w = 900, h = 1300) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const IMG = {
  lineupOne: px(33632614),
  cameraLens: px(33632627),
  boxedUnit: px(13570145),
  graphiteUnit: px(8490071),
  inHand: px(19582386),
  packaging: px(13570158),
  bench: px(6754839, 1400, 1000),
  chip: px(3665442, 1400, 1000),
  board: px(36169772, 1400, 1000),
  scope: px(6755145, 1400, 1000),
  lab: px(36169771, 1400, 1000),
  parts: px(34924856, 1400, 1000),
};

/* ------------------------------ brand ------------------------------ */
export const BRAND = {
  name: "MobFixo",
  tagline: "We will fix it, till we make it",
  phone: "+91 98110 24871",
  email: "care@mobfixo.in",
  address: "Ramphal Chowk, Sector 7, Dwarka, New Delhi 110075",
  hours: "Mon – Sun · 10:00 – 21:00",
};

export const PALETTE = [
  {
    name: "OEM Genuine",
    desc: "Manufacturer-sourced panel or cell, fitted with the original adhesive seal.",
    code: "MFX-OEM",
    spec: "90-day warranty",
    sub: "Factory matched",
    dark: true,
  },
  {
    name: "Premium Grade",
    desc: "Aftermarket but incell-tested. Same brightness, same touch latency, lower cost.",
    code: "MFX-PRM",
    spec: "90-day warranty",
    sub: "Best value",
    dark: false,
  },
  {
    name: "Chip-Level",
    desc: "Board tracing, micro-soldering and IC reballing under the microscope.",
    code: "MFX-CHIP",
    spec: "180-day warranty",
    sub: "Most advanced",
    dark: true,
  },
];

/* --------------------------- service tabs --------------------------- */
export const SERVICES = [
  {
    name: "Screen Replacement",
    body: "Cracked glass, dead pixels or dead touch. New panel fitted, sealed and pressure-tested before handover.",
    price: "From ₹1,499",
    time: "45 min",
    icon: "screen",
  },
  {
    name: "Battery Replacement",
    body: "Draining fast or shutting down at 30%? A fresh cell brings back a full day of real use.",
    price: "From ₹899",
    time: "30 min",
    icon: "battery",
  },
  {
    name: "Water Damage",
    body: "Ultrasonic bath, board cleaning and corrosion treatment to rescue a phone after a spill or a dunk.",
    price: "From ₹999",
    time: "4–24 hrs",
    icon: "drop",
  },
  {
    name: "Chip-Level Repair",
    body: "Mainboard tracing, micro-soldering, IC reballing and dead-unit revival under the microscope.",
    price: "From ₹1,999",
    time: "24 hrs",
    icon: "chip",
  },
  {
    name: "Software & Data",
    body: "Boot loops, stuck updates, forgotten locks and full data recovery — handled without wiping anything.",
    price: "From ₹499",
    time: "1 hr",
    icon: "code",
  },
  {
    name: "Tablet & Watch",
    body: "iPads, Galaxy Tabs, Android tablets and smartwatches. Screens, cells and glass — all brands.",
    price: "From ₹1,299",
    time: "1–2 hrs",
    icon: "tablet",
  },
];

export const BRANDS = [
  "Apple",
  "Samsung",
  "OnePlus",
  "Xiaomi",
  "Oppo",
  "Vivo",
  "Realme",
  "Google",
  "Nothing",
  "Motorola",
];

/* ------------------------- why choose us --------------------------- */
export const FEATURES = [
  {
    title: "90-Day Warranty",
    body: "Every repair and every replaced part is covered in writing for three months. No fine print.",
    icon: "shield",
  },
  {
    title: "Genuine Parts",
    body: "Manufacturer-compatible panels and cells only. We tell you the grade before you pay, never after.",
    icon: "part",
  },
  {
    title: "Data Stays Private",
    body: "Our technicians never open your gallery, files or accounts. Optional wipe available on request.",
    icon: "lock",
  },
  {
    title: "Same-Day Service",
    body: "Screens, batteries and ports finished in 30 to 60 minutes. Chip-level work back within 24 hours.",
    icon: "clock",
  },
  {
    title: "Skilled Technicians",
    body: "Certified engineers who have repaired over 32,000 devices across Apple, Samsung, Xiaomi and OnePlus.",
    icon: "hand",
  },
  {
    title: "Free Diagnosis",
    body: "We find the fault and quote a fixed price first. If we cannot fix it, you pay nothing at all.",
    icon: "search",
  },
];

/* --------------------------- the standard -------------------------- */
export const CARDS = [
  {
    n: "01",
    title: "Book in 30 seconds",
    body: "Pick your model, pick your fault. A fixed price lands on your screen before you leave the house.",
    tone: "bg-espresso text-cream",
  },
  {
    n: "02",
    title: "We repair it same day",
    body: "Certified technicians, genuine-grade parts, an ESD-safe bench. Most fixes are done in under an hour.",
    tone: "bg-ember text-cream",
  },
  {
    n: "03",
    title: "Test it before you pay",
    body: "Touch, camera, mic, speaker, signal and face unlock — all tested in front of you on the counter.",
    tone: "bg-cream-dim text-cocoa",
  },
  {
    n: "04",
    title: "Walk out with a warranty",
    body: "Ninety days in writing on every part we fit. Chip-level board work carries a full six months.",
    tone: "bg-cocoa-ink text-cream",
  },
];

/* --------------------------- repair stages ------------------------- */
export const STEPS = [
  {
    n: "01",
    title: "Diagnose",
    body: "Free bench diagnosis. We open the device, trace the fault and tell you the exact cost before touching a screwdriver.",
    img: IMG.bench,
  },
  {
    n: "02",
    title: "Approve",
    body: "You choose the part grade — OEM, premium or chip-level. Fixed price, no surprises added later.",
    img: IMG.parts,
  },
  {
    n: "03",
    title: "Repair",
    body: "ESD-safe bench, microscope work where needed, original adhesive seals. Most phones are done within the hour.",
    img: IMG.board,
  },
  {
    n: "04",
    title: "Test & Warranty",
    body: "Twenty-two point checks on touch, camera, audio, signal and sensors — then a 90-day warranty in your hand.",
    img: IMG.scope,
  },
];

/* ----------------------------- gallery ----------------------------- */
export const PLATES = [
  {
    n: "01",
    title: "The Bench",
    caption:
      "Where every repair starts — a disassembled frame, a labelled tray of screws, and a technician who signs the job.",
    src: IMG.bench,
    surface: "bg-espresso",
    text: "text-cream",
    chip: "bg-ember",
    chipText: "text-cream",
  },
  {
    n: "02",
    title: "Under the Microscope",
    caption:
      "Chip-level work on a logic board. Traces are re-flowed, ICs re-balled, corrosion lifted off with an ultrasonic bath.",
    src: IMG.chip,
    surface: "bg-cocoa",
    text: "text-cream",
    chip: "bg-cream",
    chipText: "text-cocoa",
  },
  {
    n: "03",
    title: "Board & Component",
    caption:
      "Every connector re-seated, every ribbon checked. This is the stage where a dead phone usually comes back.",
    src: IMG.board,
    surface: "bg-cream-dim",
    text: "text-cocoa",
    chip: "bg-ember",
    chipText: "text-cream",
  },
  {
    n: "04",
    title: "Parts Wall",
    caption:
      "OEM and premium-grade panels and cells in stock for Apple, Samsung, OnePlus, Xiaomi, Vivo and Oppo.",
    src: IMG.parts,
    surface: "bg-ember",
    text: "text-cream",
    chip: "bg-cream",
    chipText: "text-cocoa",
  },
  {
    n: "05",
    title: "Ready for Pickup",
    caption:
      "Sealed, cleaned, stress-tested for a full charge cycle and handed back with a warranty card the same evening.",
    src: IMG.boxedUnit,
    surface: "bg-cocoa-ink",
    text: "text-cream",
    chip: "bg-ember",
    chipText: "text-cream",
  },
];

/* --------------------------- skill meters -------------------------- */
export const SKILLS = [
  { label: "Diagnostics", value: 96 },
  { label: "Screen & Body", value: 99 },
  { label: "Chip-Level Board", value: 88 },
];

/* --------------------------- testimonials -------------------------- */
export const VOICES = [
  {
    quote:
      "I've had my phone repaired at MobFixo twice now, and both times I was blown away by their quick service and honest prices. Fixed within an hour, as good as new.",
    name: "Priya R.",
    role: "Dwarka Sector 7",
    stars: 5,
  },
  {
    quote:
      "I'm glad I took the chance. Their team is professional, trustworthy and efficient. They fixed my cracked screen in no time and even gave me a warranty on the repair.",
    name: "Neha T.",
    role: "Palam Extension",
    stars: 5,
  },
  {
    quote:
      "Hands down the best repair centre I've ever used. The staff is knowledgeable and friendly, and they took the time to explain everything. My battery has been perfect since.",
    name: "Aman S.",
    role: "Uttam Nagar",
    stars: 5,
  },
  {
    quote:
      "My phone stopped charging and I thought it was done. They fixed it, cleaned the whole board and checked for other faults. Great service — I'll definitely be back.",
    name: "Rajesh P.",
    role: "Dwarka Sector 12",
    stars: 5,
  },
];

export const EMBER_WORDS = ["till", "we", "make", "it."];

export const NAV_LINKS = [
  { label: "Why us", href: "#why" },
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how" },
  { label: "Workshop", href: "#gallery" },
  { label: "Pricing", href: "#palette" },
  { label: "Reviews", href: "#voices" },
];
