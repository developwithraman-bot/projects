"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const worker = fs.readFileSync(path.join(root, "worker.js"), "utf8");
function checkSyntax(source, label) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sable-check-"));
  const file = path.join(dir, label + ".mjs");
  try {
    fs.writeFileSync(file, source, "utf8");
    const result = require("node:child_process").spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
    assert.equal(result.status, 0, label + " syntax check failed:\n" + result.stderr + result.stdout);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
const embedded = worker.match(/^const HTML = ("(?:\\.|[^"\\])*");/m);
assert.ok(embedded, "Worker must contain its embedded HTML");
assert.equal(JSON.parse(embedded[1]), html, "Worker and canonical HTML must be byte-for-byte synchronized");
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
assert.equal(scripts.length, 1, "Expected one page script");
assert.match(scripts[0][1], /\btype=["']module["']/i);
checkSyntax(scripts[0][2], "page");
checkSyntax(worker, "worker");
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]);
assert.equal(new Set(ids).size, ids.length, "HTML IDs must be unique");
const mediaMatch = worker.match(/^const MEDIA = (\{[^\n]+\});/m);
assert.ok(mediaMatch, "Worker media allowlist must exist");
const media = JSON.parse(mediaMatch[1]);
const requiredMedia = [
  "01.webp", "02.webp", "03.webp", "04.webp", "26.webp",
  "gallery-01.webp", "gallery-03.webp", "gallery-04.webp",
  "gallery-05.webp", "gallery-06.webp", "never-still-portrait.webp"
];
for (const key of requiredMedia) {
  assert.ok(media[key], "Monochrome SABLE media must be allowlisted: " + key);
  assert.ok(html.includes(key), "Monochrome SABLE media must be referenced: " + key);
}
const heroPathMatch = html.match(/const paths=(\[[^\]]+\])/);
assert.ok(heroPathMatch, "Hero reel image sequence must exist");
assert.deepEqual(JSON.parse(heroPathMatch[1]), ["/media/02.webp?v=6.6.2", "/media/01.webp?v=6.6.2", "/media/03.webp?v=6.6.2", "/media/04.webp?v=6.6.2"], "The former second hero image must lead the reel");
assert.match(html, /<title>SABLE — A Visual Field Guide<\/title>/);
assert.match(html, /duration:2\.42/, "Logo lockup must retain its original travel duration");
assert.ok(html.includes('duration:.68,ease:"power3.out"},2.38)'), "Hero imagery must begin revealing at 2.38s and finish in 0.68s");
assert.ok(html.includes("const sceneProgress=progress;"), "The first scroll must move the hero immediately");
assert.ok(html.includes("lerp: siteCoarsePointer ? .36 : .32"), "Scroll interpolation must respond faster");
assert.ok(html.includes("wheelMultiplier: 1.12"), "Wheel input must be more responsive");
assert.ok(html.includes("height:620vh!important"), "Desktop gallery runway must be shorter");
assert.ok(html.includes("height:520vh!important"), "Mobile gallery runway must be shorter");
assert.ok(html.includes("syncTouch: false"), "Native touch scrolling must avoid Lenis touch interpolation");
assert.ok(html.includes("coarse?10000:20000"), "Particle workload must be bounded on both device classes");
assert.ok(html.includes("mobile?1000/45:1000/60"), "Hero rendering must be frame-budgeted");
assert.ok(html.includes("coarse?1000/45:1000/60"), "Gallery and particle rendering must be frame-budgeted");
assert.ok(html.includes("coarse?.58:.82"), "WebGL pixel ratio must be GPU-budgeted");
assert.ok(html.includes("antialias:false"), "WebGL antialiasing must be disabled for performance");
assert.ok(html.includes("if(focusActive)closeArtwork();"), "Artwork focus must release on scroll");
assert.match(html, /never-still-portrait\.webp/);
assert.match(html, /alt="Monochrome architectural study"/, "Hero image must be non-human architecture");
assert.ok(Object.entries(media).filter(([key]) => key !== "never-still-portrait.png").every(([,url]) => url.startsWith("https://images.unsplash.com/") && url.includes("sat=-100")), "Gallery media must remain monochrome Unsplash sources; the warp portrait is the sole colour exception");
assert.equal(new Set(Object.values(media)).size, Object.keys(media).length, "Every image slot must use a distinct source");
assert.doesNotMatch(html, /HUMAN FORM|HUMAN TRACE|A face|lone visitor|solitary figure|body leaves/i, "No human-photo subject matter or human portrait copy may remain");
assert.match(html, /THE GEOMETRY OF LIGHT/);
assert.match(html, /THE OPEN HORIZON/);
assert.equal(new Set(Object.values(media)).size, Object.keys(media).length, "Every photo slot must use a distinct source image");
assert.ok(html.includes("mix(color,vec3(luminance),0.0)"), "Warp must preserve the original portrait colour");
assert.doesNotMatch(html, /OBSCURA/i, "The page must retain SABLE identity");
assert.ok(html.includes("never-still-portrait.png"), "The original portrait must be used by the warp study");
assert.doesNotMatch(scripts[0][2], /\bdebugger\b/);
assert.match(worker, /version:"6\.6\.1"/);
assert.match(worker, /s-maxage=604800/);
assert.match(worker, /frame-ancestors 'none'/);
assert.match(worker, /"x-frame-options":"DENY"/);
async function runRuntimeChecks() {
  const runtimeFile = path.join(root, ".sable-worker-runtime-check.mjs");
  fs.copyFileSync(path.join(root, "worker.js"), runtimeFile);
  try {
    const { default: app } = await import(pathToFileURL(runtimeFile).href);
    const originalFetch = global.fetch;
    let upstreamCalls = 0;
    global.fetch = async (_input, init = {}) => {
      upstreamCalls += 1;
      assert.ok(["GET", "HEAD"].includes(init.method), "Only GET and HEAD may reach media upstream");
      return new Response(init.method === "HEAD" ? null : "mock-image", {
        status: 200, headers: { "content-type": "image/webp" }
      });
    };
    try {
      const base = "https://sable.ramans.workers.dev";
      let response = await app.fetch(new Request(base + "/healthz"), {});
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), { ok: true, service: "sable", version: "6.6.2" });
      response = await app.fetch(new Request(base + "/"), {});
      assert.equal(response.status, 200);
      assert.equal(await response.text(), html);
      assert.match(response.headers.get("content-type") || "", /^text\/html/i);
      assert.match(response.headers.get("content-security-policy") || "", /frame-ancestors 'none'/);
      assert.equal(response.headers.get("x-frame-options"), "DENY");
      assert.equal(response.headers.get("x-content-type-options"), "nosniff");
      assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
      response = await app.fetch(new Request(base + "/index.html", { method: "HEAD" }), {});
      assert.equal(response.status, 200);
      assert.equal(await response.text(), "");
      response = await app.fetch(new Request(base + "/not-found"), {});
      assert.equal(response.status, 404);
      response = await app.fetch(new Request(base + "/", { method: "POST" }), {});
      assert.equal(response.status, 405);
      assert.equal(response.headers.get("allow"), "GET, HEAD");
      const before = upstreamCalls;
      response = await app.fetch(new Request(base + "/media/not-allowlisted.webp"), {});
      assert.equal(response.status, 404);
      assert.equal(upstreamCalls, before, "Unlisted media must not reach upstream");
      for (const key of Object.keys(media)) {
        response = await app.fetch(new Request(base + "/media/" + encodeURIComponent(key)), {});
        assert.equal(response.status, 200, "Media route failed: " + key);
        assert.match(response.headers.get("cache-control") || "", /s-maxage=604800/);
        assert.equal(response.headers.get("x-content-type-options"), "nosniff");
      }
      response = await app.fetch(new Request(base + "/media/01.webp", { method: "HEAD" }), {});
      assert.equal(response.status, 200);
      assert.equal(await response.text(), "");
      global.fetch = async () => { throw new Error("simulated upstream outage"); };
      response = await app.fetch(new Request(base + "/media/01.webp"), {});
      assert.equal(response.status, 502);
    } finally {
      global.fetch = originalFetch;
    }
  } finally {
    fs.rmSync(runtimeFile, { force: true });
  }
}
runRuntimeChecks().then(() => {
  console.log("SABLE 6.6.2 checks passed: original-colour warp portrait, gallery media, source parity, syntax, CSP, caching, and Worker runtime.");
}).catch((error) => {
  console.error("SABLE runtime checks failed:", error);
  process.exitCode = 1;
});
