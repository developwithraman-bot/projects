import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { createHash } from "node:crypto";

const here = dirname(fileURLToPath(import.meta.url));
const worker = readFileSync(resolve(here, "../worker.js"), "utf8");

function extractHtml(source) {
  const quote = source.indexOf('"', source.indexOf("const html ="));
  const end = source.indexOf(";\nexport default", quote);
  assert.ok(quote > -1 && end > quote, "worker HTML string must remain parseable");
  return JSON.parse(source.slice(quote, end));
}
const html = extractHtml(worker);
const sha16 = (value) => createHash("sha256").update(value, "utf16le").digest("hex");

function styleContent(id) {
  const match = html.match(new RegExp('<style id="' + id + '">([\\s\\S]*?)<\\/style>'));
  assert.ok(match, "missing protected style block: " + id);
  return match[1];
}
function scriptContent(regex, label) {
  const match = html.match(regex);
  assert.ok(match, "missing protected script block: " + label);
  return match[0];
}
const heroMarkup = scriptContent(/<section class="hero" id="kyoHero"[\s\S]*?<\/section>/, "hero markup");
const reactHero = scriptContent(/\/\/ React owns the hero composition[\s\S]*?else root\.render\(h\(KyoHero\)\);/, "React hero");
const liquidHero = scriptContent(/<script type="module">[\s\S]*?<\/script>/, "hero liquid module");

test("protected hero markup matches the pre-portal baseline", () => {
  assert.equal(sha16(heroMarkup), "3097e907ce6a223986268d5f1a5d8ab367d335ea95ee17c97e22d80a900656ec");
});
test("React-owned hero composition matches the pre-portal baseline", () => {
  assert.equal(sha16(reactHero), "4abd7d8a33c44dfe52e7623a84acdd7fe5455324e46ca7f3633bf6513fbffc06");
});
test("hero liquid / thermal shader module matches the pre-portal baseline", () => {
  assert.equal(sha16(liquidHero), "8dcce2d6b68e201e172d9814176a742ae51b390e5231458272b876566dc5df10");
});
test("canonical hero CSS is unchanged", () => {
  assert.equal(sha16(styleContent("kyo-canonical-styles")), "c743bda94d2a1d24a1bfa61b7c7c8700b1d07ea63e593516b87d77a60df3a419");
});
test("KYO identity CSS is unchanged", () => {
  assert.equal(sha16(styleContent("kyo-golden-current-identity")), "9c6130e3fe155361afd9865a1885af037929eb0aede7aa669a8694d766ed895d");
});
test("both portal passages are present and scroll-driven", () => {
  assert.equal((html.match(/data-kyo-portal-sequence=/g) || []).length, 2);
  assert.match(html, /pin,start:"top top"/);
  assert.match(html, /window\.__KYO_PORTAL_SET/);
  assert.match(html, /--portal-progress:\.5/);
});
test("gallery has six distinct frame slots and unique source images", () => {
  const gallery = html.match(/<section class="kyo-gallery-journey"[\s\S]*?<section class="kyo-world kyo-world--final"/)?.[0] || "";
  assert.equal((gallery.match(/class="kyo-gallery-card/g) || []).length, 6);
  const sources = [...gallery.matchAll(/<img src="([^"]+)"/g)].map((item) => item[1]);
  assert.equal(sources.length, 5);
  assert.equal(new Set(sources).size, sources.length);
});
test("gallery rotation is linked to ScrollTrigger progress", () => {
  assert.match(html, /trigger:section,pin:stage,start:"top top",end:"bottom bottom"/);
  assert.match(html, /degrees=-p\*300/);
  assert.match(html, /gallery\.rotation\.y=-progress\*/);
});
test("local image replacement is independent of WebGL and stays on-device", () => {
  assert.match(html, /LOCAL PREVIEW ONLY — YOUR IMAGES ARE NOT UPLOADED/);
  assert.match(html, /URL\.createObjectURL/);
  assert.match(html, /slice\(0,6\)/);
  const uploaderStart = html.indexOf('<script id="kyo-gallery-local-upload">');
  const webglStart = html.indexOf('<script type="module" id="kyo-gallery-three-engine">');
  assert.ok(uploaderStart > -1 && webglStart > -1 && uploaderStart < webglStart,
    "local uploader must initialize before and independently from the WebGL module");
  const uploaderEnd = html.indexOf("</script>", uploaderStart);
  const localHandler = html.slice(uploaderStart, uploaderEnd);
  assert.match(localHandler, /input\.addEventListener\("change"/);
  assert.doesNotMatch(localHandler, /\bfetch\s*\(/);
  assert.doesNotMatch(localHandler, /XMLHttpRequest/);
  assert.match(html, /window\.__KYO_GALLERY_REPLACE_FRAME/);
});
test("CSS fallback and reduced-motion layout exist", () => {
  assert.match(html, /kyo-gallery-fallback/);
  assert.match(html, /@media\(max-width:760px\)/);
  assert.match(html, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(html, /kyo-gallery-stage\{height:auto/);
});
test("Worker health route and HTML response remain present", () => {
  assert.match(worker, /url\.pathname === "\/health"/);
  assert.match(worker, /new Response\(html,/);
  assert.match(worker, /content-type":"text\/html; charset=utf-8/);
});
