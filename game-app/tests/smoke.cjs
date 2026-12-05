const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "../public");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

assert.match(html, /<title>PARALLAX — A Gravitational Lensing Study<\/title>/);
assert.match(html, /<canvas id="c"/, "The WebGL scene canvas must be present");
assert.match(html, /id="recenter-scene"/, "The scene must expose a recenter control");
assert.match(html, /id="theme-scene"/, "The scene must expose its appearance toggle");
assert.match(html, /Gargantua's Afterlight\.webp/, "The original generated Gargantua artwork must remain the scene reference");
assert.match(html, /const lowerR = Math\.hypot/, "The lower lensed counter-arc enhancement must remain in the artwork pipeline");
assert.match(html, /ring \* \.26 \+ halo \* \.10/, "The lower arc must receive its targeted light lift");
assert.match(html, /uniform vec4 uBrush\[6\]/, "Pointer and touch distortion must remain available");
assert.match(html, /webgl2/, "The renderer must retain its WebGL 2 path");
assert.match(html, /prefers-reduced-motion/, "Reduced-motion support must remain present");

const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([, attributes, source]) => !/\bsrc\s*=/.test(attributes) && source.trim());

assert.ok(inlineScripts.length >= 1, "The page must contain its inline renderer scripts");
inlineScripts.forEach(([, , source], index) => {
  new vm.Script(source, { filename: `inline-renderer-${index + 1}.js` });
});

console.log("PARALLAX renderer smoke test passed.");
