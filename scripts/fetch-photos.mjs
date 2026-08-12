import { createWriteStream, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pipeline } from "node:stream/promises";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "assets", "photo-library");
mkdirSync(outDir, { recursive: true });

const UA = "BlushwickCatalog/1.0 (https://blushwick.vercel.app; patio furniture storefront)";

const unsplash = {
  chaises: [
    "1527998257557-0c18b22fa4cc",
    "1503003378590-66f89f543bc6",
    "1530125086495-effd3661612e",
    "1776500588122-46b26cf04240",
    "1756199648832-c93bee9cb736",
    "1773994788136-64d0896159e6",
    "1705564993108-bac0742eb3f4",
    "1757439402173-2ed1421f7466",
    "1701208546642-bde03bc104ea",
    "1576013551627-0cc20b96c2a7",
  ],
  sofas: [
    "1613685302957-3a6fc45346ef",
    "1666217394671-327373f1bd4d",
    "1693643449872-67f203f99560",
    "1715090576114-c07384af2069",
    "1617850687395-620757feb1f3",
    "1766603636772-52b1273c655d",
    "1766603636787-d48785d00367",
    "1701731474441-2fd86c452997",
    "1762117360940-9ba8e1ff7287",
  ],
  dining: [
    "1601654253194-260e0b6984f9",
    "1633330948542-0b3bdeefcdb3",
    "1538307602205-80b5c2ff26ec",
    "1621506821957-1b50ab7787a4",
    "1621506821950-f5c98fa9ff62",
    "1617887021567-fe8d2480bd96",
    "1623625434531-d130448273c1",
    "1630407761652-e14307f15b43",
    "1613317447829-eea2ed59640f",
    "1711098256574-7b497260cdc9",
    "1719324923613-ff0884b031ed",
    "1532323544230-7191fd51bc1b",
    "1720673749084-0a51bdf07216",
  ],
  umbrellas: [
    "1719324923613-ff0884b031ed",
    "1530125086495-effd3661612e",
    "1705564993108-bac0742eb3f4",
    "1776500588122-46b26cf04240",
    "1777052854737-7893f50de539",
    "1757439402173-2ed1421f7466",
    "1720673749084-0a51bdf07216",
  ],
  tables: [
    "1532323544230-7191fd51bc1b",
    "1533391120950-2d65c72e5969",
    "1613317447829-eea2ed59640f",
    "1623625434531-d130448273c1",
    "1617887021567-fe8d2480bd96",
    "1701731474441-2fd86c452997",
    "1630407761652-e14307f15b43",
    "1762117360940-9ba8e1ff7287",
    "1720673749084-0a51bdf07216",
  ],
  hammocks: [
    "1571425046056-cfc17c664e57",
    "1653581494409-270dfea9f0b0",
    "1590361232060-61b9a025a068",
    "1766603636787-d48785d00367",
    "1766603636772-52b1273c655d",
  ],
  cushions: [
    "1571425046056-cfc17c664e57",
    "1653581494409-270dfea9f0b0",
    "1617850687395-620757feb1f3",
    "1666217394671-327373f1bd4d",
    "1613685302957-3a6fc45346ef",
    "1762117360940-9ba8e1ff7287",
    "1693643449872-67f203f99560",
  ],
  bundles: [
    "1693643449872-67f203f99560",
    "1715090576114-c07384af2069",
    "1666217394671-327373f1bd4d",
    "1719324923613-ff0884b031ed",
    "1705564993108-bac0742eb3f4",
    "1757439402173-2ed1421f7466",
    "1769184617504-be7e08f3a8b3",
    "1777052854737-7893f50de539",
    "1762117360940-9ba8e1ff7287",
  ],
};

const pexels = {
  chaises: [33312429, 32848094, 24805063, 14036485, 28586201],
  sofas: [34651001, 34951010, 35361398, 9540383, 28586201],
  dining: [30278056, 36837375, 37434177, 9540383],
  umbrellas: [34651001, 30278056, 24805063, 14036485],
  tables: [9540383, 30278056, 37434177, 36837375],
  hammocks: [28586232, 35361398, 10032373],
  cushions: [9540383, 36837375, 10032373, 34951010],
  bundles: [35361398, 33312429, 34651001, 28586201, 34951010, 30278056],
};

function skipExisting(dest) {
  try {
    unlinkSync(dest);
  } catch {
    /* ignore */
  }
}

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "image/jpeg,image/*,*/*" },
    redirect: "follow",
  });
  const type = res.headers.get("content-type") || "";
  if (!res.ok || !res.body || !type.includes("image")) {
    throw new Error(`${res.status} ${type || "no-type"} ${url}`);
  }
  await pipeline(res.body, createWriteStream(dest));
}

async function main() {
  for (const file of readdirSync(outDir)) {
    if (/\.(jpe?g|png|webp)$/i.test(file)) unlinkSync(join(outDir, file));
  }

  let ok = 0;
  let fail = 0;

  for (const [collection, ids] of Object.entries(unsplash)) {
    for (let i = 0; i < ids.length; i++) {
      const dest = join(outDir, `${collection}-${i + 1}.jpg`);
      const url = `https://images.unsplash.com/photo-${ids[i]}?auto=format&fit=crop&w=1600&q=85`;
      try {
        await download(url, dest);
        ok += 1;
        console.log("ok", dest);
      } catch (err) {
        fail += 1;
        skipExisting(dest);
        console.warn("skip unsplash", ids[i], err.message);
      }
    }
  }

  for (const [collection, ids] of Object.entries(pexels)) {
    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      const dest = join(outDir, `${collection}-pexels-${i + 1}.jpg`);
      const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
      try {
        await download(url, dest);
        ok += 1;
        console.log("ok", dest);
      } catch (err) {
        fail += 1;
        skipExisting(dest);
        console.warn("skip pexels", id, err.message);
      }
    }
  }

  console.log(`Downloaded ${ok} photos (${fail} skipped).`);
  if (ok < 24) process.exitCode = 1;
}

main();
