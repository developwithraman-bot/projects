const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");

assert.match(html, /<title>KASANE — Stories in layers<\/title>/);
assert.match(html, /images\.pexels\.com\/photos\/37934027/);
assert.match(html, /crossOrigin="anonymous"/);
assert.match(html, /new THREE\.Points/);
assert.match(html, /new THREE\.ShaderMaterial/);
assert.match(html, /aDirection/);
assert.match(html, /uDisperse/);
assert.match(html, /THREE\.NormalBlending/);
assert.match(html, /gsap\.registerPlugin\(ScrollTrigger\)/);
assert.match(html, /pin:true/);
assert.match(html, /scrub:\.72/);
assert.match(html, /clipPath:"inset/);
assert.match(html, /Math\.PI\*2/);
assert.match(html, /prefers-reduced-motion/);
assert.match(html, /PHOTO: IBAN LOPEZ LUNA \/ PEXELS/);
assert.match(html, /--paper:#f2f0e9/);
assert.match(html, /--red:#f04432/);
assert.match(html, /--blue:#234de8/);
assert.match(html, /--lime:#c9f23b/);
assert.match(html, /href="#presence"/);
assert.match(html, /id="return"/);

const inlineScripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([,attrs,source])=>!/\bsrc\s*=/.test(attrs)&&source.trim());
assert.equal(inlineScripts.length,1,"one application script");
inlineScripts.forEach(([, ,source],i)=>new vm.Script(source,{filename:"kasane-inline-"+i+".js"}));

const prototype = fs.readFileSync(path.join(__dirname, "../prototype.html"), "utf8");
assert.match(prototype, /<title>KASANE — Stories in layers<\/title>/);
assert.match(prototype, /images\.pexels\.com\/photos\/37934027/);
assert.match(prototype, /new THREE\.Points/);
assert.match(prototype, /pin:true/);
console.log("KASANE homepage particle-story smoke tests passed.");
