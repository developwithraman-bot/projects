const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "../public");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "style.css"), "utf8");
const js = fs.readFileSync(path.join(root, "app.js"), "utf8");

assert.match(html, /<title>EMBERFALL — Somewhere, endlessly\.<\/title>/);
assert.match(html, /id="ribbon"/, "The experience should render its landscape ribbon to canvas");
assert.match(html, /id="settings-panel"/, "The customization panel should be present");
assert.match(html, /id="image-upload"/, "Visitors should be able to add their own photographs");
assert.match(html, /id="export-html"/, "The page should offer a standalone HTML export");
assert.match(html, /id="previous"/);
assert.match(html, /id="next"/);
assert.match(html, /id="autoplay-toggle"/);
assert.match(html, /<script defer src="\/app\.js"><\/script>/);
assert.match(js, /getContext\("2d"/, "The ribbon must use Canvas2D");
assert.match(js, /wave|frequency/i, "The ribbon should have a speed-reactive wave field");
assert.match(js, /setPointerCapture/, "Pointer dragging should be supported");
assert.match(js, /addEventListener\("wheel"/, "Wheel and trackpad input should be supported");
assert.match(js, /ArrowRight|ArrowLeft/, "Keyboard navigation should be supported");
assert.match(js, /prefers-reduced-motion/, "Reduced motion should be respected");
assert.match(js, /exportOffline/, "Offline export should be implemented");
assert.match(js, /FileReader/, "Offline export should embed image data when possible");
assert.doesNotMatch(js, /THREE|WebGLRenderer|ExtrudeGeometry|three\.module/, "The rebuilt site must contain no 3D runtime");
assert.doesNotMatch(html, /product-canvas|three\.js|shop\.js/i, "The page must not reference the old 3D product scene");
assert.match(css, /prefers-reduced-motion/, "CSS should include reduced-motion handling");

console.log("EMBERFALL landscape experience smoke test passed.");
