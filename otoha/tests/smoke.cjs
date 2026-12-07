const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const worker = fs.readFileSync(path.join(root, "worker.js"), "utf8");
const wrangler = fs.readFileSync(path.join(root, "wrangler.toml"), "utf8");

for (const pathName of [
  "/media/01-earbuds.png",
  "/media/02-headphones.jpg",
  "/media/03-wired-iems.png",
  "/media/04-speaker.jpg"
]) assert.ok(html.includes(pathName), "Missing chapter image: " + pathName);

for (const marker of [
  "01 / TRUE WIRELESS",
  "02 / OVER-EAR",
  "03 / WIRED MONITOR",
  "04 / PORTABLE SOUND",
  "const imagePaths = [",
  "uProgress",
  "ScrollTrigger",
  "setRenderMode",
  "mode-particles",
  "mode-solid",
  "recenter-view",
  "particle-count",
  "otoha:experience:v1"
]) assert.ok(html.includes(marker), "Missing experience feature: " + marker);

assert.ok(!html.includes("KASANE") && !html.includes("KASA<span"), "Old brand identity remains");
assert.ok(!html.includes("./photos/"), "Old Kasane image references remain");
assert.ok(worker.includes("env.ASSETS.fetch(request)"), "Static asset fallback is missing");
assert.ok(worker.includes("Access-Control-Allow-Origin"), "Media proxy CORS header is missing");
assert.ok(worker.includes("cdn.media.amplience.net"), "Skullcandy earbud source is missing");
assert.ok(worker.includes("editions-oreilly.fr"), "Over-ear headphone source is missing");
assert.ok(worker.includes("enyamusicglobal.com"), "Wired IEM source is missing");
assert.ok(worker.includes("images.unsplash.com"), "Portable speaker source is missing");
assert.ok(html.includes("paperBackground"), "Near-white studio backgrounds should be suppressed in the particle shader");
assert.ok(wrangler.includes('name = "otoha"'), "Wrong Worker name");
assert.ok(wrangler.includes('run_worker_first = ["/media/*"]'), "Media proxy routing is missing");

const chapterCount = (html.match(/class="chapter-copy" data-chapter="/g) || []).length;
assert.equal(chapterCount, 4, "Expected exactly four chapter copy blocks");

console.log("OTOHA smoke checks passed.");
