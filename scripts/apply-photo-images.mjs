import {
  copyFileSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const libraryDir = join(root, "assets", "photo-library");
const outDir = join(root, "public", "products");
const catalogPath = join(root, "data", "catalog.json");

mkdirSync(outDir, { recursive: true });

const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
const library = readdirSync(libraryDir).filter(
  (f) => /\.(png|jpe?g|webp)$/i.test(f) && !f.startsWith("preview") && !f.includes("wiki"),
);

if (!library.length) {
  throw new Error(`No photos found in ${libraryDir}`);
}

function pickFile(product, index) {
  const pool = library.filter((f) => f.startsWith(`${product.collection}-`));
  const list = pool.length ? pool : library;
  return list[index % list.length];
}

async function renderProduct(product, index) {
  const file = pickFile(product, index);
  const input = join(libraryDir, file);
  const outName = `${product.handle}.webp`;
  const tmpPath = join(outDir, `${product.handle}.tmp.webp`);

  await sharp(input)
    .resize(1200, 1500, { fit: "cover", position: "centre" })
    .sharpen({ sigma: 0.45 })
    .webp({ quality: 86 })
    .toFile(tmpPath);

  try {
    renameSync(tmpPath, join(outDir, outName));
  } catch {
    copyFileSync(tmpPath, join(outDir, outName));
    try {
      unlinkSync(tmpPath);
    } catch {
      /* ignore */
    }
  }

  product.image = `/products/${outName}`;
  product.imageSource = file;
}

async function main() {
  const counters = {};
  for (const product of catalog.products) {
    const key = product.collection;
    counters[key] = counters[key] || 0;
    await renderProduct(product, counters[key]);
    counters[key] += 1;
  }
  catalog.generatedAt = new Date().toISOString();
  writeFileSync(catalogPath, JSON.stringify(catalog, null, 2));
  writeFileSync(
    join(libraryDir, "INDEX.json"),
    JSON.stringify({ count: library.length, files: library.sort() }, null, 2),
  );
  console.log(`Applied photos to ${catalog.products.length} products.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
