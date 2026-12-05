const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");

assert.match(html, /<title>KASANE — A face in many dimensions<\/title>/);
assert.match(html, /images\.unsplash\.com\/photo-1651848892346-c667d3b94261/);
assert.match(html, /new THREE\.Points/);
assert.match(html, /new THREE\.ShaderMaterial/);
assert.match(html, /aDirection/);
assert.match(html, /uMagnet/);
assert.match(html, /uImpulse/);
assert.match(html, /cameraTransition/);
assert.match(html, /elapsed\/1100/);
assert.match(html, /elapsed-1100\)\/950/);
assert.match(html, /elapsed-2050\)\/1500/);
assert.match(html, /function recenterSceneView/);
assert.match(html, /function updateSceneTransitions/);
assert.match(html, /pointermove/);
assert.match(html, /interactive/);
assert.match(html, /id="recenter"/);
assert.match(html, /id="flow"/);
assert.match(html, /id="theme"/);
assert.match(html, /gsap\.registerPlugin\(ScrollTrigger\)/);
assert.match(html, /pin:true/);
assert.match(html, /scrub:\.72/);
assert.match(html, /clipPath:"inset/);
assert.match(html, /Math\.PI\*2/);
assert.match(html, /prefers-reduced-motion/);
assert.match(html, /--red:#ff493d/);
assert.match(html, /--blue:#5277ff/);
assert.match(html, /--lime:#d8ff62/);
assert.match(html, /data-theme="ink"/);
assert.match(html, /href="#presence"/);
assert.match(html, /id="return"/);

const inlineScripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([,attrs,source])=>!/\bsrc\s*=/.test(attrs)&&source.trim());
assert.equal(inlineScripts.length,1,"one application script");
inlineScripts.forEach(([, ,source],i)=>new vm.Script(source,{filename:"kasane-inline-"+i+".js"}));

const prototype = fs.readFileSync(path.join(__dirname, "../prototype.html"), "utf8");
assert.match(prototype, /<title>KASANE — A face in many dimensions<\/title>/);
assert.match(prototype, /images\.unsplash\.com\/photo-1651848892346-c667d3b94261/);
assert.match(prototype, /cameraTransition/);
assert.match(prototype, /uMagnet/);
assert.match(prototype, /pin:true/);
console.log("KASANE Neo-Japanese portrait + camera-transition smoke tests passed.");
