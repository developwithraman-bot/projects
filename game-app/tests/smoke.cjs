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
assert.doesNotMatch(html, /function gargantuaRelief|t\\.gargantuaDepth/, "Gargantua must use the renderer's natural depth pipeline, not a hand-drawn geometry mask");
const embeddedImage = html.match(/const binary = atob\("([A-Za-z0-9+/=]+)"\);/);
assert.ok(embeddedImage, "The default Gargantua artwork must be embedded for offline first-load support");
const imageBytes = Buffer.from(embeddedImage[1], "base64");
assert.equal(imageBytes.subarray(0, 4).toString("ascii"), "RIFF", "The embedded source must be a valid WebP container");
assert.equal(imageBytes.subarray(8, 12).toString("ascii"), "WEBP", "The embedded source must use WebP encoding");
assert.ok(imageBytes.length > 7000, "The embedded Gargantua artwork must retain its full image payload");
assert.doesNotMatch(html, /const ring = Math\.exp\(-Math\.pow\(\(lowerR - \.255\) \/ \.045, 2\)\)/, "The generated artwork must not receive an extra synthetic lower-arc light lift");
assert.match(html, /function gargantuaRelief\(t\)/, "The default image must use the earlier geometry-driven depth field");
assert.match(html, /\"Gargantua's Afterlight\.webp\" === t\.name[\s\S]{0,100}gargantuaRelief\(e\)/, "Only the original Gargantua source should receive the custom relief");
assert.match(html, /!t\.src \|\| t\.gargantuaDepth/, "Generic AI depth must not overwrite the authored Gargantua relief");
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
