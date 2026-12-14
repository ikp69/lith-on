// Marks a built Factory Skill page as an internal sketch: noindex, plus a visible "assumed" banner.
// Usage: node tools/factory/mark-assumed.mjs public/sketches/ghaziabad-line.html
import { readFileSync, writeFileSync } from "node:fs";

const file = process.argv[2];
if (!file) throw new Error("Pass the built HTML file to mark.");
let html = readFileSync(file, "utf8");
if (!html.includes('name="robots"')) {
  html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex, nofollow">');
}
const banner =
  '<div id="assumed-banner" style="position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:50;padding:6px 14px;border-radius:999px;background:#0b3388;color:#fff;font:600 13px/1.4 system-ui,sans-serif;pointer-events:none">Assumed cycle times, for internal review. Only the 250 MWh a year is a Lith-On figure.</div>';
if (!html.includes('id="assumed-banner"')) html = html.replace("</body>", `${banner}\n</body>`);
writeFileSync(file, html);
