const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "storefront.css"), "utf8");
const js = fs.readFileSync(path.join(root, "storefront.js"), "utf8");
const worker = fs.readFileSync(path.join(root, "worker.js"), "utf8");
const wrangler = fs.readFileSync(path.join(root, "wrangler.toml"), "utf8");
const schema = fs.readFileSync(path.join(root, "database", "schema.sql"), "utf8");

for (const asset of ["/media/01-earbuds.png", "/media/02-headphones.jpg", "/media/03-wired-iems.png", "/media/04-speaker.jpg"]) {
  assert.ok(html.includes(asset), "Missing product image reference: " + asset);
  assert.ok(worker.includes(asset), "Missing Worker media route: " + asset);
}

for (const marker of [
  'id="shop"', 'id="story"', 'id="sound-lab"', 'id="experience"',
  'id="cart-open"', 'id="cart-drawer"', 'id="checkout-form"', 'id="newsletter-form"',
  "OTOHA SOUND LAB", "01 / TRUE WIRELESS", "02 / OVER-EAR",
  "03 / WIRED MONITOR", "04 / PORTABLE SPEAKER",
  "ScrollTrigger", "setRenderMode", "mode-particles", "mode-solid",
  "recenter-view", "particle-count",
  "const grid = isMobile ? { x: 320, y: 192 } : { x: 600, y: 360 };",
  "frostSilver", "blackBackground", "particleCount.toLocaleString(\"en-US\")", "POINTS IN FIELD",
  "otoha:experience:v2"
]) assert.ok(html.includes(marker), "Missing storefront or particle feature: " + marker);

assert.ok(html.includes("./storefront.css"), "Storefront CSS is not linked");
assert.ok(html.includes("./storefront.js"), "Storefront JavaScript is not linked");
assert.ok(html.includes('<footer class="store-footer">'), "Store footer is missing");
assert.ok(html.includes("</main>"), "Storefront main region is not closed");
assert.ok(!html.includes("KASANE") && !html.includes("KASA<span"), "Old brand identity remains");
assert.ok(!html.includes("openJapaneseNote"), "Old Japanese click popover handler remains");
assert.ok(!html.includes('id="jp-note-popover"'), "Old Japanese popover component remains");
assert.ok(!/[\u3040-\u30ff\u3400-\u9fff]/.test(html), "Japanese text remains in the public page");
assert.ok(html.includes("paperBackground"), "Near-white studio background suppression is missing");
assert.ok(html.includes("blackBackground"), "Near-black studio background suppression is missing");
assert.ok(!html.includes("liveValue = 60000"), "Particle meter must report actual geometry count");
assert.ok(html.includes("Agency FB"), "Agency FB display font preference is missing");
assert.ok(html.includes("--o-ink:#030303"), "Pitch-black visual system is missing");
assert.ok(html.includes('id="otoha-agency-flat"'), "Agency art direction overrides are missing");
assert.ok(html.includes("vec3 basePosition = vec3((uv.x - 0.5) * 3.05, (uv.y - 0.5) * 1.83, 0.0);"), "Flat particle plane is missing");
assert.ok(html.includes("float perspectiveSize = 1.0;"), "Particle perspective size is not flattened");
assert.ok(html.includes("particles.rotation.set(0, 0, 0);"), "Particle rotation is not disabled");
assert.ok(!html.includes("position.z += sin(uTime * 0.32"), "Z-axis particle drift remains");
assert.ok(!html.includes("portalSeed = cursorAnchor"), "Cursor-origin portal effect remains");

assert.ok(worker.includes("images.pexels.com/photos/30009009"), "Monochrome earbud reference is missing");
assert.ok(worker.includes("images.pexels.com/photos/3721941"), "Monochrome headphone reference is missing");
assert.ok(worker.includes("images.pexels.com/photos/37217131"), "Wired IEM reference is missing");
assert.ok(worker.includes("images.pexels.com/photos/4917455"), "Monochrome speaker reference is missing");
assert.ok(/mix-blend-mode:\s*difference/.test(css), "Image-aware text contrast treatment is missing");
assert.ok(!css.includes("scale(1.015}.hero-image-caption"), "Malformed hero hover transform remains");
assert.ok(css.includes("@media(max-width:760px)"), "Mobile storefront layout is missing");

for (const endpoint of ["/api/health", "/api/products", "/api/cart", "/api/cart/items", "/api/checkout", "/api/newsletter"]) {
  assert.ok(worker.includes(endpoint), "Missing backend endpoint: " + endpoint);
}
for (const marker of ["env.DB.prepare", "env.DB.batch", "awaiting_confirmation", "request_limits", "newsletter_subscribers", "Access-Control-Allow-Origin", "env.ASSETS.fetch(request)"]) {
  assert.ok(worker.includes(marker), "Missing backend capability: " + marker);
}
for (const marker of ["CREATE TABLE IF NOT EXISTS products", "CREATE TABLE IF NOT EXISTS carts", "CREATE TABLE IF NOT EXISTS cart_items", "CREATE TABLE IF NOT EXISTS orders", "CREATE TABLE IF NOT EXISTS order_items", "CREATE TABLE IF NOT EXISTS newsletter_subscribers", "CREATE TABLE IF NOT EXISTS request_limits"]) {
  assert.ok(schema.includes(marker), "Missing D1 schema object: " + marker);
}

assert.ok(wrangler.includes('name = "otoha"'), "Wrong Worker name");
assert.ok(wrangler.includes('binding = "DB"'), "D1 binding is missing");
assert.ok(wrangler.includes('database_name = "otoha-store"'), "Production D1 database is missing");
assert.ok(wrangler.includes('run_worker_first = ["/api/*", "/media/*"]'), "API/media routing precedence is missing");
assert.ok(js.includes("/api/cart/items") && js.includes("/api/checkout") && js.includes("/api/newsletter"), "Storefront is not connected to its backend");

const chapterCount = (html.match(/class="chapter-copy" data-chapter="/g) || []).length;
assert.equal(chapterCount, 4, "Expected exactly four product visualization chapters");

console.log("OTOHA storefront and D1 backend smoke checks passed.");
