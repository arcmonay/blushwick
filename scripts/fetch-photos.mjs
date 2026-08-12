import { createWriteStream, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pipeline } from "node:stream/promises";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "assets", "photo-library");
mkdirSync(outDir, { recursive: true });

const photos = {
  chaises: [
    "1499793983382-5b1ea0ee6d34",
    "1507525428034-b723cf961d3e",
    "1571896349842-93a64169d988",
    "1540555700478-4d2ff10e9d15",
    "1582268611958-27c91d48b5e0",
    "1600585154340-0efd71627c4f",
    "1470246978756-959e3e7073aa",
    "1564013799919-ab600027ffc6",
  ],
  sofas: [
    "1600585154340-0efd71627c4f",
    "1582268611958-27c91d48b5e0",
    "1600210492486-724fe5c67fb0",
    "1564013799919-ab600027ffc6",
    "1571896349842-93a64169d988",
    "1416879595882-3373a0480b5b",
  ],
  dining: [
    "1564013799919-ab600027ffc6",
    "1416879595882-3373a0480b5b",
    "1471193945509-9ad0617afab1",
    "1464226141880-b34d4dff0fc2",
    "1600585154340-0efd71627c4f",
    "1470246978756-959e3e7073aa",
  ],
  umbrellas: [
    "1507525428034-b723cf961d3e",
    "1499793983382-5b1ea0ee6d34",
    "1571896349842-93a64169d988",
    "1540555700478-4d2ff10e9d15",
    "1472214103451-9374bd1ed2ba",
    "1441974231531-c6227db76b6e",
  ],
  tables: [
    "1600585154340-0efd71627c4f",
    "1416879595882-3373a0480b5b",
    "1485955900006-10f4d324d411",
    "1471193945509-9ad0617afab1",
    "1464226141880-b34d4dff0fc2",
    "1564013799919-ab600027ffc6",
  ],
  hammocks: [
    "1507525428034-b723cf961d3e",
    "1470246978756-959e3e7073aa",
    "1441974231531-c6227db76b6e",
    "1472214103451-9374bd1ed2ba",
    "1542601906990-b4d3fb778b09",
    "1416879595882-3373a0480b5b",
  ],
  cushions: [
    "1582268611958-27c91d48b5e0",
    "1600585154340-0efd71627c4f",
    "1571896349842-93a64169d988",
    "1416879595882-3373a0480b5b",
    "1485955900006-10f4d324d411",
    "1471193945509-9ad0617afab1",
  ],
  bundles: [
    "1600585154340-0efd71627c4f",
    "1582268611958-27c91d48b5e0",
    "1564013799919-ab600027ffc6",
    "1571896349842-93a64169d988",
    "1507525428034-b723cf961d3e",
    "1499793983382-5b1ea0ee6d34",
    "1470246978756-959e3e7073aa",
    "1416879595882-3373a0480b5b",
  ],
};

async function download(id, dest) {
  const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;
  const res = await fetch(url, {
    headers: { "User-Agent": "BlushwickCatalog/1.0" },
    redirect: "follow",
  });
  if (!res.ok || !res.body) throw new Error(`${res.status} ${id}`);
  await pipeline(res.body, createWriteStream(dest));
}

async function main() {
  let ok = 0;
  let fail = 0;
  for (const [collection, ids] of Object.entries(photos)) {
    for (let i = 0; i < ids.length; i++) {
      const dest = join(outDir, `${collection}-${i + 1}.jpg`);
      try {
        await download(ids[i], dest);
        ok += 1;
        console.log("ok", dest);
      } catch (err) {
        fail += 1;
        console.warn("skip", ids[i], err.message);
      }
    }
  }
  console.log(`Downloaded ${ok} photos (${fail} skipped).`);
  if (ok < 16) process.exitCode = 1;
}

main();
