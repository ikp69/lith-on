/**
 * Crops and exports the factory photoshoot pictures used on the site.
 * Usage: node scripts/factory-photos.mjs "<path to>/Photos/Renamed/Factory"
 * The 6000 × 4000 originals (about 7 MB each) are not kept in the repository.
 * Some crops are deliberate: they leave out ID badge details, dealer stickers and
 * equipment nameplates. Do not use the inverter bench photos (5602-5616): the
 * device label reads "Made in China" (design.md section 12).
 * Crop boxes are [left, top, width, height] in pixels, after auto-rotation.
 */
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = "public/images/factory/line";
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
];

const source = process.argv.at(2);
if (!source) {
  throw new Error("Pass the folder that holds the factory photographs.");
}
const files = await readdir(source);

await Promise.all(
  PHOTOS.map(({ shot, name, crop: [left, top, width, height], width: outWidth }) => {
    const file = files.find((f) => f.endsWith(`-${shot}.jpg`));
    if (!file) {
      throw new Error(`Photo ${shot} not found in ${source}`);
    }
    return sharp(path.join(source, file))
      .autoOrient()
      .extract({ left, top, width, height })
      .resize({ width: outWidth })
      .webp({ quality: 80 })
      .toFile(path.join(OUT, `${name}.webp`));
  })
);
