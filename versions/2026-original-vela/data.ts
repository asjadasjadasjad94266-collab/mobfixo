/* ------------------------------------------------------------------ */
/* Imagery (CDN photography)                                           */
/* ------------------------------------------------------------------ */
const px = (id: number, w = 900, h = 1300) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const IMG = {
  truffleDrizzle: px(11178470),
  pralines: px(11178478),
  tin: px(20200298),
  floral: px(29098396),
  grid: px(37976917),
  gift: px(39150142),
  beans: px(32597040, 1200, 900),
  bowl: px(11127831, 1200, 900),
  hands: px(28146801, 1200, 900),
  ganache: px(5060464, 1200, 900),
  pour: px(22703386, 1200, 900),
};

/* ------------------------------------------------------------------ */
/* Brand palette (from the reference)                                  */
/* ------------------------------------------------------------------ */
export const PALETTE = [
  { name: "Chocolate Brown", hex: "#4B342E", rgb: "rgb(75, 52, 46)", dark: true },
  { name: "Cream", hex: "#F8FAE7", rgb: "rgb(248, 250, 231)", dark: false },
  { name: "Burnt Orange", hex: "#C05600", rgb: "rgb(192, 86, 0)", dark: true },
];

/** words highlighted in burnt orange inside the manifesto */
export const EMBER_WORDS = ["five", "days.", "one", "co-operative,"];

/* ------------------------------------------------------------------ */
/* Signature collection                                                */
/* ------------------------------------------------------------------ */
export const PRODUCTS = [
  {
    name: "Signature Twelve",
    notes: "72% dark · sea salt · madagascar vanilla",
    price: "$48",
    img: IMG.grid,
    tag: "Best seller",
  },
  {
    name: "Midnight Velvet",
    notes: "85% single origin · black cherry · cacao nib",
    price: "$42",
    img: IMG.truffleDrizzle,
    tag: "Intense",
  },
  {
    name: "Cocoa Dusted Noir",
    notes: "hand-rolled · ebéjé cocoa powder · burnt caramel",
    price: "$38",
    img: IMG.pralines,
    tag: "Hand rolled",
  },
  {
    name: "Orchard Tin",
    notes: "roasted hazelnut · fig · brown butter ganache",
    price: "$56",
    img: IMG.tin,
    tag: "Limited",
  },
  {
    name: "The Gift Edit",
    notes: "ribboned box · 24 pieces · handwritten card",
    price: "$88",
    img: IMG.gift,
    tag: "Gifting",
  },
];

/* ------------------------------------------------------------------ */
/* Why Vela                                                            */
/* ------------------------------------------------------------------ */
export const FEATURES = [
  {
    title: "Premium Ingredients",
    body: "Single-estate cacao, cultured butter, real vanilla bean. Nothing you can't pronounce.",
    icon: "leaf",
  },
  {
    title: "Artisan Handmade",
    body: "Every truffle is piped, ganached and dusted by two hands — never a machine line.",
    icon: "hand",
  },
  {
    title: "5 Days Of Shadow",
    body: "Slow conching for five days until the texture turns to velvet on the tongue.",
    icon: "clock",
  },
];

/* ------------------------------------------------------------------ */
/* Bean to bliss                                                       */
/* ------------------------------------------------------------------ */
export const STEPS = [
  {
    n: "01",
    title: "Harvest",
    body: "Cacao pods are hand-picked at peak ripeness from a single co-operative in Esmeraldas.",
    img: IMG.beans,
  },
  {
    n: "02",
    title: "Roast & Conch",
    body: "Low, slow roasts — then five days of conching until bitterness softens into depth.",
    img: IMG.hands,
  },
  {
    n: "03",
    title: "Temper",
    body: "Tempered to 31.5°C for that snap, that shine, that clean melt on the palate.",
    img: IMG.ganache,
  },
  {
    n: "04",
    title: "Hand-Finish",
    body: "Ganached, rolled and dusted by hand, then boxed within twelve hours of setting.",
    img: IMG.pralines,
  },
];

/* ------------------------------------------------------------------ */
/* Voices                                                              */
/* ------------------------------------------------------------------ */
export const VOICES = [
  {
    quote:
      "The first chocolate I've had that actually tastes like the fruit it came from. Nothing else compares now.",
    name: "Amara Silva",
    role: "Pastry chef, Lisbon",
  },
  {
    quote:
      "I ordered a box for my mother and had to order a second before the courier left. Ridiculous restraint.",
    name: "Noah Bennett",
    role: "Subscriber, 2 years",
  },
  {
    quote:
      "Velvet texture, a snap you can hear, and packaging you keep on the shelf. Vela is a masterclass.",
    name: "Yuki Tanaka",
    role: "Food editor",
  },
];

export const NAV_LINKS = [
  { label: "Collection", href: "#collection" },
  { label: "Our Craft", href: "#craft" },
  { label: "Palette", href: "#palette" },
  { label: "Voices", href: "#voices" },
];
