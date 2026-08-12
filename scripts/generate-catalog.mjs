import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(root, "data"), { recursive: true });

const collections = [
  {
    handle: "chaises",
    title: "Chaise Lounges",
    description: "Tanning chairs and poolside recliners for doing absolutely nothing.",
  },
  {
    handle: "sofas",
    title: "Outdoor Sofas",
    description: "Deep-seat sectionals and loveseats that can live in the sun.",
  },
  {
    handle: "dining",
    title: "Dining Sets",
    description: "Tables and chairs for long lunches that turn into golden hour.",
  },
  {
    handle: "umbrellas",
    title: "Umbrellas & Shade",
    description: "Cantilever and market umbrellas in blush, cream, and stripe.",
  },
  {
    handle: "tables",
    title: "Side Tables",
    description: "Drink tables, nesting sets, and a place to park the spritz.",
  },
  {
    handle: "hammocks",
    title: "Hammocks & Swings",
    description: "Rope hammocks, hanging chairs, and porch swings.",
  },
  {
    handle: "cushions",
    title: "Cushions & Textiles",
    description: "Sunbrella pillows, throws, and replacement chaise pads.",
  },
  {
    handle: "bundles",
    title: "Patio Bundles",
    description: "Matched lounge sets so the deck looks finished on day one.",
  },
];

const series = [
  "Petal",
  "Citrus",
  "Cabana",
  "Breeze",
  "Rosé",
  "Pergola",
  "Flamingo",
  "Linen",
  "Coral",
  "Dune",
  "Spritz",
  "Marisol",
  "Aperol",
  "Paloma",
  "Hibiscus",
  "Solara",
];

const finishes = [
  "Blush powder coat",
  "Cream teak",
  "Whitewashed rattan",
  "Soft stripe canvas",
  "Matte coral",
  "Sand aluminum",
];

function slug(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function money(base, index) {
  const price = Math.round((base + (index % 7) * (base * 0.08)) / 10) * 10;
  return { price, compareAtPrice: Math.round(price * 1.12) };
}

const products = [];
let n = 1;

function add(partial) {
  const id = `bw-${String(n).padStart(3, "0")}`;
  const sku = `BW-${String(n).padStart(4, "0")}`;
  const handle = slug(`${partial.title}-${n}`);
  products.push({
    id,
    handle,
    currency: "USD",
    sku,
    inStock: n % 17 !== 0,
    featured: n <= 8 || n % 13 === 0,
    image: `/products/${handle}.webp`,
    ...partial,
  });
  n += 1;
}

const chaiseTypes = ["Tanning Chaise", "Pool Lounger", "Adjustable Recliner", "Double Chaise"];
for (let i = 0; i < 16; i++) {
  const name = series[i % series.length];
  const kind = chaiseTypes[i % chaiseTypes.length];
  const { price, compareAtPrice } = money(kind.includes("Double") ? 890 : 420, i);
  add({
    title: `Blushwick ${name} ${kind}`,
    description: `The ${name} ${kind.toLowerCase()} is built for slow afternoons—powder-coated frame, quick-dry foam, and a tilt that actually stays put.`,
    collection: "chaises",
    price,
    compareAtPrice,
    material: "Aluminum + quick-dry foam",
    size: kind.includes("Double") ? "80\" × 55\"" : "78\" × 28\"",
    finish: finishes[i % finishes.length],
    highlight: "5-position recline",
    weightLbs: kind.includes("Double") ? 48 : 28,
    tags: ["chaises", slug(kind), slug(name)],
  });
}

const sofaTypes = ["Sectional", "Loveseat", "Conversation Set", "Daybed Sofa"];
for (let i = 0; i < 16; i++) {
  const name = series[(i + 2) % series.length];
  const kind = sofaTypes[i % sofaTypes.length];
  const { price, compareAtPrice } = money(kind === "Sectional" ? 1890 : 980, i);
  add({
    title: `Blushwick ${name} ${kind}`,
    description: `A ${kind.toLowerCase()} with deep seats and solution-dyed cushions. The ${name} frame is made to live outside without looking like it.`,
    collection: "sofas",
    price,
    compareAtPrice,
    material: "Teak + Sunbrella",
    size: kind === "Sectional" ? "108\" L-shape" : "62\" loveseat",
    finish: finishes[(i + 1) % finishes.length],
    highlight: "All-weather cushions",
    weightLbs: kind === "Sectional" ? 140 : 72,
    tags: ["sofas", slug(kind), slug(name)],
  });
}

const diningTypes = ["Dining Table", "Dining Chair Pair", "Bistro Set", "Bar Cart Table"];
for (let i = 0; i < 14; i++) {
  const name = series[(i + 4) % series.length];
  const kind = diningTypes[i % diningTypes.length];
  const { price, compareAtPrice } = money(kind.includes("Table") && !kind.includes("Bar") ? 720 : 280, i);
  add({
    title: `Blushwick ${name} ${kind}`,
    description: `${kind} in the ${name} collection—light enough to rearrange, sturdy enough for a crowded Saturday lunch.`,
    collection: "dining",
    price,
    compareAtPrice,
    material: kind.includes("Chair") ? "Rattan + aluminum" : "Teak slat",
    size: kind.includes("Bistro") ? "28\" round" : "72\" × 36\"",
    finish: finishes[i % finishes.length],
    highlight: kind.includes("Chair") ? "Stackable" : "Seats 6",
    weightLbs: 22 + (i % 30),
    tags: ["dining", slug(kind), slug(name)],
  });
}

const shadeTypes = ["Market Umbrella", "Cantilever Umbrella", "Shade Sail", "Cabana Canopy"];
for (let i = 0; i < 12; i++) {
  const name = series[(i + 1) % series.length];
  const kind = shadeTypes[i % shadeTypes.length];
  const { price, compareAtPrice } = money(kind.includes("Cantilever") ? 640 : 220, i);
  add({
    title: `Blushwick ${name} ${kind}`,
    description: `${kind} with UV-rated canopy in the ${name} palette. Tilts, vents, and actually covers the chaise.`,
    collection: "umbrellas",
    price,
    compareAtPrice,
    material: "Solution-dyed acrylic",
    size: kind.includes("Sail") ? "12' triangle" : "9' octagon",
    finish: finishes[(i + 2) % finishes.length],
    highlight: "UPF 50+ canopy",
    weightLbs: 14 + (i % 18),
    tags: ["umbrellas", slug(kind), slug(name)],
  });
}

const tableTypes = ["Drink Table", "Nesting Tables", "Ottoman Table", "Planter Stand"];
for (let i = 0; i < 12; i++) {
  const name = series[(i + 5) % series.length];
  const kind = tableTypes[i % tableTypes.length];
  const { price, compareAtPrice } = money(160, i);
  add({
    title: `Blushwick ${name} ${kind}`,
    description: `A ${kind.toLowerCase()} for the ${name} lounge—low, light, and the right height for a glass.`,
    collection: "tables",
    price,
    compareAtPrice,
    material: "Powder-coated steel",
    size: "18\" Ø",
    finish: finishes[i % finishes.length],
    highlight: "Indoor-outdoor",
    weightLbs: 8 + (i % 10),
    tags: ["tables", slug(kind), slug(name)],
  });
}

const hammockTypes = ["Rope Hammock", "Hanging Chair", "Porch Swing", "Stand Hammock"];
for (let i = 0; i < 12; i++) {
  const name = series[(i + 3) % series.length];
  const kind = hammockTypes[i % hammockTypes.length];
  const { price, compareAtPrice } = money(kind.includes("Stand") ? 390 : 180, i);
  add({
    title: `Blushwick ${name} ${kind}`,
    description: `The ${name} ${kind.toLowerCase()} is for the hour after lunch. Soft rope, easy hang, no assembly drama.`,
    collection: "hammocks",
    price,
    compareAtPrice,
    material: "Cotton rope + steel",
    size: kind.includes("Chair") ? "32\" seat" : "13' hammock",
    finish: finishes[(i + 3) % finishes.length],
    highlight: "450 lb rating",
    weightLbs: kind.includes("Stand") ? 36 : 9,
    tags: ["hammocks", slug(kind), slug(name)],
  });
}

const textileTypes = ["Lumbar Pillow", "Floor Cushion", "Chaise Pad", "Throw Blanket"];
for (let i = 0; i < 14; i++) {
  const name = series[(i + 6) % series.length];
  const kind = textileTypes[i % textileTypes.length];
  const { price, compareAtPrice } = money(kind.includes("Pad") ? 140 : 58, i);
  add({
    title: `Blushwick ${name} ${kind}`,
    description: `${kind} in ${name} blush and cream. Solution-dyed so the sun does not eat the color by August.`,
    collection: "cushions",
    price,
    compareAtPrice,
    material: "Sunbrella",
    size: kind.includes("Pad") ? "78\" × 24\"" : "20\" × 12\"",
    finish: finishes[i % finishes.length],
    highlight: "Machine-wash cover",
    weightLbs: kind.includes("Pad") ? 7 : 2,
    tags: ["cushions", slug(kind), slug(name)],
  });
}

for (let i = 0; i < 12; i++) {
  const name = series[(i + 7) % series.length];
  const { price, compareAtPrice } = money(1680, i);
  add({
    title: `Blushwick ${name} Patio Bundle`,
    description: `Chaise, drink table, umbrella, and two pillows in the ${name} finish. One shipment, a finished corner of the yard.`,
    collection: "bundles",
    price,
    compareAtPrice,
    material: "Mixed outdoor set",
    size: "4-piece lounge",
    finish: finishes[i % finishes.length],
    highlight: "4-piece patio kit",
    weightLbs: 95,
    tags: ["bundles", slug(name), "kit"],
  });
}

writeFileSync(
  join(root, "data", "catalog.json"),
  JSON.stringify(
    {
      brand: "Blushwick",
      generatedAt: new Date().toISOString(),
      collections,
      products,
    },
    null,
    2,
  ),
);
console.log(`Wrote ${products.length} Blushwick products across ${collections.length} collections.`);
