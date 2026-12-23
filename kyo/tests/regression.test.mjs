import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { createHash } from "node:crypto";
const here = dirname(fileURLToPath(import.meta.url));
const worker = readFileSync(resolve(here, "../worker.js"), "utf8");
const quote = worker.indexOf('"', worker.indexOf("const html ="));
const end = worker.indexOf(";\nexport default", quote);
assert.ok(quote > -1 && end > quote, "Worker HTML string must remain parseable");
const html = JSON.parse(worker.slice(quote, end));
const sha16 = value => createHash("sha256").update(value, "utf16le").digest("hex");
const get = regex => html.match(regex)?.[0] || "";
const styleContent = id => {
  const match = html.match(new RegExp('<style id="' + id + '">([\\s\\S]*?)<\\/style>'));
  assert.ok(match, "missing protected style block: " + id);
  return match[1];
};
const heroMarkup = get(/<section class="hero" id="kyoHero"[\s\S]*?<\/section>/);
const reactHero = get(/\/\/ React owns the hero composition[\s\S]*?else root\.render\(h\(KyoHero\)\);/);
const liquidHero = get(/<script type="module">[\s\S]*?<\/script>/);
test("protected hero markup matches its baseline", () => assert.equal(sha16(heroMarkup), "3097e907ce6a223986268d5f1a5d8ab367d335ea95ee17c97e22d80a900656ec"));
test("React hero composition matches its baseline", () => assert.equal(sha16(reactHero), "4abd7d8a33c44dfe52e7623a84acdd7fe5455324e46ca7f3633bf6513fbffc06"));
test("hero liquid and thermal shader module matches its baseline", () => assert.equal(sha16(liquidHero), "8dcce2d6b68e201e172d9814176a742ae51b390e5231458272b876566dc5df10"));
test("canonical hero CSS matches its baseline", () => assert.equal(sha16(styleContent("kyo-canonical-styles")), "c743bda94d2a1d24a1bfa61b7c7c8700b1d07ea63e593516b87d77a60df3a419"));
test("KYO identity CSS matches its baseline", () => assert.equal(sha16(styleContent("kyo-golden-current-identity")), "9c6130e3fe155361afd9865a1885af037929eb0aede7aa669a8694d766ed895d"));
test("one carousel is the only section after the protected hero", () => {
  assert.equal((html.match(/<section\b/g) || []).length, 2);
  assert.equal((html.match(/id="kyo-image-carousel"/g) || []).length, 1);
  assert.equal((html.match(/class="kyo-carousel-slide"/g) || []).length, 5);
});
test("carousel controls, counter, keyboard and drag/swipe handlers exist", () => {
  for (const marker of ['id="kyo-carousel-prev"','id="kyo-carousel-next"','id="kyo-carousel-status"','event.key==="ArrowLeft"','event.key==="ArrowRight"','addEventListener("touchstart"','addEventListener("pointerdown"'])
    assert.ok(html.includes(marker), "missing carousel feature: " + marker);
});
test("carousel source image URLs are unique and limited to five slides", () => {
  const section = get(/<section id="kyo-image-carousel"[\s\S]*?<\/section>/);
  const urls = [...section.matchAll(/<img src="([^"]+)"/g)].map(m => m[1]);
  assert.equal(urls.length, 5);
  assert.equal(new Set(urls).size, 5);
});
test("portal, cylinder gallery and scroll pin systems are removed", () => {
  assert.doesNotMatch(html, /kyo-portal|kyo-gallery|ScrollTrigger\.create|pin:stage/);
  assert.doesNotMatch(html, /id="kyo-portal-canvas"|id="kyo-gallery-canvas"/);
});
test("carousel has mobile and reduced-motion styles", () => {
  assert.match(html, /@media\(max-width:760px\)/);
  assert.match(html, /@media\(prefers-reduced-motion:reduce\)/);
});
test("carousel JavaScript parses independently", () => {
  const match = html.match(/<script id="kyo-simple-carousel-engine">([\s\S]*?)<\/script>/);
  assert.ok(match, "carousel engine not found");
  assert.doesNotThrow(() => new Function(match[1]));
});
test("Worker response and health route remain intact", () => {
  assert.match(worker, /url\.pathname === "\/health"/);
  assert.match(worker, /new Response\(html,/);
  assert.match(worker, /content-type":"text\/html; charset=utf-8/);
});
