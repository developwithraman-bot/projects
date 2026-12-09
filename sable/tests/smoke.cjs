"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const projectRoot = path.resolve(__dirname, "..");
const htmlPath = path.join(projectRoot, "index.html");
const workerPath = path.join(projectRoot, "worker.js");
const html = fs.readFileSync(htmlPath, "utf8");
const worker = fs.readFileSync(workerPath, "utf8");

function checkSyntax(source, label) {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "sable-check-"));
  const tempFile = path.join(tempDir, label + ".mjs");

  try {
    fs.writeFileSync(tempFile, source, "utf8");
    const result = spawnSync(process.execPath, ["--check", tempFile], {
      encoding: "utf8",
    });
    assert.equal(
      result.status,
      0,
      label + " syntax check failed:\n" + result.stderr + result.stdout
    );
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

const embeddedHtmlMatch = worker.match(/^const HTML = ("(?:\\.|[^"\\])*");/);
assert.ok(embeddedHtmlMatch, "Worker must contain its embedded HTML document");
assert.equal(
  JSON.parse(embeddedHtmlMatch[1]),
  html,
  "worker.js must embed the exact canonical index.html source"
);

const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
assert.equal(scriptTags.length, 1, "SABLE should have one page script");
assert.match(scriptTags[0][1], /\btype=["']module["']/i);
checkSyntax(scriptTags[0][2], "page");
checkSyntax(worker, "worker");

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, "HTML element IDs must be unique");

const mediaMatch = worker.match(/^const MEDIA = (\{[^\n]+\});/m);
assert.ok(mediaMatch, "Worker media allowlist must exist");
const media = JSON.parse(mediaMatch[1]);
for (const key of Object.keys(media)) {
  assert.ok(html.includes(key), "Allowlisted media is not referenced by the page: " + key);
}

/* Lock the original SABLE photographic selection. Never substitute, reorder, or duplicate gallery plates. */
const expectedGalleryPaths = [
  "/media/gallery-01.webp",
  "/media/gallery-03.webp",
  "/media/gallery-04.webp",
  "/media/gallery-05.webp",
  "/media/gallery-06.webp",
  "/media/26.webp",
];
const galleryPathsMatch = scriptTags[0][2].match(/const urls=\[null,([\\s\\S]*?)\];/);
assert.ok(galleryPathsMatch, "Original six-image SABLE gallery manifest must exist");
const galleryPaths = JSON.parse("[" + galleryPathsMatch[1] + "]");
assert.deepEqual(
  galleryPaths,
  expectedGalleryPaths,
  "SABLE gallery image selection/order must remain the original six photographs"
);
const expectedGallerySources = {
  "gallery-01.webp": "https://cdn.shopify.com/s/files/1/0084/1845/9705/files/M-KAE_21_03_20252892_LOWRES_cede2388-ac5a-466b-9247-f847f9a92861.jpg?v=1743407185&width=1800",
  "gallery-03.webp": "https://images.squarespace-cdn.com/content/v1/57a03fe38419c284aee921dc/1477247636046-3C2WICNWASULD6ZUE2DD/thismintymoment_DSC01356_b3.jpg",
  "gallery-04.webp": "https://images.squarespace-cdn.com/content/v1/5b0aed1f266c07fe673093c2/1613555683132-KCGWTLS4RIIDF0J936UJ/Dialogue%2B11.jpg",
  "gallery-05.webp": "https://static.wixstatic.com/media/d1618d_2d9cf594667644e89f3fe8f097276aa7~mv2.jpg/v1/fill/w_1800%2Ch_1800%2Cq_90%2Cenc_avif%2Cquality_auto/d1618d_2d9cf594667644e89f3fe8f097276aa7~mv2.jpg",
  "gallery-06.webp": "https://cdn.shopify.com/s/files/1/0254/1964/4990/t/10/assets/d99dc4306141--SpeciaFeature-Spring-colored-items-260224-25-03-a72865.jpg?v=1773395103",
  "26.webp": "https://assets.lummi.ai/assets/QmQzTBXmUDQkZ4WpQTKv5Hvmw5yEFLJnriXQe1oFTrhXqR?auto=format&w=1500",
};
for (const [filename, source] of Object.entries(expectedGallerySources)) {
  assert.equal(media[filename], source, "Original SABLE photo source changed: " + filename);
}
assert.equal(
  new Set(Object.values(expectedGallerySources)).size,
  expectedGalleryPaths.length,
  "Each original SABLE gallery plate must resolve to a distinct source image"
);
assert.ok(
  fs.existsSync(path.join(projectRoot, "media", "never-still-portrait.png")),
  "The local portrait asset must exist"
);

assert.doesNotMatch(scriptTags[0][2], /\bdebugger\b/, "Remove debugger statements");
assert.doesNotMatch(scriptTags[0][2], /console\.log\s*\(/, "Remove debug logging");


assert.match(html, /class="skip-link" href="#portal"/, "Provide a keyboard skip link to the exhibition");
assert.match(html, /class="exhibition-jump" href="#portal"/, "Provide direct exhibition navigation");
assert.match(html, /id="gallery-detail-close" type="button"/, "Artwork details need an explicit close control");
assert.match(html, /<canvas id="portal-canvas" tabindex="0"/, "The runway canvas must be keyboard focusable");
assert.match(html, /role="dialog" aria-modal="true"/, "Artwork detail must expose dialog semantics");
assert.match(scriptTags[0][2], /const preloadObserver=new IntersectionObserver/, "GPU scenes should preload before entry");
assert.match(scriptTags[0][2], /const visibilityObserver=new IntersectionObserver/, "GPU render loops need a separate viewport visibility gate");
assert.match(scriptTags[0][2], /visibilityObserver\.observe\(stage\)/, "Runway rendering must use strict viewport visibility");
assert.match(scriptTags[0][2], /assetsReady=false/, "Runway must gate rendering until all assets and shaders are ready");
assert.match(scriptTags[0][2], /rootMargin:"1400px 0px"/, "Runway initialization must begin well before viewport entry");
assert.match(scriptTags[0][2], /Promise\.all\(urls\.slice\(1\)\.map\(async\(url,index\)=>/, "Runway artwork must load as a batch instead of mounting one-by-one");
assert.match(scriptTags[0][2], /renderer\.compileAsync\(scene,camera\)/, "Runway shaders must be compiled before the visible transition");
assert.match(scriptTags[0][2], /renderer\.initTexture\?\.\(texture\)/, "Runway textures must be uploaded before entering the visible transition");
assert.match(scriptTags[0][2], /Lock the complete lighting topology before artwork materials are compiled/, "Gallery lighting topology must be stable before shader compilation");
assert.match(scriptTags[0][2], /else\{active=false;impulse=0;velocity\.set\(0,0\);host\.classList\.remove\("lens-active"\);stop\(\);\}/, "Optical warp must stop residual interaction rendering after leaving view");
assert.match(scriptTags[0][2], /visibilityObserver\.observe\(host\)/, "Material rendering must use strict viewport visibility");
assert.match(scriptTags[0][2], /experience\.clientWidth\),h=Math\.max\(1,experience\.clientHeight\)/, "Hero camera must size to the actual mobile visual stage");
assert.match(scriptTags[0][2], /new ResizeObserver\(refresh\)/, "Responsive containers must trigger coalesced renderer resizes");
assert.match(scriptTags[0][2], /window\.visualViewport\?\.addEventListener\("resize",refresh/, "Mobile browser chrome changes must refresh viewport-dependent scenes");
assert.match(scriptTags[0][2], /window\.addEventListener\("orientationchange",refresh/, "Device rotation must refresh all scene cameras and scroll triggers");
assert.match(scriptTags[0][2], /canvas\.addEventListener\("webglcontextlost"/, "Hero and gallery canvases must stop safely on WebGL context loss");
assert.match(scriptTags[0][2], /materialCanvas\.addEventListener\("webglcontextlost"/, "Optical study must recover from mobile GPU context loss");
assert.match(scriptTags[0][2], /materialCanvas\.addEventListener\("pointercancel"/, "Optical touch cancellation must clear lingering impulse state");
assert.match(scriptTags[0][2], /FOUR-FRAME REEL \/ REALTIME 3D/, "Hero renderer status must recover after WebGL restoration");
assert.match(scriptTags[0][2], /stage\.addEventListener\("pointercancel"/, "Touch cancellation must clear ending particle interaction state");
assert.match(html, /sable-mobile-landscape/, "Short landscape phones must use viewport-sized gallery sections");
assert.match(html, /min-height:100dvh/, "Landscape gallery must not overflow short mobile viewports");
assert.match(worker, /s-maxage=604800/, "Media responses should retain edge caching");
assert.match(html, /id="gallery-intro-title"/, "Gallery introduction title must have a stable target");
assert.match(html, /id="gallery-intro-particles"/, "Gallery introduction needs its own particle canvas");
assert.match(scriptTags[0][2], /function initGalleryIntroParticles\(\)/, "Gallery title particles must initialize independently");
assert.match(scriptTags[0][2], /introParticleField\?\.draw\(progress\)/, "Gallery intro particles must be scroll-mapped");
assert.match(scriptTags[0][2], /const label="THE PHOTOGRAPHIC RUNWAY"/, "Particle text must retain its exact gallery introduction");
assert.match(scriptTags[0][2], /const expansion=1\+Math\.pow\(clamp\(\(t-\.18\)\/\.64,0,1\),1\.28\)\*5\.8/, "Gallery intro particles must expand dramatically after resolving");
assert.match(scriptTags[0][2], /const fade=1-smoothstep\(\.76,1,t\)/, "Gallery intro particles must fade after expansion");
assert.match(scriptTags[0][2], /const finalFallback=!finalHit&&progress>=\.92/, "Final gallery plate fallback must remain inspectable at the end of the runway");
assert.match(scriptTags[0][2], /points\.scale\.setScalar\(currentZoom\)/, "Closing NOTHING particles must retain their compact scale");
assert.doesNotMatch(scriptTags[0][2], /const cinematicScale=/, "Do not scale the closing NOTHING particles beyond their compact state");
assert.match(scriptTags[0][2], /const expansion=1\+Math\.pow\(clamp\(\(t-\.18\)\/\.64,0,1\),1\.28\)\*5\.8/, "Gallery intro particles must expand dramatically after resolving");
assert.match(scriptTags[0][2], /const fade=1-smoothstep\(\.76,1,t\)/, "Gallery intro particles must fade after expansion");
assert.match(scriptTags[0][2], /const finalFallback=!finalHit&&progress>=\.92/, "Final gallery plate must remain inspectable at the end of the runway");
assert.match(scriptTags[0][2], /points\.scale\.setScalar\(currentZoom\)/, "Closing NOTHING particles must retain their compact scale");
assert.doesNotMatch(scriptTags[0][2], /const cinematicScale=/, "Do not scale the closing NOTHING particles beyond their compact state");
assert.match(scriptTags[0][2], /window\.sableEndingSetProgress\?\.\(value\)/, "Closing NOTHING scene scroll mapping must remain intact");

console.log("SABLE checks passed: source parity, JavaScript syntax, unique IDs, and media assets.");

assert.match(scriptTags[0][2], /scrub:true,invalidateOnRefresh:true/, "Scroll-linked typography must not add a second delayed scrub layer on top of Lenis");
assert.match(scriptTags[0][2], /lerp: siteCoarsePointer \? \.22 : \.24/, "Lenis must respond without excessive smoothing lag");
assert.match(scriptTags[0][2], /const finalHit=finalPlate&&progress>=\.88\?raycaster\.intersectObject\(finalPlate,false\)\[0\]:null/, "The final artwork must be raycast directly before competing gallery surfaces");
assert.match(scriptTags[0][2], /const selected=finalHit\?\.object\|\|\(progress>=\.92\?\(finalFallback\|\|hit\?\.object\):hit\?\.object\)/, "Final plate inspection must prioritize the final artwork hit");


/* Exercise the actual Worker fetch handler with deterministic upstream media responses. */
async function runWorkerRuntimeChecks() {
  const { pathToFileURL } = require("node:url");
  const runtimeFile = path.join(projectRoot, ".sable-worker-runtime-check.mjs");
  fs.copyFileSync(workerPath, runtimeFile);

  try {
    const { default: sableWorker } = await import(pathToFileURL(runtimeFile).href);
    const originalFetch = global.fetch;
    let upstreamCalls = 0;
    global.fetch = async (input, init = {}) => {
      upstreamCalls += 1;
      assert.match(String(input), /^https:\/\//, "Media upstream must use HTTPS");
      assert.ok(["GET", "HEAD"].includes(init.method), "Only GET and HEAD may reach media upstream");
      return new Response(init.method === "HEAD" ? null : "mock-image", {
        status: 200,
        headers: { "content-type": "image/webp" },
      });
    };

    try {
      const base = "https://sable.ramans.workers.dev";
      let response = await sableWorker.fetch(new Request(base + "/healthz"), {});
      assert.equal(response.status, 200, "Health endpoint must return 200");
      assert.deepEqual(await response.json(), { ok: true, service: "sable", version: "6.1.0" });

      response = await sableWorker.fetch(new Request(base + "/"), {});
      assert.equal(response.status, 200, "Homepage must return 200");
      assert.equal(await response.text(), html, "Homepage must serve canonical HTML");
      assert.match(response.headers.get("content-type") || "", /^text\/html/i);
      assert.match(response.headers.get("content-security-policy") || "", /frame-ancestors 'none'/);
      assert.equal(response.headers.get("x-frame-options"), "DENY");
      assert.equal(response.headers.get("x-content-type-options"), "nosniff");
      assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
      assert.match(response.headers.get("permissions-policy") || "", /camera=\(\)/);
      assert.match(response.headers.get("cache-control") || "", /no-store/);

      response = await sableWorker.fetch(new Request(base + "/index.html", { method: "HEAD" }), {});
      assert.equal(response.status, 200, "HEAD homepage must return 200");
      assert.equal(await response.text(), "", "HEAD homepage must not return a body");

      response = await sableWorker.fetch(new Request(base + "/not-found"), {});
      assert.equal(response.status, 404, "Unknown paths must return 404");

      response = await sableWorker.fetch(new Request(base + "/", { method: "POST" }), {});
      assert.equal(response.status, 405, "Unsupported methods must return 405");
      assert.equal(response.headers.get("allow"), "GET, HEAD");

      const beforeMedia = upstreamCalls;
      response = await sableWorker.fetch(new Request(base + "/media/not-allowlisted.webp"), {});
      assert.equal(response.status, 404, "Unlisted media must be rejected");
      assert.equal(upstreamCalls, beforeMedia, "Unlisted media must never reach upstream");

      response = await sableWorker.fetch(new Request(base + "/media/01.webp"), {});
      assert.equal(response.status, 200, "Allowlisted media must return 200");
      assert.equal(await response.text(), "mock-image");
      assert.equal(response.headers.get("content-type"), "image/webp");
      assert.match(response.headers.get("cache-control") || "", /s-maxage=604800/);
      assert.equal(response.headers.get("x-content-type-options"), "nosniff");

      response = await sableWorker.fetch(new Request(base + "/media/01.webp", { method: "HEAD" }), {});
      assert.equal(response.status, 200, "HEAD media must return 200");
      assert.equal(await response.text(), "", "HEAD media must not return a body");

      global.fetch = async () => { throw new Error("simulated upstream outage"); };
      response = await sableWorker.fetch(new Request(base + "/media/01.webp"), {});
      assert.equal(response.status, 502, "Upstream media failure must return 502");
    } finally {
      global.fetch = originalFetch;
    }
  } finally {
    fs.rmSync(runtimeFile, { force: true });
  }
}

runWorkerRuntimeChecks().catch((error) => {
  console.error("SABLE Worker runtime checks failed:", error);
  process.exitCode = 1;
});
