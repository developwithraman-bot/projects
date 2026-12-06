const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
assert.match(html, /<title>Hello World<\/title>/);
assert.match(html, /<h1>Hello World<\/h1>/);
assert.doesNotMatch(html, /three\.js|gsap|ScrollTrigger|Lenis|canvas|photos|KASANE/i);
console.log("KASANE minimal Hello World smoke test passed.");
