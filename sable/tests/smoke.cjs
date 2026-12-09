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
    const result = spawnSync(process.execPath, ["--check", tempFile], { encoding: "utf8" });
    assert.equal(result.status, 0, label + " syntax check failed:\n" + result.stderr + result.stdout);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

const embeddedHtmlMatch = worker.match(/^const HTML = ("(?:\\.|[^"\\])*");/);
assert.ok(embeddedHtmlMatch, "Worker must contain its embedded HTML document");
assert.equal(JSON.parse(embeddedHtmlMatch[1]), html, "Worker must embed the exact canonical index.html");

const scriptTags = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
assert.equal(scriptTags.length, 1, "SABLE must have one page script");
assert.match(scriptTags[0][1], /\btype=["']module["']/i);
checkSyntax(scriptTags[0][2], "page");
checkSyntax(worker, "worker");

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, "HTML element IDs must be unique");

const mediaMatch = worker.match(/^const MEDIA = (\{[^\n]+\});/m);
assert.ok(mediaMatch, "Worker media allowlist must exist");
const media = JSON.parse(mediaMatch[1]);
const runtimeMediaKeys = new Set(["05.webp","06.webp","07.webp","08.webp","09.webp","10.webp","11.webp","20.webp","21.webp","23.webp","24.webp","25.webp","prismatic-portrait.png"]);
for (const key of Object.keys(media)) {
  if (!runtimeMediaKeys.has(key)) {
    assert.ok(html.includes(key), "Allowlisted media is not referenced by the page: " + key);
  }
}

const expectedGalleryPaths = [
  "/media/gallery-01.webp",
  "/media/gallery-03.webp",
  "/media/gallery-04.webp",
  "/media/gallery-05.webp",
  "/media/gallery-06.webp",
  "/media/26.webp",
];
const galleryPathsMatch = scriptTags[0][2].match(/const urls=\[null,([\s\S]*?)\];/);
assert.ok(galleryPathsMatch, "Original six-image gallery manifest must exist");
assert.deepEqual(JSON.parse("[" + galleryPathsMatch[1] + "]"), expectedGalleryPaths,
  "Original gallery selection and order must not change");

const expectedSources = {
  "01.webp": "https://images.unsplash.com/photo-1586425254904-66e1576a340a?auto=format&fit=crop&w=1600&q=85",
  "02.webp": "https://images.unsplash.com/photo-1735991938545-d09348e1da20?auto=format&fit=crop&w=1600&q=85",
  "03.webp": "https://images.unsplash.com/photo-1634514871782-2859f398ec53?auto=format&fit=crop&w=1600&q=85",
  "04.webp": "https://images.unsplash.com/photo-1727201233565-9cc29c58450b?auto=format&fit=crop&w=1600&q=85",
  "05.webp": "https://images.unsplash.com/photo-1597415884155-7bca23f6951d?auto=format&fit=crop&w=1600&q=88",
  "06.webp": "https://images.unsplash.com/photo-1540162703876-cff301d90de6?auto=format&fit=crop&w=1600&q=88",
  "07.webp": "https://images.unsplash.com/photo-1764475552765-9f30797d9728?auto=format&fit=crop&w=1600&q=84",
  "08.webp": "https://images.unsplash.com/photo-1766801848077-31bd1900efcc?auto=format&fit=crop&w=1600&q=84",
  "09.webp": "https://images.unsplash.com/photo-1768064144020-89a77a519dba?auto=format&fit=crop&w=1600&q=84",
  "10.webp": "https://images.unsplash.com/photo-1769117695248-b64a8ddd8f6d?auto=format&fit=crop&w=1600&q=84",
  "11.webp": "https://images.unsplash.com/photo-1774125553858-3f41e84d4e92?auto=format&fit=crop&w=1600&q=84",
  "20.webp": "https://images.unsplash.com/photo-1750056661722-8381f9012079?auto=format&fit=crop&w=1600&q=84",
  "21.webp": "https://images.unsplash.com/photo-1737033991441-ca3904040511?auto=format&fit=crop&w=1600&q=84",
  "26.webp": "https://images.unsplash.com/photo-1701756178757-756b4d824d8c?auto=format&fit=crop&w=1800&q=90",
  "23.webp": "https://cdn.meshy.ai/landing-assets/textures/concrete/fine-pitted-light-concrete/fine-pitted-light-concrete-color.webp",
  "24.webp": "https://cdn.meshy.ai/landing-assets/textures/concrete/fine-pitted-light-concrete/fine-pitted-light-concrete-normal.webp",
  "25.webp": "https://cdn.meshy.ai/landing-assets/textures/concrete/fine-pitted-light-concrete/fine-pitted-light-concrete-roughness.webp",
  "gallery-01.webp": "https://images.unsplash.com/photo-1705171600763-e6a13b818cef?auto=format&fit=crop&w=1800&q=88",
  "gallery-03.webp": "https://images.unsplash.com/photo-1777792405938-04bdd3f47a70?auto=format&fit=crop&w=1800&q=88",
  "gallery-04.webp": "https://images.unsplash.com/photo-1777150388527-6b789faa15e8?auto=format&fit=crop&w=1800&q=88",
  "gallery-05.webp": "https://images.unsplash.com/photo-1759516132222-d9110d5aca6b?auto=format&fit=crop&w=1800&q=88",
  "gallery-06.webp": "https://images.unsplash.com/photo-1755956450955-11d565f19938?auto=format&fit=crop&w=1800&q=88",
  "prismatic-portrait.png": "https://raw.githubusercontent.com/developwithraman-bot/projects/5b98ad67dfbc28de0aab49060b4c4f7bf6adf2de/sable/Prismatic%20Liquid%20Chrome%20Portrait.png",
  "never-still-portrait.png": "https://raw.githubusercontent.com/developwithraman-bot/projects/5b98ad67dfbc28de0aab49060b4c4f7bf6adf2de/sable/ChatGPT%20Image%20Dec%208,%202026,%2005_14_37%20AM.png",
};
assert.deepEqual(media, expectedSources, "SABLE image allowlist must remain pinned to the original source photographs");
assert.equal(new Set(expectedGalleryPaths.map((path) => media[path.split("/").pop()])).size,
  expectedGalleryPaths.length, "Every gallery plate must resolve to a distinct original photograph");
assert.doesNotMatch(JSON.stringify(media), /shopify|squarespace|wixstatic|lummi/i,
  "Replacement image providers must not silently re-enter the media manifest");

assert.doesNotMatch(html, /saturate\(/i, "CSS must never restore colour saturation to SABLE photographs");
assert.match(html, /filter:grayscale\(1\)/, "Fallback and editorial photographs must remain monochrome");
assert.match(scriptTags[0][2], /float lum=dot\(src,vec3\(\.2126,\.7152,\.0722\)\)/,
  "Hero shader must convert source photographs to luminance");
assert.match(scriptTags[0][2], /data\[i\]=data\[i\+1\]=data\[i\+2\]=y;/,
  "Gallery textures must be converted to grayscale pixels before GPU upload");
assert.match(scriptTags[0][2], /color=vec3\(luminance\);/,
  "Optical warp must output monochrome pixels rather than blending back source colour");

assert.ok(fs.existsSync(path.join(projectRoot, "media", "never-still-portrait.png")),
  "The original local portrait asset must exist");
assert.doesNotMatch(scriptTags[0][2], /\bdebugger\b/, "Remove debugger statements");
assert.doesNotMatch(scriptTags[0][2], /console\.log\s*\(/, "Remove debug logging");
assert.match(worker, /s-maxage=604800/, "Media responses must retain edge caching");
assert.match(worker, /version:"6\.2\.0"/, "Worker health version must identify the monochrome release");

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
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), { ok: true, service: "sable", version: "6.2.0" });

      response = await sableWorker.fetch(new Request(base + "/"), {});
      assert.equal(response.status, 200);
      assert.equal(await response.text(), html, "Worker homepage must serve canonical index.html");
      assert.match(response.headers.get("content-type") || "", /^text\/html/i);
      assert.match(response.headers.get("content-security-policy") || "", /frame-ancestors 'none'/);
      assert.equal(response.headers.get("x-frame-options"), "DENY");
      assert.equal(response.headers.get("x-content-type-options"), "nosniff");
      assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
      assert.match(response.headers.get("permissions-policy") || "", /camera=\(\)/);
      assert.match(response.headers.get("cache-control") || "", /no-store/);

      response = await sableWorker.fetch(new Request(base + "/index.html", { method: "HEAD" }), {});
      assert.equal(response.status, 200);
      assert.equal(await response.text(), "");

      response = await sableWorker.fetch(new Request(base + "/not-found"), {});
      assert.equal(response.status, 404);
      response = await sableWorker.fetch(new Request(base + "/", { method: "POST" }), {});
      assert.equal(response.status, 405);
      assert.equal(response.headers.get("allow"), "GET, HEAD");

      const beforeMedia = upstreamCalls;
      response = await sableWorker.fetch(new Request(base + "/media/not-allowlisted.webp"), {});
      assert.equal(response.status, 404);
      assert.equal(upstreamCalls, beforeMedia, "Unlisted media must never reach upstream");

      for (const asset of Object.keys(media)) {
        response = await sableWorker.fetch(new Request(base + "/media/" + encodeURIComponent(asset)), {});
        assert.equal(response.status, 200, "Original media route must resolve: " + asset);
        assert.match(response.headers.get("cache-control") || "", /s-maxage=604800/);
        assert.equal(response.headers.get("x-content-type-options"), "nosniff");
      }

      response = await sableWorker.fetch(new Request(base + "/media/01.webp", { method: "HEAD" }), {});
      assert.equal(response.status, 200);
      assert.equal(await response.text(), "");

      global.fetch = async () => { throw new Error("simulated upstream outage"); };
      response = await sableWorker.fetch(new Request(base + "/media/01.webp"), {});
      assert.equal(response.status, 502, "Upstream failures must fail closed");
    } finally {
      global.fetch = originalFetch;
    }
  } finally {
    fs.rmSync(runtimeFile, { force: true });
  }
}

runWorkerRuntimeChecks().then(() => {
  console.log("SABLE checks passed: source parity, syntax, original image lock, monochrome rendering, and Worker runtime.");
}).catch((error) => {
  console.error("SABLE Worker runtime checks failed:", error);
  process.exitCode = 1;
});
