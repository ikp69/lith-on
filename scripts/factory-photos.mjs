/**
 * Crops and exports the factory photoshoot pictures used on the site.
 * Usage: node scripts/factory-photos.mjs "<path to>/Photos/Renamed" (holds Factory/ and Products/)
 * The 6000 × 4000 originals (about 7 MB each) are not kept in the repository.
 * Some crops are deliberate: they leave out ID badge details, dealer stickers and
 * equipment nameplates, and the misspelled "Cabinet Enclosuer Station" sign (5560). Do not use the inverter bench photos (5602-5616): the
 * device label reads "Made in China" (design.md section 12).
 * Crop boxes are [left, top, width, height] in pixels, after auto-rotation.
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = "public/images/factory/line";
const RACK = "public/images/products/rack";
const PHOTOS = [
  { shot: 5437, name: "cell-testing-team", crop: [0, 0, 6000, 4000], width: 2000 },
  { shot: 5440, name: "cell-testing-bench", crop: [0, 700, 4000, 5000], width: 1200 },
  { shot: 5449, name: "assembly-hall", crop: [0, 0, 5333, 4000], width: 1600 },
  { shot: 5451, name: "cell-testing-closeup", crop: [200, 0, 5600, 4000], width: 1400 },
  { shot: 5456, name: "cell-resistance-test", crop: [300, 0, 5333, 4000], width: 1600 },
  { shot: 5464, name: "cell-fixing-station", crop: [667, 0, 5333, 4000], width: 1200 },
  { shot: 5477, name: "placing-cells", crop: [0, 1700, 4000, 3000], width: 1600 },
  { shot: 5511, name: "busbar-fitting", crop: [700, 700, 4400, 3300], width: 1600 },
  { shot: 5523, name: "bms-station", crop: [500, 0, 5333, 4000], width: 1600 },
  { shot: 5528, name: "bms-fitting", crop: [0, 1100, 4000, 3000], width: 1600 },
  { shot: 5540, name: "tightening-connections", crop: [0, 300, 4000, 5000], width: 1200 },
  { shot: 5547, name: "wire-routing", crop: [0, 892, 6000, 3108], width: 2000 },
  { shot: 5578, name: "pack-testing", crop: [0, 2250, 4000, 3000], width: 1600 },
  { shot: 5578, name: "pack-testing-portrait", crop: [0, 2250, 3260, 3750], width: 1200 },
  { shot: 5529, name: "bms-technician", crop: [0, 700, 4000, 5000], width: 1200 },
  // Added 28 Dec 2026 (owner approval)
  { shot: 5428, name: "cell-data-operator", crop: [0, 0, 6000, 4000], width: 1600 },
  { shot: 5518, name: "bms-board-check", crop: [0, 1100, 4000, 4900], width: 1200 },
  { shot: 5560, name: "closing-pack", crop: [1750, 1100, 3867, 2900], width: 1600 },
  { shot: 5566, name: "open-pack", crop: [0, 2250, 4000, 3200], width: 1400 },
  { shot: 5570, name: "finished-pack", crop: [0, 2250, 4000, 3200], width: 1400 },
  { shot: 5406, name: "double-door-cabinet", crop: [0, 1000, 4000, 5000], width: 1200 },
  { shot: 5376, name: "rack-modules", crop: [0, 200, 6000, 3375], width: 2000, out: RACK },
  // Cut-outs on white: `outline` is traced on the photo at 1000 px wide
  {
    shot: 5374,
    name: "tele-rack-module",
    crop: [488, 392, 3216, 1232],
    width: 1600,
    out: RACK,
    outline: "132,113 174,108 876,111 916,113 908,389 869,391 867,396 179,396 178,392 137,391",
  },
  {
    shot: 5368,
    name: "tele-rack-cabinet",
    crop: [604, 260, 2904, 5392],
    width: 1200,
    out: RACK,
    outline:
      "162,139 564,154 564,180 867,75 849,646 865,649 863,676 847,676 822,1403 533,1257 532,1303 507,1305 505,1279 192,1281 192,1309 164,1311 161,1254 166,166 162,160",
  },
  {
    shot: 5405,
    name: "ci-double-door-cabinet",
    crop: [200, 1320, 3652, 3904],
    width: 1400,
    out: "public/images/products",
    outline: "62,341 952,339 957,373 949,380 951,1227 944,1229 945,1296 73,1297 72,1229 68,1228 64,383 56,373",
    // Shot in a dark store: lifted so the white cabinet reads as white
    exposure: 1.25,
  },
];

/** Paints everything outside the outline white. Coordinates are for a 1000 px wide portrait photo. */
async function cutOut(image, outline) {
  const { data, info } = await image.toBuffer({ resolveWithObject: true });
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${info.width}" height="${info.height}" viewBox="0 0 1000 ${(1000 * info.height) / info.width}"><polygon points="${outline}"/></svg>`
  );
  const cut = await sharp(data).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png({ compressionLevel: 1 }).toBuffer();
  return sharp(cut).flatten({ background: "#ffffff" });
}


const source = process.argv.at(2);
if (!source) {
  throw new Error("Pass the folder that holds the factory photographs.");
}
const files = await readdir(source, { recursive: true });
await mkdir(RACK, { recursive: true });

await Promise.all(
  PHOTOS.map(async ({ shot, name, crop: [left, top, width, height], width: outWidth, out = OUT, outline, exposure = 1 }) => {
    const file = files.find((f) => f.endsWith(`-${shot}.jpg`));
    if (!file) {
      throw new Error(`Photo ${shot} not found in ${source}`);
    }
    const photo = sharp(path.join(source, file)).autoOrient();
    const image = outline ? sharp(await (await cutOut(photo, outline)).png({ compressionLevel: 1 }).toBuffer()) : photo;
    return image
      .extract({ left, top, width, height })
      .linear(exposure, 0)
      .resize({ width: outWidth })
      .webp({ quality: 80 })
      .toFile(path.join(out, `${name}.webp`));
  })
);
