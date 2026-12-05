const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "../public");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

assert.match(html, /<title>PARALLAX — A Gravitational Lensing Study<\/title>/);
assert.match(html, /<canvas id="c"/, "The WebGL scene canvas must be present");
assert.match(html, /<canvas id="starfield"/, "The scene must include a separate orbital starfield layer");
assert.ok(html.includes('id="glass-overlay"'), "A separate transparent shader layer must render the liquid-glass UI");
assert.ok(html.includes("preserveDrawingBuffer: true"), "The scene frame must remain available for screen-space refraction");
assert.ok(html.includes("iyinchao/liquid-glass-studio"), "The adapted liquid-glass shader must credit its MIT reference");
assert.ok(html.includes("float roundedRect"), "The glass shader must use rounded-rectangle signed distance fields");
assert.ok(html.includes("float edge=exp(-inside/18.0)"), "The glass material must shape refraction across the full rounded surface");
assert.ok(html.includes("vec2 offset=(normal*bend+pointerBend)/uResolution"), "The glass shader must refract the captured scene along surface normals");
assert.ok(html.includes("float edgeReflection=rim*"), "The glass must carry a restrained edge reflection rather than a flat outline");
assert.ok(html.includes("uniform vec2 uPointer; uniform float uPointerActive;"), "The glass material must respond to pointer and touch interaction");
assert.ok(html.includes("float pointerInfluence=exp(-dot(pointerDelta,pointerDelta)/7200.0)*uPointerActive"), "Pointer interaction must gently deform nearby glass surfaces");
assert.ok(html.includes("float red=texture(uScene,uv+offset"), "The glass shader must use channel-separated refraction for dispersion");
assert.ok(html.includes("result=mix(result,spectrum,rim*.032)"), "Prismatic colour must stay extremely subtle and edge-localized");
assert.ok(html.includes("background:transparent !important"), "Glass UI surfaces must remain completely transparent");
assert.ok(html.includes("backdrop-filter:none !important"), "Glass UI must not use CSS blur or frost");
assert.doesNotMatch(html, /#scene-controls::before/, "The retired pseudo-label and its override must stay removed");
assert.ok(html.includes("position:absolute; z-index:7; top:calc(100% + 12px)"), "The export popover must be anchored inside the controls rather than positioned against the page");
const controlsStart = html.indexOf('<nav id="scene-controls"');
const exportStart = html.indexOf('<section id="export-panel"');
const controlsEnd = html.indexOf('</nav>', controlsStart);
assert.ok(controlsStart >= 0 && exportStart > controlsStart && controlsEnd > exportStart, "The export popover must remain inside the scene control layer");
assert.ok(html.includes("max-height:min(72vh,560px)"), "The export popover must stay within the viewport on small screens");
assert.match(html, /function renderOrbitalField\(timestamp\)/, "Orbital stars must animate with the scene frame loop");
assert.match(html, /id="recenter-scene"/, "The scene must expose a recenter control");
assert.match(html, /id="theme-scene"/, "The scene must expose its appearance toggle");
assert.match(html, /id="depth-scene"/, "The scene must expose a depth on/off toggle");
assert.match(html, /Gargantua's Afterlight\.webp/, "The original generated Gargantua artwork must remain the scene reference");
assert.match(html, /const lowerR = Math\.hypot/, "The lower lensed counter-arc enhancement must remain in the artwork pipeline");
assert.match(html, /uniform vec4 uBrush\[6\]/, "Pointer and touch distortion must remain available");
assert.match(html, /webgl2/, "The renderer must retain its WebGL 2 path");
assert.match(html, /prefers-reduced-motion/, "Reduced-motion support must remain present");
assert.match(html, /PRESS O TO CHANGE IMAGE/, "The visible scene must explain how to replace its image");
assert.match(html, /id="export-toggle"/, "The scene must expose export controls");
assert.match(html, /id="export-ply"/, "The scene must offer a 3D point-cloud export");
assert.ok(html.includes("format binary_little_endian 1.0"), "The 3D export must use a real binary PLY format");
assert.match(html, /id="export-source"/, "The scene must offer downloadable conversion source code");
assert.match(html, /String\.fromCharCode\(10\)/, "The downloaded source must begin with a valid HTML document boundary");
assert.ok(html.includes('<kbd>O</kbd><span>PRESS O TO CHANGE IMAGE</span>'), "The image shortcut must be presented as a prominent key command");
assert.match(html, /DROP AN IMAGE TO BUILD ITS DEPTH/, "The scene must explain drag-and-drop image import");
assert.match(html, /event\.key\.toLowerCase\(\) === "o"/, "The O shortcut must open the image picker");
assert.ok(html.includes("body > *:not(#c):not(#starfield):not(#glass-overlay):not(#edge-ui):not(#scene-controls):not(#drop)"), "The scene, glass overlay, controls and active drop target must remain visible");
assert.match(html, /data:image\/svg\+xml,/, "The custom monochrome cursor must use an embedded SVG");
assert.match(html, /width='40' height='40' viewBox='0 0 40 40'/, "The cursor must retain its refined orbital reticle design");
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
assert.match(html, /elapsed \/ 650/, "Recentering must align the camera before the launch impulse");
assert.match(html, /elapsed - 650\) \/ 330/, "Recentering must create a short acceleration burst");
assert.match(html, /launchZoom/, "Recentering must overshoot briefly like a takeoff before settling");
assert.match(html, /elapsed - 980\) \/ 520/, "Recentering must ease out of the launch into its final camera distance");
assert.match(html, /id="mobile-upload"/, "Mobile users must have a visible upload control");
assert.match(html, /for="fileImg">UPLOAD IMAGE/, "The mobile upload control must open the native image picker");
assert.doesNotMatch(html, /--stage-b|Noto\+Serif\+TC|Gather Lite V15|body::after/, "Retired desktop layout and unused font/brand residue must stay removed");

const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([, attributes, source]) => !/\bsrc\s*=/.test(attributes) && source.trim());

assert.ok(inlineScripts.length >= 1, "The page must contain its inline renderer scripts");
inlineScripts.forEach(([, , source], index) => {
  new vm.Script(source, { filename: `inline-renderer-${index + 1}.js` });
});

console.log("PARALLAX renderer smoke test passed.");
