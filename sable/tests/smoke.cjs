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
for (const key of Object.keys(media)) {
  assert.ok(html.includes(key), "Allowlisted media is not referenced by the page: " + key);
}

const expectedMedia = {
  "01.webp": "https://images.unsplash.com/photo-1755796594130-d25977e4951b?auto=format&fit=crop&w=1800&q=88",
  "02.webp": "https://images.unsplash.com/photo-1735991938545-d09348e1da20?auto=format&fit=crop&w=1600&q=85",
  "03.webp": "https://images.unsplash.com/photo-1634514871782-2859f398ec53?auto=format&fit=crop&w=1600&q=85",
  "04.webp": "https://images.unsplash.com/photo-1727201233565-9cc29c58450b?auto=format&fit=crop&w=1600&q=85",
  "26.webp": "https://assets.lummi.ai/assets/QmQzTBXmUDQkZ4WpQTKv5Hvmw5yEFLJnriXQe1oFTrhXqR?auto=format&w=1500",
  "gallery-01.webp": "https://cdn.shopify.com/s/files/1/0084/1845/9705/files/M-KAE_21_03_20252892_LOWRES_cede2388-ac5a-466b-9247-f847f9a92861.jpg?v=1743407185&width=1800",
  "gallery-03.webp": "https://images.squarespace-cdn.com/content/v1/57a03fe38419c284aee921dc/1477247636046-3C2WICNWASULD6ZUE2DD/thismintymoment_DSC01356_b3.jpg",
  "gallery-04.webp": "https://images.squarespace-cdn.com/content/v1/5b0aed1f266c07fe673093c2/1613555683132-KCGWTLS4RIIDF0J936UJ/Dialogue%2B11.jpg",
  "gallery-05.webp": "https://static.wixstatic.com/media/d1618d_2d9cf594667644e89f3fe8f097276aa7~mv2.jpg/v1/fill/w_1800%2Ch_1800%2Cq_90%2Cenc_avif%2Cquality_auto/d1618d_2d9cf594667644e89f3fe8f097276aa7~mv2.jpg",
  "gallery-06.webp": "https://cdn.shopify.com/s/files/1/0254/1964/4990/t/10/assets/d99dc4306141--SpeciaFeature-Spring-colored-items-260224-25-03-a72865.jpg?v=1773395103",
  "never-still-portrait.png": "https://raw.githubusercontent.com/developwithraman-bot/projects/45ac4f989abdd77f65fd06eecbbfc6349d3058df/sable/media/never-still-portrait.png",
};
assert.deepEqual(media, expectedMedia, "SABLE must stay pinned to the older pre-replacement image library");

const source = scriptTags[0][2];
const heroShader = source.match(/const fragmentShader="([^"]+)";/)?.[1] || "";
assert.match(heroShader, /vec3 color=clamp\(\(src-vec3\(\.46\)\)\*1\.08\+vec3\(\.46\),0\.0,1\.0\)/,
  "Hero shader must retain the original colour treatment");
assert.doesNotMatch(heroShader, /luminance|grayscale|mono/i, "Hero shader must not convert photographs to monochrome");

assert.match(source, /function monoTexture\(source\)\s*\{[\s\S]*?source\.colorSpace=THREE\.SRGBColorSpace;[\s\S]*?return source;/,
  "Gallery textures must retain their original colour pixels");
const textureFunction = source.match(/function monoTexture\(source\)\s*\{([^}]*)\}/)?.[1] || "";
assert.doesNotMatch(textureFunction, /getImageData|CanvasTexture|data\[i\]/,
  "Gallery image data must not be rewritten to grayscale");

const warpStart = source.indexOf("const fragment=\`uniform sampler2D uMap;uniform vec2 uPointer");
const warpEnd = source.indexOf("\`;", warpStart) + 2;
assert.ok(warpStart >= 0 && warpEnd > 1, "Optical warp shader must exist");
const warpShader = source.slice(warpStart, warpEnd);
assert.ok(warpShader.includes("float lens=exp(-dot(delta,delta)*18.0);"), "Warp must use a smooth, non-oscillating lens field");
assert.ok(warpShader.includes("vec2 offset=radial*lens*energy*uWarpStrength*.035;"), "Warp displacement must remain smooth and radial");
assert.ok(warpShader.includes("vec3 color=texture2D(uMap,warped).rgb;"), "Warp must sample the original colour image");
assert.ok(warpShader.includes("gl_FragColor=vec4(color,1.0)"), "Warp must output the original colour image");
assert.ok(!["sin(","cos(","waveHighlight","lateralDisplacement","secondary","primary"].some(token => warpShader.includes(token)),
  "Warp must not generate ripple bands, streaks, or line artifacts");

assert.doesNotMatch(html, /grayscale\(1\)/i, "No SABLE photograph may be forcibly converted to grayscale");
assert.match(html, /filter:saturate\(1\.12\) contrast\(1\.04\) brightness\(\.88\)/,
  "Original faded editorial lighting treatment must be retained");
assert.match(html, /\.material-crosshair\{display:none!important;/,
  "Warp must not draw a crosshair ring or line overlay");
assert.match(html, /\.material-crosshair:before,\.material-crosshair:after\{display:none!important\}/,
  "Warp crosshair pseudo-element lines must remain disabled");

assert.ok(fs.existsSync(path.join(projectRoot, "media", "never-still-portrait.png")),
  "The original local portrait asset must exist");
assert.doesNotMatch(source, /\bdebugger\b/, "Remove debugger statements");
assert.doesNotMatch(source, /console\.log\s*\(/, "Remove debug logging");
assert.match(worker, /s-maxage=604800/, "Media responses must retain edge caching");
assert.match(worker, /version:"6\.4\.0"/, "Worker health version must identify the restored image release");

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
      assert.deepEqual(await response.json(), { ok: true, service: "sable", version: "6.4.0" });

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
  console.log("SABLE checks passed: original older image lock, colour warp, faded lighting, no line overlay, source parity, and Worker runtime.");
}).catch((error) => {
  console.error("SABLE Worker runtime checks failed:", error);
  process.exitCode = 1;
});
