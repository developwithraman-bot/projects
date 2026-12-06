const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const deploy = fs.readFileSync(path.join(root, "../.github/workflows/kasane-deploy.yml"), "utf8");

for (const asset of [
  "silueta-azul-v20261005.webp",
  "retrato-ambar-v20261005.webp",
  "silueta-naranja-v20261005.webp",
  "escultura-orbital-v20261005.webp"
]) {
  assert.ok(fs.existsSync(path.join(root, "photos", asset)), `Missing photo: ${asset}`);
  assert.ok(html.includes(`./photos/${asset}`), `Photo not referenced: ${asset}`);
}

assert.match(html, /THREE\.Points/);
assert.match(html, /ShaderMaterial/);
assert.doesNotMatch(html, /uScatter/);
assert.match(html, /uZoom/);
assert.match(html, /PerspectiveCamera/);
assert.match(html, /depthShape = \(luminance - 0\.42\) \* 0\.18/);
assert.match(html, /vec3 destination = mix\(portalSeed, portalOpen/);
assert.match(html, /float focusPull = smoothstep\(1\.0, 1\.92, uZoom\)/);
assert.match(html, /uCursorX/);
assert.match(html, /pointer\.worldX/);
assert.match(html, /const chapterZoom = 1\.92/);
assert.match(html, /value: 1,\s*duration: 1\.28/);
assert.match(html, /const chapterDuration = 3\.8/);
assert.match(html, /float imageSilhouette\(vec2 coord, float seed\)/);
assert.match(html, /float imageBlend = smoothstep\(0\.02, 0\.98, uProgress\)/);
assert.match(html, /mix\(zoomPosition, destination, imageBlend\)/);
assert.match(html, /float galaxyMask = mix\(fromMask, toMask, imageBlend\)/);
assert.match(html, /float armFrequency = mix\(2\.0 \+ uFrom, 2\.0 \+ uTo, imageBlend\)/);
assert.match(html, /float arm = pow\(max\(0\.0, armWave\), 7\.0\)/);
assert.match(html, /float cloudEnvelope = sin\(imageBlend \* 3\.14159265\) \* 0\.12/);
assert.match(html, /const transitionDuration = 2\.45/);
assert.match(html, /vec2\(2\.05, 1\.2\)/);
assert.match(html, /isMobile \? 9\.5 : 8\.5/);
assert.match(html, /const focusU = 0\.5 \+ \(pointer\.u - 0\.5\) \* 0\.84/);
assert.match(html, /scrub: isMobile \? 0\.7 : 1\.1/);
assert.match(html, /lerp: 0\.085/);
assert.match(html, /imageWidth = \(3\.05 \* motion\.scale\)/);
assert.match(html, /pointer\.velocityX/);
assert.match(html, /pointer\.smoothVelocityX/);
assert.match(html, /uPointerU/);
assert.match(html, /uPointerV/);\nassert.match(html, /cursorProjection = projectionMatrix \\* modelViewMatrix/);\nassert.match(html, /screenDelta = cursorProjection\\.xy \\/ cursorProjection\\.w - vec2\\(uPointerX, uPointerY\\)/);
assert.match(html, /float cursorField = exp\(-cursorDistance \* 7\.2\)/);
assert.match(html, /position\.xy \+= flow \* cursorField/);
assert.match(html, /pointer\.u - 0\.5\) \* 0\.84/);
assert.match(html, /cursorTiltY = THREE\.MathUtils\.clamp\(-pointer\.smoothVelocityX \* 0\.065/);
assert.match(html, /cursorTiltX = THREE\.MathUtils\.clamp\(pointer\.smoothVelocityY \* 0\.032/);\nassert.match(html, /float ripple = sin\(cursorDistance \* 34\.0 - uTime \* 2\.1\)/);\nassert.match(html, /if \(window\.Lenis && !isMobile\)/);\nassert.match(html, /const grid = isMobile \? \{ x: 190, y: 114 \}/);
assert.match(html, /ScrollTrigger/);
assert.match(html, /Lenis/);
assert.match(html, /prefers-reduced-motion/);
assert.doesNotMatch(html, /<h[1-6]\b|<p\b|<button\b|Hello World/i);
assert.match(deploy, /cp -R photos public\/photos/);

console.log("KASANE cinematic particle sequence smoke test passed.");
