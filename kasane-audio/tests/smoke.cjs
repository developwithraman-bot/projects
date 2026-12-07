const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
assert.match(html, /<title>KASANE AUDIO — Personal Audio<\/title>/);
assert.equal((html.match(/id="jp-note-popover"/g) || []).length, 1, "The page must reuse exactly one popup");
assert.match(html, /<body data-render-mode="particles">/, "Particle mode must be the initial render mode");
assert.match(html, /const renderModeState = \{ blend: 0 \};[\s\S]*?let renderModeTarget = 0;[\s\S]*?let renderMode = "particles"/, "Particle mode must initialize without a solid-mode flash");
assert.match(html, /id="mode-particles" type="button" aria-pressed="true"/);
assert.match(html, /id="mode-solid" type="button" aria-pressed="false"/);
assert.match(html, /font:9px\/1 var\(--mono\);[\s\S]*?letter-spacing:\.13em/, "Theme control must share the menu's compact monospaced button style");
assert.match(html, /themeToggle\.textContent = isLight \? "DARK" : "LIGHT"/, "Theme control must show the action label instead of a separate icon");
assert.match(html, /font:400 18px\/1\.08 var\(--display\)/, "Popup heading must use the chapter heading display font");
assert.match(html, /jpNoteTitle\.textContent = component\.title \|\| chapterHeading\?\.textContent\.trim\(\) \|\| product\.title/, "Popup heading must prefer the component title and fall back to the English chapter heading");

const profileMatch = html.match(/window\.KASANE_PRODUCT_PROFILES = (\[[\s\S]*?\]);/);
assert.ok(profileMatch, "Shared product profile data is missing");
const products = JSON.parse(profileMatch[1]);
assert.equal(products.length, 4, "Exactly four product chapters are required");
assert.ok(products.every(product => Object.keys(product.components || {}).length === 4), "Each product needs four component notes");

const components = products.flatMap(product => Object.values(product.components));
assert.equal(components.length, 16);
assert.equal(new Set(components.map(component => component.title)).size, 16, "Component titles must all be unique");
assert.equal(new Set(components.map(component => component.description)).size, 16, "Component explanations must all be unique");
assert.equal(new Set(products.map(product => product.copy)).size, 4, "Each archive overview must be distinct");
assert.equal(new Set(products.map(product => product.meta)).size, 4, "Each product chapter needs its own metadata");
assert.ok(components.every(component => component.description.length >= 70 && component.description.length <= 260), "Component explanations should be concise but substantive");
assert.ok(components.every(component => component.spec.length <= 100), "Model-data notes should remain compact");

const expectedJapanese = ["駆動部","振動板","磁気回路","調律","音響室","共鳴","通気孔","音道","装着感","イヤピース","密閉","装着圧","外装","接点","操作部","素材"];
for (const label of expectedJapanese) assert.ok(html.includes(label), `Missing concise Japanese component label: ${label}`);
assert.doesNotMatch(html, /駆動部部|風の声を|青い夢|静かな森|夕焼け|遠い夏|朱の風|静寂の軌道/, "Duplicated or decorative Japanese copy must not return");

const popupRules = [...html.matchAll(/\.jp-note-popover\s*\{([^}]*)\}/g)].map(match => match[1]);
const sizedPopupRules = popupRules.filter(rule => /width:/.test(rule));
assert.ok(sizedPopupRules.length >= 3, "Base, mobile and touch popup styles should be explicit");
assert.ok(sizedPopupRules.every(rule => /overflow:\s*hidden/.test(rule)), "Popup must never expose a scroll container");
assert.ok(popupRules.every(rule => !/overflow:\s*(auto|scroll)/.test(rule)), "Popup scrollbar styles must be absent");
assert.ok(popupRules.every(rule => !/overflow:\s*(auto|scroll)/.test(rule)), "Popup scrollbar styles must be absent");
assert.doesNotMatch(html, /max-height:\s*min\(150px/, "The old height-limited scroll card must be removed");
assert.match(html, /scrollbar-width:\s*none/);
assert.match(html, /::-webkit-scrollbar\s*\{\s*display:none/);

const componentMap = html.match(/const componentMap = (\[[\s\S]*?\]);/);
assert.ok(componentMap, "Chapter-to-component mapping is missing");
assert.equal(JSON.parse(componentMap[1]).flat().length, 16, "All sixteen Japanese labels must map to one component each");
assert.match(html, /window\.addEventListener\("scroll", \(\) => \{/);
assert.match(html, /const placeAbove = above >= gutter/);
assert.match(html, /archiveJapanese\.dataset\.productIndex = String\(activeChapter\)/);
assert.match(html, /archiveToggle\.addEventListener\("click", \(\) => setArchiveOpen\(archivePanel\.dataset\.open !== "true"\)\)/, "The dedicated Field Notes menu must open and close the archive panel");
assert.match(html, /White chapter headlines are intentionally non-interactive/, "Chapter headlines must remain non-interactive; Field Notes has a dedicated menu control");
assert.match(html, /document\.addEventListener\("click", \(event\) => \{/);

const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)].filter(match => match[2].trim());
assert.ok(scripts.length >= 1, "Inline application module is missing");
for (const [index, script] of scripts.entries()) {
  const code = script[2].replace(/^\s*import\s+[^;]+;\s*/gm, "");
  try {
    new (Object.getPrototypeOf(async function () {}).constructor)(code);
  } catch (error) {
    assert.fail(`Inline script ${index} failed syntax validation: ${error.message}`);
  }
}
console.log("KASANE AUDIO smoke tests passed: particle default, menu-matched theme control, dedicated Field Notes menu, shared display typography, 16 unique component notes, and scrollbar-free popup.");
