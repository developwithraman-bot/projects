const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "../public");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

assert.match(html, /<title>PARALLAX — A Gravitational Lensing Study<\/title>/);
assert.match(html, /<canvas id="c"/, "The WebGL scene canvas must be present");
assert.match(html, /<canvas id="starfield"/, "The scene must include a separate orbital starfield layer");
assert.doesNotMatch(html, /glass-overlay|PARALLAX clear Liquid Glass adaptation/, "The unused secondary WebGL glass overlay must be removed");

assert.ok(html.includes('"IBM Plex Mono"'), "Mission-control labels must use a technical monospaced typeface");
assert.ok(html.includes('bottom:calc(max(22px,env(safe-area-inset-bottom)) + 52px)'), "The bare import/export icons must sit above the bottom edge text");
assert.ok(html.includes("border:0!important;border-radius:0;outline:0;") && html.includes("background:transparent!important;box-shadow:none!important;") && html.includes("mix-blend-mode:difference;"), "Utility controls must remain bare monochrome icons without outlines, borders, fills or shadows");
assert.ok(html.includes("rgba(255,255,255,.9)") && html.includes("rgba(20,20,20,.9)"), "Control icons must stay strictly monochrome in dark and light appearance");
assert.ok(html.includes('id="scene-toggles"') && html.includes('id="depth-scene"'), "Depth and appearance controls must be grouped at the upper right");
assert.ok(html.includes("#scene-toggles button") && html.includes("#theme-scene .theme-moon") && html.includes("#theme-scene .theme-sun"), "The top controls must use minimal monochrome SVG icons");
assert.doesNotMatch(html, /#scene-controls::before/, "The retired pseudo-label and its override must stay removed");
assert.ok(html.includes('#export-panel {') && html.includes('id="export-panel"'), "The export popover must remain styled and anchored to the sidebar");
const controlsStart = html.indexOf('<nav id="scene-controls"');
const exportStart = html.indexOf('<section id="export-panel"');
const controlsEnd = html.indexOf('</nav>', controlsStart);
const exportEnd = html.indexOf("</section>", exportStart);
const togglesStart = html.indexOf('<nav id="scene-toggles"');
assert.ok(controlsStart >= 0 && controlsEnd > controlsStart && exportStart > controlsEnd && exportEnd > exportStart && togglesStart > exportEnd, "The export popover must sit outside the blended control dock so its content remains readable");
assert.ok(html.includes("max-height:min(72vh,560px)"), "The export popover must stay within the viewport on small screens");
assert.ok(html.includes("const IDLE_ROTATION_PERIOD = 60;") && html.includes("const IDLE_ROTATION_RATE = Math.PI * 2 / IDLE_ROTATION_PERIOD;"), "Idle camera motion must complete one full 360-degree orbit every 60 seconds");
assert.ok(html.includes("const idleRotationTarget = t > userInteractionUntil && !cameraTransition ? 1 : 0;") && html.includes("idleRotationBlend") && html.includes("Math.exp(-Math.min(.1, Math.max(0, a)) * idleRotationRate)"), "Idle rotation must ease in after inactivity and ease out around interaction and camera transitions");
assert.ok(html.includes("const fullTurn = Math.PI * 2;") && html.includes("qt.yaw = ((nextYaw % fullTurn) + fullTurn) % fullTurn;"), "Full-turn yaw must wrap without accumulating unbounded angles or snapping the view");
assert.match(html, /function renderOrbitalField\(timestamp\)/, "Orbital stars must animate with the scene frame loop");
assert.ok(html.includes("let orbitalFieldOpacity=1, orbitalFieldLastFrame=0;") && html.includes("const hasUploadedImage=f.pics.some(picture=>!picture.demo);") && html.includes("const fadeTarget=hasUploadedImage?0:1;"), "Orbital stars must detect uploaded images and target a fade-out only while one is present");
assert.ok(html.includes("Math.exp(-fadeDelta/1.15)") && html.includes(")*orbitalFieldOpacity") && html.includes("*orbitalFieldOpacity,streak="), "Orbital stars and rings must fade smoothly without an abrupt visibility toggle");
assert.ok(html.includes("if(orbitalFieldOpacity<.001)return;") && html.includes("(.28+.72*orbitalFieldOpacity)"), "The orbital field should stop drawing when fully faded and gently ease its motion during the transition");
assert.match(html, /id="recenter-scene"/, "The scene must expose a recenter control");
assert.match(html, /id="theme-scene"/, "The scene must expose its appearance toggle");
assert.ok(html.includes('class="theme-symbol" viewBox="0 0 24 24"') && html.includes('class="theme-moon"') && html.includes('class="theme-sun"'), "The appearance toggle must use monochrome vector sun and moon icons");
assert.match(html, /id="depth-scene"/, "The scene must expose a depth on/off toggle");
assert.match(html, /Gargantua's Afterlight\.webp/, "The original generated Gargantua artwork must remain the scene reference");
assert.match(html, /const lowerR = Math\.hypot/, "The lower lensed counter-arc enhancement must remain in the artwork pipeline");
assert.match(html, /uniform vec4 uBrush\[6\]/, "Pointer and touch distortion must remain available");
assert.match(html, /webgl2/, "The renderer must retain its WebGL 2 path");
assert.match(html, /prefers-reduced-motion/, "Reduced-motion support must remain present");
assert.match(html, /event\.key\.toLowerCase\(\) === "o"/, "The O shortcut must remain available on desktop");
assert.match(html, /id="export-toggle"/, "The scene must expose export controls");
assert.match(html, /id="export-ply"/, "The scene must offer a 3D point-cloud export");
assert.ok(html.includes("format binary_little_endian 1.0"), "The 3D export must use a real binary PLY format");
assert.match(html, /id="export-source"/, "The scene must offer downloadable conversion source code");
assert.match(html, /String\.fromCharCode\(10\)/, "The downloaded source must begin with a valid HTML document boundary");
assert.ok(html.includes('id="mobile-upload" for="fileImg"') && html.includes('<svg viewBox="0 0 24 24" aria-hidden="true">'), "Image import must be a visible icon-led sidebar control");
assert.ok(!html.includes("PRESS O TO CHANGE IMAGE"), "The redundant mobile O-key prompt must be removed");
assert.match(html, /DROP AN IMAGE TO BUILD ITS DEPTH/, "The scene must explain drag-and-drop image import");
assert.match(html, /event\.key\.toLowerCase\(\) === "o"/, "The O shortcut must open the image picker");
assert.ok(html.includes("body > *:not(#c):not(#starfield):not(#edge-ui):not(#scene-controls):not(#scene-toggles):not(#export-panel):not(#drop)"), "The scene, controls, export panel and active drop target must remain visible");
assert.match(html, /vCol \* a \* 1\.05/, "The renderer must retain the subtle exposure reduction");
assert.match(html, /pow\(light, vec3\(0\.94\)\)/, "The renderer must retain the restrained gamma adjustment");
assert.match(html, /\(l\[t\] - \.5\) \* 1\.1/, "Image-derived depth should keep the modest 3D relief boost");
assert.match(html, /relief: \.86,/, "Default depth relief should remain slightly enhanced");
assert.match(html, /Keep each picture's original brightness-derived depth stable/, "Late model readiness must not replace an uploaded image's stable depth map");
assert.match(html, /Imported pictures deliberately use the stable, image-derived brightness depth/, "Uploaded images must not trigger asynchronous AI depth replacement");
assert.doesNotMatch(html, /if \(!e\.skipDepthModel\) pt\(e\)/, "Uploaded images must not be reprocessed into a delayed model depth map");
assert.doesNotMatch(html, /function\s+(?:ft|pt)\s*\(/, "Unreachable model startup and delayed reprocessing helpers must stay removed");
assert.match(html, /depthMix \+= \(depthTarget - depthMix\)/, "Depth must ease between dimensional and flat modes");
assert.match(html, /y = c\(\.05, 1\.5, f\.relief\) \* depthMix/, "Depth toggle must scale the original particle relief without replacing the shader");
assert.match(html, /elapsed \/ 1100/, "Recentering must slowly align the camera before the launch impulse");
assert.match(html, /elapsed - 1100\) \/ 950/, "Recentering must use a slower, more deliberate zoom-out burst");
assert.match(html, /launchZoom/, "Recentering must overshoot briefly like a takeoff before settling");
assert.match(html, /elapsed - 2050\) \/ 1500/, "Recentering must slowly settle into its final camera distance");
assert.match(html, /id="mobile-upload"[^>]*for="fileImg"/, "The unified import control must open the native image picker");
assert.ok(html.indexOf('id="mobile-upload"') < html.indexOf('id="export-toggle"'), "Import and export must be the two actions in the bottom-right dock");
assert.ok(html.indexOf('id="recenter-scene"') > html.indexOf('id="scene-toggles"') && html.indexOf('id="recenter-scene"') < html.indexOf('id="depth-scene"'), "Recenter must sit in the upper-right control cluster");
assert.ok(html.includes("#scene-controls button span,#mobile-upload span,#scene-toggles button span") && html.includes("#scene-toggles .toggle-state { display:none !important; }"), "All utility controls must render as icon-only actions");
assert.match(html, /#export-panel\s*\{\s*position:fixed;\s*z-index:8;\s*bottom:calc\(max\(22px,env\(safe-area-inset-bottom\)\) \+ 98px\);\s*top:auto;\s*right:clamp\(22px,4vw,58px\);/, "The export panel must open above the bottom-right icon dock without inheriting its blend effect");
assert.doesNotMatch(html, /--stage-b|Noto\+Serif\+TC|Gather Lite V15|body::after/, "Retired desktop layout and unused font/brand residue must stay removed");

const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([, attributes, source]) => !/\bsrc\s*=/.test(attributes) && source.trim());

assert.ok(inlineScripts.length >= 1, "The page must contain its inline renderer scripts");
inlineScripts.forEach(([, , source], index) => {
  new vm.Script(source, { filename: `inline-renderer-${index + 1}.js` });
});


assert.ok(html.includes("html, body, body * { cursor:none !important; }") && html.includes("#parallax-crosshair {") && !html.includes("#c { cursor:grab; }"), "One custom cursor must replace native cursors across the full interface");
assert.ok(html.includes("parallax-crosshair-turn") && html.includes("rotate(360deg)") && html.includes("8s linear infinite"), "The cursor rotation must make a steady full revolution");
assert.match(html, /#parallax-crosshair \{[^}]*width:40px;height:40px/s, "The custom cursor should be slightly larger");
assert.ok(html.includes("#parallax-crosshair.hovered {transform:translate3d(-50%,-50%,0) scale(1.66);}") , "The cursor must enlarge clearly when hovering interactive controls");
assert.ok(html.includes('viewBox="0 0 40 40"') && html.includes('d="M10.8 10.8L13.9 13.9 M29.2 10.8L26.1 13.9 M10.8 29.2L13.9 26.1 M29.2 29.2L26.1 26.1"'), "The four short independent strokes must pierce the ring at their midpoints and leave the centre open");
assert.ok(html.includes('class="crosshair-hold-ring" cx="20" cy="20" r="9.35"') && html.includes('#parallax-crosshair.holding .crosshair-hold-ring {opacity:1;transform:scale(1);}'), "Holding must reveal an inner circle with 75 percent of the original ring area");
assert.ok(html.includes('document.addEventListener("pointermove", move') && html.includes('cursor.classList.toggle("hovered", !!target?.closest(interactive))'), "The custom cursor must follow the pointer and enlarge over controls");
const slashPath = html.match(/<path class="crosshair-slash" d="([^"]+)"/)?.[1] || "";
assert.strictEqual((slashPath.match(/M/g) || []).length, 4, "The crosshair must use four separate diagonal strokes with a clear centre gap");
assert.ok(html.includes("crosshair-hold-ring") && !html.includes("crosshair-dot"), "The hold state must use the inner ring instead of a centre dot");
assert.doesNotMatch(html, /#parallax-bg-wordmark|PARALLAX restored to pre-scroll-page checkpoint|Image import is grouped with export/, "Retired wordmark and checkpoint residue must be removed");
assert.strictEqual((html.match(/addEventListener\("dragover"/g) || []).length, 1, "Image drag-over handling must be registered only once");
assert.strictEqual((html.match(/addEventListener\("drop"/g) || []).length, 1, "Image drop handling must be registered only once");
assert.strictEqual((html.match(/#scene-controls\s*\{/g) || []).length, 2, "The scene control dock must have one base rule and one mobile override");
assert.strictEqual((html.match(/#scene-toggles\s*\{/g) || []).length, 2, "The display control dock must have one base rule and one mobile override");
assert.strictEqual((html.match(/#export-panel\s*\{/g) || []).length, 3, "The export panel must have one base rule, one light-mode override and one mobile override");
assert.ok(!html.includes("cursor:var(--cur") && !html.includes("function ve()") && !html.includes("PARALLAX clear Liquid Glass adaptation"), "Unused cursor and overlay code must not ship");

assert.ok(html.includes("#scene-controls button:focus-visible svg") && html.includes("drop-shadow(0 0 4px currentColor)"), "Keyboard focus must remain visible without restoring button chrome");
assert.ok(html.includes('<section id="export-panel" aria-label="Export image and source" aria-hidden="true" inert>') && html.includes("exportPanel.inert = !open") && html.includes('exportPanel.setAttribute("aria-hidden", String(!open))'), "The closed export panel must be hidden from keyboard and assistive navigation");
assert.ok(html.includes("active.matches?.(") && html.includes("target.closest("), "Global keyboard shortcuts must not hijack focused controls");

console.log("PARALLAX renderer smoke test passed.");
