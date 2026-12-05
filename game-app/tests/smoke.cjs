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
assert.match(html, /<script defer src="\/shop\.js"><\/script>/, "Core scroll behaviour must load without a module CDN dependency");
assert.match(js, /three@0\.179\.1/, "Three.js should use a pinned CDN version");
assert.match(js, /animejs@4\.5\.0\/\+esm/, "Anime.js should use a pinned V4 CDN version");
assert.match(js, /createAnimatable\(visual/, "Anime.js should provide the restrained product pointer response");
assert.match(js, /utils\.clamp/, "Pointer movement should be bounded to the story viewport");
assert.match(js, /await import\(THREE_URL\)/, "The optional 3D library must load after scroll behaviour is installed");
assert.match(js, /addEventListener\("scroll", readScroll/, "Native page scrolling must update the story");
assert.match(js, /js-desktop-story/, "The pinned desktop story must be explicitly enabled after initialization");
assert.match(css, /\.js-desktop-story \.story-stage\s*\{\s*position: sticky/, "Only the initialized desktop experience should pin its stage");
assert.match(css, /@media \(max-width: 900px\)/, "Mobile and tablet layouts should use a separate natural-flow layout");
assert.match(css, /prefers-reduced-motion/, "Shop page should respect reduced-motion preferences");
assert.doesNotMatch(html, /Hello World|THE BEGINNING|BUILT FROM A BLANK CANVAS/i, "Decoy landing-page copy must be removed");
assert.match(js, /roundedShape|ExtrudeGeometry/, "The product should use a rounded, beveled sculptural body");
assert.match(js, /aria-pressed/, "Finish selector should update accessible pressed state");
assert.match(js, /nothing has been sent/, "Enquiry must not claim unsupported backend delivery");

console.log("EMBERFALL shop experience smoke test passed.");
