const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const deploy = fs.readFileSync(path.join(root, "../.github/workflows/kasane-deploy.yml"), "utf8");

for (const asset of ["silueta-azul-v20261005.webp", "retrato-ambar-v20261005.webp", "silueta-naranja-v20261005.webp", "escultura-orbital-v20261005.webp"]) {
  assert.ok(fs.existsSync(path.join(root, "photos", asset)), `Missing photo: ${asset}`);
  assert.ok(html.includes(`./photos/${asset}`), `Photo not referenced: ${asset}`);
}

assert.match(html, /THREE\.Points/);
assert.match(html, /ShaderMaterial/);
assert.match(html, /PerspectiveCamera/);
assert.match(html, /float imageBlend = smoothstep\(0\.02, 0\.98, uProgress\)/);
assert.ok(html.includes("vec3 focusPosition = vec3((uFocusX - 0.5) * 3.05, (uFocusY - 0.5) * 1.83, 0.0)"));
assert.ok(html.includes("- focusPosition * (uZoom - 1.0)"));
assert.match(html, /vec3 destination = mix\(portalSeed, portalOpen/);
assert.ok(html.includes("const chapterZoom = 3.0"));
assert.match(html, /const chapterDuration = 5\.2/);
assert.match(html, /const transitionDuration = 2\.7/);
assert.match(html, /cursorProjection = projectionMatrix \* modelViewMatrix/);
assert.match(html, /position\.xy \+= brushPush/);
assert.match(html, /position\.xy \+= brushPush \* vec2\(1\.0 \/ uAspect, 1\.0\) \* 0\.78/);
assert.match(html, /vec2 vortexShear = vec2\(-brushDelta\.y, brushDelta\.x\) \* 0\.72/);
assert.match(html, /const portalAt = chapterAt \+ 2\.05/);
assert.match(html, /duration: 1\.85,[\s\S]*?\}, chapterAt \+ 0\.08\)/);
assert.match(html, /finalChapterAt \+ 2\.35/);
assert.match(html, /const brushNow = performance\.now\(\) \/ 1000/);
assert.match(html, /strength: THREE\.MathUtils\.clamp\(speed \* 0\.075, 0\.035, 0\.18\)/);
assert.doesNotMatch(html, /uPointerVelocityX|uPointerVelocityY|uPointerU|uPointerV/);
assert.match(html, /id="custom-cursor"/);
assert.match(html, /cursor-orbit/);
assert.doesNotMatch(html, /cursor-orbit::after/);
assert.doesNotMatch(html, /focusPull/);
assert.match(html, /cursor-core/);
assert.match(html, /vec3 portalOpen = basePosition/);
assert.ok(html.includes("vec3 portalSeed = cursorAnchor + basePosition * 0.115"));
assert.match(html, /const focusU = pointer\.u/);
assert.match(html, /float brushInfluence = exp\(-dot\(brushDelta, brushDelta\) \* 11\.5\)/);
assert.doesNotMatch(html, /cursor-stroke|cursorDistance/);
assert.match(html, /cursor-pressed/);
assert.match(html, /const grid = isMobile \? \{ x: 190, y: 114 \}/);
assert.match(html, /pixelRatioCap = isMobile \? 1\.2 : 1\.6/);
assert.match(html, /if \(window\.Lenis && !isMobile\)/);
assert.match(html, /scrub: isMobile \? 1\.05 : 1\.65/);
assert.match(html, /isMobile \? 9\.5 : 8\.5/);
assert.doesNotMatch(html, /touchstart|touchmove/);
assert.match(html, /prefers-reduced-motion/);
assert.doesNotMatch(html, /<h[1-6]\b|<p\b|<button\b|Hello World/i);
assert.match(deploy, /cp -R photos public\/photos/);

console.log("KASANE cinematic particle sequence smoke test passed.");
