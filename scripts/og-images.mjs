/**
 * Builds the 1200 × 630 share cards in public/images/og and the list in
 * src/data/og-images.ts, from the titles of the last build.
 *
 *   npm run build && node scripts/og-images.mjs && npm run build
 *
 * Run it after adding a page or changing a title, then raise OG_VERSION in
 * src/lib/seo.ts. Needs Edge or Chrome (set CHROME_PATH if it is not found)
 * and an internet connection for the Manrope font.
 */
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";

const run = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, "..");
const APP = path.join(ROOT, ".next/server/app");
const OUT = path.join(ROOT, "public/images/og");
const W = 1200;
const H = 630;
/** Cards per screenshot; keeps each one under the browser's 16,384 px limit. */
const BATCH = 12;

const BROWSER = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));

/** Picture per page: a scene fills the right half; `cut:` marks a product cut-out. Products use their own picture. */
const PICTURES = {
  "/": "vivek/products/max-20hc-solar-wind-sunset.webp",
  "/about": "factory/factory-floor-cabinets.webp",
  "/blog": "vivek/banners/technology-glow-with-container.webp",
  "/blog/ev-charging-demand-charges": "vivek/sectors/ev-charging-bess.webp",
  "/blog/housing-society-diesel-to-storage": "vivek/sectors/residential-apartments-bess.webp",
  "/blog/how-icebattery-coating-works": "vivek/banners/technology-glow-with-container.webp",
  "/calculator": "vivek/products/lt215-outdoor-plant.webp",
  "/capabilities": "factory/factory-cabinet-row.webp",
  "/careers": "factory/battery-pack-assembly-photo.jpg",
  "/case-studies": "installations/catalogue/ntpc-cabinet.webp",
  "/case-studies/ev-charging-hub": "vivek/sectors/ev-charging-bess.webp",
  "/case-studies/invertis-university": "installations/invertis-university-facade.jpg",
  "/case-studies/residential-society-500": "vivek/sectors/residential-apartments-bess.webp",
  "/certifications": "factory/factory-cabinet-row.webp",
  "/contact": "factory/noida-facility-bench-photo.jpg",
  "/distributor": "cut:products/home/5kw-premium/front-v2.webp",
  "/faqs": "vivek/products/lithon-50-factory-floor.webp",
  "/financing": "vivek/sectors/commercial-office-bess.webp",
  "/grid-services": "vivek/products/max-20hc-substation.webp",
  "/industries": "vivek/sectors/industrial-plant-bess.webp",
  "/products": "cut:vivek/products/magna-ci-260-angle-square-trim.webp",
  "/products/battery-energy-storage-systems": "cut:vivek/products/max-20hc-front-wide-trim.webp",
  "/products/home": "cut:products/home/2kva-3kva-inbuilt/front-v2.webp",
  "/resources": "cut:resources/catalogue-cover.webp",
  "/services": "vivek/products/lt215-indoor-plant.webp",
  "/solutions": "vivek/banners/solutions-container-warehouse-dusk.webp",
  "/sustainability": "vivek/products/max-20hc-solar-wind-sunset.webp",
  "/technology": "vivek/banners/technology-glow-with-container.webp",
  "/warranty-and-support": "vivek/products/magna-ci-260-factory-floor.webp",
  "/why-lith-on": "factory/factory-floor-cabinets.webp",
};

/** Keeps "Max-20HC-3440" and "(3.44 MWh)" on one line each. */
const keepTogether = (text) => text.replace(/\([^)]*\)|\S+-\S+/g, (m) => `<span class="nb">${m}</span>`);

const slugOf = (route) => route.slice(1).replaceAll("/", "-") || "home";
const asset = (p) => pathToFileURL(path.join(ROOT, "public/images", p)).href;

async function readCard(route) {
  const html = await readFile(path.join(APP, `${route === "/" ? "index" : route.slice(1)}.html`), "utf8");
  const title = html.match(/<meta property="og:title" content="([^"]*)"/)?.[1];
  if (!title) {
    throw new Error(`No og:title in ${route}`);
  }
  let picture = PICTURES[route];
  const product = html.match(/"@type":"Product".*?"image":\["https?:\/\/[^/]+\/images\/([^"]+)"/);
  if (!picture && product) {
    picture = `cut:${product[1]}`;
  }
  if (picture && !existsSync(path.join(ROOT, "public/images", picture.replace("cut:", "")))) {
    throw new Error(`Missing picture for ${route}: ${picture}`);
  }
  // "Technology | IceBattery®, …": the first part is the heading, the rest a line under it.
  const [head, ...rest] = title.split(/ \| |: (?=Specs|Case)/);
  return { slug: slugOf(route), head, sub: rest.join(" | "), picture };
}

function cardHtml({ head, sub, picture }) {
  const cut = picture?.startsWith("cut:");
  const src = picture && asset(picture.replace("cut:", ""));
  const size = head.length > 42 ? 50 : head.length > 24 ? 58 : 70;
  return `<section class="${picture ? "" : "plain"}">
    <div class="text"><img class="logo" src="${asset("logo/logo-dark.png")}">
    <div><h1 style="font-size:${size}px">${keepTogether(head)}</h1>${sub ? `<p>${sub}</p>` : ""}</div>
    <small>lith-on.com</small></div>
    ${src ? `<div class="pic ${cut ? "cut" : ""}"><img src="${src}"></div>` : ""}</section>`;
}

const CSS = `*{margin:0;box-sizing:border-box}body{width:${W}px;font-family:Manrope,sans-serif;color:#111827;background:#fff}
section{width:${W}px;height:${H}px;display:flex;overflow:hidden;background:#fff}
.text{width:620px;padding:64px 48px 60px 64px;display:flex;flex-direction:column;justify-content:space-between}
.plain .text{width:100%}.logo{height:52px;align-self:flex-start}
h1{font-weight:400;line-height:1.08;letter-spacing:-.03em;text-wrap:balance}p{margin-top:22px;font-size:28px;line-height:1.35;color:#4b5563}
small{font-size:24px;color:#0B3388;font-weight:500}.pic{flex:1;background:#F0F4F8}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.pic.cut{display:flex;align-items:center;justify-content:center;padding:48px}.pic.cut img{object-fit:contain;mix-blend-mode:multiply}.nb{white-space:nowrap}`;

if (!BROWSER) {
  throw new Error("No Edge or Chrome found: set CHROME_PATH");
}
const sitemap = await readFile(path.join(APP, "sitemap.xml.body"), "utf8");
const routes = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
const cards = await Promise.all(routes.map(readCard));
await mkdir(OUT, { recursive: true });
const tmp = await mkdtemp(path.join(tmpdir(), "og-"));

async function renderBatch(batch, n) {
  const page = path.join(tmp, `${n}.html`);
  const shot = path.join(tmp, `${n}.png`);
  await writeFile(
    page,
    `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500&display=block"><style>${CSS}</style>${batch.map(cardHtml).join("")}`
  );
  await run(BROWSER, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--allow-file-access-from-files",
    `--user-data-dir=${path.join(tmp, `profile-${n}`)}`,
    `--window-size=${W},${H * batch.length}`,
    "--virtual-time-budget=10000",
    `--screenshot=${shot}`,
    pathToFileURL(page).href,
  ]);
  await Promise.all(
    batch.map((c, i) =>
      sharp(shot).extract({ left: 0, top: i * H, width: W, height: H }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, `${c.slug}.jpg`))
    )
  );
}

const batches = [];
for (let i = 0; i < cards.length; i += BATCH) {
  batches.push(cards.slice(i, i + BATCH));
}
await Promise.all(batches.map(renderBatch));
await writeFile(
  path.join(ROOT, "src/data/og-images.ts"),
  `/** Pages with a share card in public/images/og. Written by scripts/og-images.mjs; do not edit. */\nexport const OG_IMAGES: readonly string[] = ${JSON.stringify(cards.map((c) => c.slug).sort(), null, 2)};\n`
);
await rm(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
process.stdout.write(`${cards.length} cards written to public/images/og\n`);
