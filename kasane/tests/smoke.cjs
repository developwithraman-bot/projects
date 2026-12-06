const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const os = require("node:os");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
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
assert.match(html, /PerspectiveCamera/);
assert.match(html, /id="particles"/);
assert.match(html, /id="image-world"/);
assert.match(html, /imageWorld\.style\.transform =/);
assert.match(html, /const chapterGroups = \[0, 1, 2, 3\]/);
assert.match(html, /風の声を、聴く。/);
assert.match(html, /夕暮れは、夢の入口。/);
assert.match(html, /すべては、星になる。/);
assert.match(html, /gsap\.timeline/);
assert.match(html, /ScrollTrigger/);
assert.match(html, /function render\(\)/);
assert.match(html, /renderer\.render\(scene, camera\)/);
assert.match(html, /body\.fallback #still/);
assert.match(html, /KASANE — Interactive Visual Archive/);
assert.equal((html.match(/<meta name="theme-color"/g) || []).length, 1, "Keep a single canonical theme color");
assert.equal(new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])).size, (html.match(/\bid="[^"]+"/g) || []).length, "HTML IDs must be unique");
assert.match(html, /重ね/);
assert.match(html, /id="scene-rail"/);
assert.match(html, /id="archive-panel"/);
assert.match(html, /COPY THIS SCENE LINK/);
assert.match(html, /uGestureZoom/);
assert.match(html, /pinchStart\.zoom/);
assert.match(html, /id="drag-toggle"/);
assert.match(html, /id="photo-state"/);
assert.match(html, /id="photo-incoming"/);
assert.match(html, /id="mode-solid"/);
assert.match(html, /id="mode-particles"/);
assert.match(html, /role="group" aria-label="Artwork rendering mode"/);
assert.match(html, /uParticleMorph/);
assert.match(html, /function syncArtworkPhotos\(\)/);
assert.match(html, /async function setRenderMode\(nextMode\)/);
assert.match(html, /const disintegration = smoothRange\(handoff, 0\.06, 0\.32\)/);
assert.match(html, /const imageMorph = smoothRange\(handoff, 0\.34, 0\.68\)/);
assert.match(html, /const reassembly = smoothRange\(handoff, 0\.72, 0\.98\)/);
assert.match(html, /const chapterGraph = disintegration \* \(1 - reassembly\)/);
assert.match(html, /uImageProgress/);
assert.match(html, /handoff \+ \(solidImageProgress - handoff\) \* renderModeState\.blend/);
assert.match(html, /uSolidMode/);
assert.match(html, /portalProgress = mix\(uPortal, 1\.0, uSolidMode\)/);
assert.match(html, /uniforms\.uParticleMorph\.value > 0\.015/);
assert.match(html, /Space\+Grotesk/);
assert.match(html, /--display: "Space Grotesk"/);
assert.match(html, /var\(--display\)/);
assert.match(html, /drop-shadow\(0 24px 46px/);
assert.match(html, /@keyframes kasane-text-float/);
assert.match(html, /@keyframes kasane-number-arrive/);
assert.match(html, /setActiveChapterMotion\(index\)/);
assert.match(html, /chapter-copy\.is-active > \.chapter-title/);
assert.match(html, /scene-rail button\[aria-current="step"\]::after/);
assert.match(html, /duration: 3\.15/);
assert.match(html, /duration: 3\.45/);
assert.match(html, /portalAt \+ 0\.68/);
assert.match(html, /const zoomInDuration = 2\.9/);
assert.match(html, /const zoomOutDuration = 4\.45/);
assert.match(html, /const chapterDuration = 7\.6/);
assert.match(html, /isMobile \? 10\.45 : 9\.35/);
assert.match(html, /scrub: isMobile \? 2\.4 : 3\.6/);
assert.match(html, /duration:1\.85, ease:"power2\.inOut"/);
assert.doesNotMatch(html, /const still = document\.querySelector\("#still"\)/);
assert.match(html, /prefers-reduced-motion: reduce/);

assert.match(html, /cursor-anchored portal handoff/);

assert.match(html, /renderModeState\.blend/);
assert.match(html, /position \+= cloud \* graphBreath \* 0\.28/);
assert.match(html, /photoState\.style\.opacity = String\(solidBlend/);
assert.match(html, /renderMode === "particles" \|\| modeTransitioning \|\| uniforms\.uParticleMorph\.value > 0\.015/);
assert.match(html, /modeRequestId/);
assert.doesNotMatch(html, /id="zoom-reset"/);
assert.doesNotMatch(html, /returnToPhotoState/);
assert.doesNotMatch(html, /photo-mode/);
assert.match(html, /bottom:calc\(54px \+ env\(safe-area-inset-bottom\)\)/);
assert.match(html, /top:-39%; bottom:auto; width:88%/);
assert.match(html, /chapter-description \{\s*display:block; max-width:30ch/);
assert.match(html, /pointer\.localPositionDirty/);
assert.match(html, /Eye-follow perspective/);
assert.match(html, /pointer\.x \* 0\.087 \* cursorPresence/);
assert.doesNotMatch(html, /-pointer\.x \* 0\.036 \* cursorPresence/);
assert.match(html, /pointer\.y \* 0\.087 \* cursorPresence/);
assert.match(html, /portalOpening && !portalWasOpening/);
assert.match(html, /value !== lastZoomReadout/);
assert.match(html, /uniforms\.uProgress\.value > 0\.001/);
assert.match(html, /world-whisper,\.world-kanji,\.world-poem,\.world-coordinate,\.side-note \{ display:none !important; \}/);
assert.doesNotMatch(html, /function resetGestureZoom\(\)/);
assert.match(html, /panMode = !panMode/);
assert.match(html, /DRAG ON/);
assert.match(html, /pointer\.dragging \? 0\.0 : \(pointer\.overCanvas \? 1\.0 - idleReturn : 0\.0\)/);
assert.match(html, /const zoomPan = panMode \? 1 : THREE\.MathUtils\.smoothstep\(zoomNow, 1\.02, 1\.2\)/);
assert.match(html, /viewWidth \* 0\.42/);
assert.match(html, /viewHeight \* 0\.42/);
assert.doesNotMatch(html, /pointer\.panX = 0;\s*pointer\.panY = 0;/);
assert.match(html, /canvas\.style\.touchAction = panMode \? "none" : "pan-y"/);
assert.match(html, /touch-action: pan-y/);
assert.match(html, /const pixelRatioCap = isMobile \? 0\.92 : 1\.15/);
assert.match(html, /const grid = isMobile \? \{ x: 118, y: 70 \} : \{ x: 226, y: 136 \}/);
assert.match(html, /spatialRoutes = \[/);
assert.match(html, /travelX:routeX, travelY:routeY/);
assert.match(html, /#work-\(0\[1-4\]\)/);
assert.equal((html.match(/<div\b/g) || []).length, (html.match(/<\/div>/g) || []).length, "Unbalanced div containers");

const start = html.indexOf('<script type="module">');
const end = html.indexOf("</script>", start);
assert.ok(start >= 0 && end > start, "Missing interactive module script");
const source = html.slice(start + '<script type="module">'.length, end);
const temp = path.join(os.tmpdir(), `kasane-module-${process.pid}.mjs`);
try {
  fs.writeFileSync(temp, source);
  const check = spawnSync(process.execPath, ["--check", temp], { encoding: "utf8" });
  assert.equal(check.status, 0, `Invalid module syntax:\n${check.stderr || check.stdout}`);
} finally {
  fs.rmSync(temp, { force: true });
}
console.log("KASANE particle scene smoke test passed");
