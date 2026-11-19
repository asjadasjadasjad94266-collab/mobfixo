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
};

/* ------------------------------------------------------------------ */
/* Brand palette — the three finishes                                  */
/* ------------------------------------------------------------------ */
export const PALETTE = [
  {
    name: "Umber Titanium",
    desc: "The anodized frame — deep, warm and quietly fingerprint shy.",
    hex: "#4B342E",
    rgb: "rgb(75, 52, 46)",
    dark: true,
  },
  {
    name: "Ceramic Cream",
    desc: "Micro-etched ceramic back. Soft as paper, hard as sapphire.",
    hex: "#F8FAE7",
    rgb: "rgb(248, 250, 231)",
    dark: false,
  },
  {
    name: "Signal Orange",
    desc: "The copper coil, the power key, the one tap of colour.",
    hex: "#C05600",
    rgb: "rgb(192, 86, 0)",
    dark: true,
  },
];

/** words highlighted in burnt orange inside the manifesto */
export const EMBER_WORDS = ["one", "billet,", "forty-eight", "hours."];

/* ------------------------------------------------------------------ */
/* The lineup                                                          */
/* ------------------------------------------------------------------ */
export const PRODUCTS = [
  {
    name: "Volta One",
    notes: "6.3″ LTPO · grade-5 titanium · 5,200 mAh",
    price: "$899",
    img: IMG.lineupOne,
    tag: "Flagship",
  },
  {
    name: "Volta One Pro",
    notes: "6.8″ · 1″ sensor · 5× periscope",
    price: "$1,199",
    img: IMG.cameraLens,
    tag: "Pro",
  },
  {
    name: "Volta Air",
    notes: "5.9″ · 168 g · graphite finish",
    price: "$649",
    img: IMG.graphiteUnit,
    tag: "Featherweight",
  },
  {
    name: "Volta Coil",
    notes: "magnetic 25 W pad · solid copper winding",
    price: "$79",
    img: IMG.inHand,
    tag: "Accessory",
  },
  {
    name: "The Studio Kit",
    notes: "case + coil pad + braided cable · matched",
    price: "$129",
    img: IMG.packaging,
    tag: "Bundle",
  },
];

/* ------------------------------------------------------------------ */
/* Why Volta                                                           */
/* ------------------------------------------------------------------ */
export const FEATURES = [
  {
    title: "Aerospace Titanium",
    body: "Grade-5 alloy machined for nine hours from a single billet. Lighter than steel, far harder than aluminium.",
    icon: "shield",
  },
  {
    title: "Hand Assembled",
    body: "Every board is placed, torqued and sealed by a technician who signs the inside of your unit.",
    icon: "hand",
  },
  {
    title: "48-Hour Burn-In",
    body: "Two full days of thermal, drop and signal torture before a phone is allowed into a box.",
    icon: "clock",
  },
];

/* ------------------------------------------------------------------ */
/* Sand to signal                                                      */
/* ------------------------------------------------------------------ */
export const STEPS = [
  {
    n: "01",
    title: "Design",
    body: "Every curve begins as a full-scale aluminium model, argued over for months before a single CAD file exists.",
    img: IMG.bench,
  },
  {
    n: "02",
    title: "Silicon",
    body: "Our 5 nm platform is tuned in-house — the modem, the image pipeline, the thermal envelope, all of it.",
    img: IMG.chip,
  },
  {
    n: "03",
    title: "Assembly",
    body: "One line, nine technicians, forty minutes. Each fastener is torqued to the decimal, each seal pressure-tested.",
    img: IMG.board,
  },
  {
    n: "04",
    title: "Calibration",
    body: "Forty-eight hours of burn-in, then colour and radio calibration by hand, then a human signature inside the shell.",
    img: IMG.scope,
  },
];

/* ------------------------------------------------------------------ */
/* Workshop plates (full-size gallery)                                 */
/* ------------------------------------------------------------------ */
export const PLATES = [
  {
    n: "01",
    title: "The Bench",
    caption:
      "Where every unit begins — a bare frame, a tray of fasteners, and nine patient hours.",
    src: IMG.bench,
    surface: "bg-espresso",
    text: "text-cream",
    chip: "bg-ember",
    chipText: "text-cream",
  },
  {
    n: "02",
    title: "Silicon, Up Close",
    caption:
      "Our 5 nm platform under magnification. The trace work is ours, not licensed.",
    src: IMG.chip,
    surface: "bg-cocoa",
    text: "text-cream",
    chip: "bg-cream",
    chipText: "text-cocoa",
  },
  {
    n: "03",
    title: "Board Assembly",
    caption:
      "Hand-placed components on a line that runs forty minutes per unit, start to seal.",
    src: IMG.board,
    surface: "bg-cream-dim",
    text: "text-cocoa",
    chip: "bg-ember",
    chipText: "text-cream",
  },
  {
    n: "04",
    title: "Calibration",
    caption: "Colour and radio tuned by eye and by instrument, one unit at a time.",
    src: IMG.scope,
    surface: "bg-ember",
    text: "text-cream",
    chip: "bg-cream",
    chipText: "text-cocoa",
  },
  {
    n: "05",
    title: "The Finished Thing",
    caption:
      "Signed inside the shell, boxed within the hour, on a courier the same evening.",
    src: IMG.boxedUnit,
    surface: "bg-cocoa-ink",
    text: "text-cream",
    chip: "bg-ember",
    chipText: "text-cream",
  },
];

/* ------------------------------------------------------------------ */
/* The Volta standard (stack cards)                                    */
/* ------------------------------------------------------------------ */
export const CARDS = [
  {
    n: "01",
    title: "One billet, nine hours",
    body: "The frame starts as a single block of grade-5 titanium and is machined for nine hours before it ever meets a screen.",
    tone: "bg-cocoa text-cream",
  },
  {
    n: "02",
    title: "Assembled by hand",
    body: "Nine technicians, forty minutes, one line. Every fastener torqued to the decimal, every seal pressure-tested.",
    tone: "bg-ember text-cream",
  },
  {
    n: "03",
    title: "48 hours of torture",
    body: "Thermal cycling, drop rigs and signal chambers. Survive burn-in and your unit earns a signature inside the shell.",
    tone: "bg-cream-dim text-cocoa",
  },
  {
    n: "04",
    title: "Seven years, in writing",
    body: "Seven years of OS updates, a published repair guide, and a battery you can swap in four minutes with one driver.",
    tone: "bg-cocoa-ink text-cream",
  },
];

/* ------------------------------------------------------------------ */
/* Voices                                                              */
/* ------------------------------------------------------------------ */
export const VOICES = [
  {
    quote:
      "The first phone in years that feels engineered rather than assembled. The titanium rails are cold in the best way.",
    name: "Amara Silva",
    role: "Hardware reviewer, Lisbon",
    stars: 5,
  },
  {
    quote:
      "I ordered the Volta One as a backup and it replaced my daily driver in a week. The battery simply does not flinch.",
    name: "Noah Bennett",
    role: "Owner since gen one",
    stars: 5,
  },
  {
    quote:
      "Zero bloatware, seven years of updates, and a repair guide that actually works. Volta is a masterclass in restraint.",
    name: "Yuki Tanaka",
    role: "Technology editor",
    stars: 5,
  },
];

export const NAV_LINKS = [
  { label: "Services", href: "#repair" },
  { label: "Lineup", href: "#collection" },
  { label: "Engineering", href: "#craft" },
  { label: "Film", href: "#film" },
  { label: "Atelier", href: "#gallery" },
  { label: "Materials", href: "#palette" },
  { label: "Reviews", href: "#voices" },
];
