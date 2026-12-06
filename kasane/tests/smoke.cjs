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
assert.ok(html.includes("const chapterZoom = 3.6"));
assert.match(html, /const chapterDuration = 5\.45/);
assert.match(html, /const transitionDuration = 2\.95/);
assert.match(html, /cursorProjection = projectionMatrix \* modelViewMatrix/);
assert.match(html, /position\.xy \+= radialDirection \* ripple/);
assert.match(html, /float influence = exp\(-distanceToCursor \* distanceToCursor \* 17\.0\)/);
assert.match(html, /float ripple = influence \* \(radialWave \* 0\.052 \+ fineWave \* 0\.014\)/);
assert.match(html, /const portalAt = chapterAt \+ 2\.2/);
assert.match(html, /duration: 2\.0,[\s\S]*?\}, chapterAt \+ 0\.08\)/);
assert.match(html, /finalChapterAt \+ 2\.4/);
assert.match(html, /vec2 metricDelta = vec2\(screenDelta\.x \* uAspect, screenDelta\.y\)/);
assert.doesNotMatch(html, /brushHistory|uBrush|brushPush|vortexShear/);
assert.doesNotMatch(html, /uAssembly|orbitPosition|orbitAngle|triggerAssembly/);
assert.doesNotMatch(html, /uPointerVelocityX|uPointerVelocityY|uPointerU|uPointerV/);
assert.match(html, /id="custom-cursor"/);
assert.match(html, /cursor-orbit/);
assert.doesNotMatch(html, /cursor-orbit::after/);
assert.doesNotMatch(html, /focusPull/);
assert.match(html, /cursor-core/);
assert.match(html, /vec3 portalOpen = basePosition/);
assert.ok(html.includes("vec3 portalSeed = cursorAnchor + basePosition * 0.115"));
assert.match(html, /const focusU = THREE\.MathUtils\.clamp/);
assert.match(html, /const focusV = THREE\.MathUtils\.clamp/);
assert.match(html, /const focusEase = overImage \? 0\.12 : 0\.018/);
assert.match(html, /lastInteraction: -Infinity/);
assert.match(html, /pointer\.lastInteraction = performance\.now\(\) \/ 1000/);
assert.match(html, /const idleReturn = THREE\.MathUtils\.smoothstep\(interactionAge, 0\.72, 1\.9\)/);
assert.match(html, /particles\.position\.x \+= \(frameTargetX - particles\.position\.x\) \* frameEase/);
assert.match(html, /particles\.position\.y \+= \(frameTargetY - particles\.position\.y\) \* frameEase/);
assert.match(html, /imageCenterX = \(particles\.position\.x \* 2 \/ viewWidth\)/);
assert.match(html, /pointer\.worldX = \(pointer\.x \* viewWidth \* 0\.5 - particles\.position\.x\)/);
assert.match(html, /window\.addEventListener\("pointermove"/);
assert.match(html, /function updatePointer\([\s\S]*?const viewWidth = viewHeight \* camera\.aspect/);
assert.match(html, /window\.addEventListener\("pointerleave"/);
assert.match(html, /const overImage = pointer\.overCanvas/);
assert.match(html, /float distanceToCursor = length\(metricDelta\)/);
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
