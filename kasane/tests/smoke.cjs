const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");

assert.match(html, /<title>KASANE — Stories in layers<\/title>/);
assert.ok(html.includes("classList.add('failed')"));
assert.match(html, /id="scene-canvas"/);
assert.match(html, /new THREE\.WebGLRenderer\(\{canvas,alpha:true,antialias:true/);
assert.match(html, /THREE\.PerspectiveCamera/);
assert.match(html, /new THREE\.ExtrudeGeometry/);
assert.match(html, /const spine=block/);
assert.match(html, /const upper=block/);
assert.match(html, /const lower=block/);
assert.match(html, /new THREE\.TorusGeometry/);
assert.match(html, /scene\.add\(new THREE\.HemisphereLight/);
assert.match(html, /setPixelRatio\(Math\.min\(devicePixelRatio\|\|1,1\.35\)\)/);
assert.match(html, /requestAnimationFrame\(tick\)/);
assert.match(html, /ResizeObserver|addEventListener\('resize'/);
assert.match(html, /scene-fallback/);

assert.match(html, /gsap\.registerPlugin\(ScrollTrigger\)/);
assert.match(html, /pin:true/);
assert.match(html, /scrub:\.65/);
assert.match(html, /const method=gsap\.timeline/);
assert.match(html, /track\.scrollWidth-innerWidth/);
assert.match(html, /clipPath:'inset/);
assert.match(html, /const colour=gsap\.timeline/);
assert.match(html, /const end=gsap\.timeline/);
assert.match(html, /IntersectionObserver/);
assert.match(html, /prefers-reduced-motion/);

assert.match(html, /--red:#f04432/);
assert.match(html, /--blue:#234de8/);
assert.match(html, /--lime:#c9f23b/);
assert.doesNotMatch(html, /#a0f|#c0f|magenta|purple|liquid-displace|led-pulse|lenis@/i);
assert.match(html, /lang="ja"/);
assert.match(html, /href="\/favicon\.svg"/);
assert.match(html, /src="\/kasane-logo\.svg"/);
assert.match(html, /mailto:hello@kasane\.studio/);
assert.doesNotMatch(html, /KADO|quieter kind of sound|imagined object shaped/);

const inlineScripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([,attrs,source])=>!/\bsrc\s*=/.test(attrs)&&source.trim());
assert.equal(inlineScripts.length,1,"one application script");
inlineScripts.forEach(([, ,source],i)=>new vm.Script(source,{filename:"kasane-inline-"+i+".js"}));

const prototype = fs.readFileSync(path.join(__dirname, "../prototype.html"), "utf8");
assert.match(prototype, /<title>KASANE — After the rain<\\/title>/);
assert.match(prototype, /images\\.unsplash\\.com\\/photo-1741677844935-b6713329d56d/);
assert.match(prototype, /crossorigin="anonymous"/i);
assert.match(prototype, /new THREE\\.Points/);
assert.match(prototype, /new THREE\\.ShaderMaterial/);
assert.match(prototype, /aDirection/);
assert.match(prototype, /uDisperse/);
assert.match(prototype, /gsap\\.timeline/);
assert.match(prototype, /scrub:1\\.1/);
assert.match(prototype, /Math\\.PI\\*2/);
assert.match(prototype, /prefers-reduced-motion/);
assert.match(prototype, /PHOTO: TATSUYA MOMENTS \\/ UNSPLASH/);
const prototypeScripts=[...prototype.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi)]
  .filter(([,attrs,source])=>!/\\bsrc\\s*=/.test(attrs)&&source.trim());
assert.equal(prototypeScripts.length,1,"one prototype application script");
prototypeScripts.forEach(([, ,source],i)=>new vm.Script(source,{filename:"kasane-prototype-inline-"+i+".js"}));

console.log("KASANE deep-polish and particle prototype smoke tests passed.");
