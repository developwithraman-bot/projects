const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "../public");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "style.css"), "utf8");
const js = fs.readFileSync(path.join(root, "shop.js"), "utf8");

assert.match(html, /<title>EMBERFALL — Considered by design<\/title>/, "Shop page title should identify EMBERFALL");
assert.match(html, /Less, but <span>better\.<\/span>/, "Shop hero should use the product-showcase headline");
assert.match(html, /id="product-canvas"/, "Product stage should include a canvas");
assert.match(html, /id="details"/, "Page should include product details");
assert.match(html, /id="enquiry-form"/, "Page should include the enquiry form");
assert.match(js, /three@0\.179\.1/, "The Three.js runtime should use a pinned CDN version");
assert.doesNotMatch(html, /Hello World|THE BEGINNING|BUILT FROM A BLANK CANVAS/i, "Decoy landing-page copy must be removed");
assert.match(css, /@media \(max-width: 760px\)/, "Shop page should include a mobile layout");
assert.match(css, /prefers-reduced-motion/, "Shop page should respect reduced-motion preferences");
assert.match(js, /Scroll|scrollProgress|targetProgress/, "Product motion should respond to scroll progress");
assert.match(js, /aria-pressed/, "Finish selector should update accessible pressed state");
assert.match(js, /not been sent|nothing has been sent/, "Enquiry must not claim unsupported backend delivery");

console.log("EMBERFALL shop experience smoke test passed.");
