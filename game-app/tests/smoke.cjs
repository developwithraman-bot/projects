const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "../public");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "style.css"), "utf8");

assert.match(html, /<title>EMBERFALL — Hello World<\/title>/, "Page title should identify the new landing page");
assert.match(html, /<h1 id="hero-title">Hello <span>World<\/span>/, "The page should present the Hello World headline");
assert.match(html, /href="\/style\.css"/, "Landing page should load its stylesheet");
assert.doesNotMatch(html, /<canvas|game\.js|race-hud|touch-controls|start-btn/i, "Old racing-game UI must be removed");
assert.match(css, /"Agency FB"/, "Typography should prioritize Agency FB");
assert.match(css, /@media \(max-width: 680px\)/, "Landing page should include a mobile layout");
assert.match(css, /prefers-reduced-motion/, "Landing page should respect reduced-motion preferences");
assert.ok(!fs.existsSync(path.join(root, "game.js")), "Old gameplay runtime should be removed");

console.log("EMBERFALL landing-page smoke test passed.");
