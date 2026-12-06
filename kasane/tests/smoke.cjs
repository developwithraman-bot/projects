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
