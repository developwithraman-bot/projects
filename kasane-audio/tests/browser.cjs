const assert = require("node:assert/strict");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const htmlPath = path.join(root, "index.html");
const server = http.createServer((req, res) => {
  if (new URL(req.url, "http://127.0.0.1").pathname !== "/") {
    res.writeHead(404).end("Not found");
    return;
  }
  res.writeHead(200, { "content-type":"text/html; charset=utf-8", "cache-control":"no-store" });
  res.end(fs.readFileSync(htmlPath));
});

(async () => {
  await new Promise(resolve => server.listen(4178, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless:true, args:["--no-sandbox","--enable-webgl","--enable-unsafe-swiftshader","--use-gl=angle","--use-angle=swiftshader"] });
  const failures = [];
  const cases = [
    { name:"desktop", viewport:{width:1440,height:900}, mobile:false },
    { name:"mobile", viewport:{width:390,height:844}, mobile:true },
    { name:"compact mobile", viewport:{width:320,height:568}, mobile:true }
  ];
  const targets = [
    [".chapter-copy[data-chapter='0'] .chapter-jp","Electroacoustic Driver"],
    [".world-kanji[data-chapter='0']","Moving Diaphragm"],
    [".world-whisper[data-chapter='0'] strong","Magnetic Drive Assembly"],
    [".world-poem[data-chapter='0']","Driver Tuning"],
    [".chapter-copy[data-chapter='1'] .chapter-jp","Internal Acoustic Chamber"],
    [".world-kanji[data-chapter='1']","Resonance Management"],
    [".world-whisper[data-chapter='1'] strong","Pressure-Relief Vent"],
    [".world-poem[data-chapter='1']","Acoustic Nozzle"],
    [".chapter-copy[data-chapter='2'] .chapter-jp","Shell Ergonomics"],
    [".world-kanji[data-chapter='2']","Interchangeable Ear Tips"],
    [".world-whisper[data-chapter='2'] strong","Acoustic Seal"],
    [".world-poem[data-chapter='2']","Contact Pressure"],
    [".chapter-copy[data-chapter='3'] .chapter-jp","Protective Housing"],
    [".world-kanji[data-chapter='3']","Charging & Signal Contacts"],
    [".world-whisper[data-chapter='3'] strong","Controls & Microphones"],
    [".world-poem[data-chapter='3']","Surface & Materials"]
  ];

  try {
    for (const device of cases) {
      const context = await browser.newContext({ viewport:device.viewport, isMobile:device.mobile, hasTouch:device.mobile, deviceScaleFactor:device.mobile ? 2 : 1 });
      const page = await context.newPage();
      page.on("pageerror", error => failures.push(device.name + ": " + error.stack));
      await page.goto("http://127.0.0.1:4178/", { waitUntil:"domcontentloaded", timeout:45000 });
      await page.waitForFunction(() => window.KASANE_PRODUCT_PROFILES?.length === 4 && document.querySelector("#jp-note-popover"), { timeout:45000 });
      await page.waitForTimeout(300);

      assert.equal(await page.locator("#jp-note-popover").count(), 1, device.name + ": popup must be a single shared element");
      assert.equal(await page.locator("body").getAttribute("data-render-mode"), "particles", device.name + ": particle mode must be default");
      assert.equal(await page.locator("#mode-solid").getAttribute("aria-pressed"), "false", device.name + ": solid toggle must be unselected by default");
      assert.equal(await page.locator("#mode-particles").getAttribute("aria-pressed"), "true", device.name + ": particles toggle must be selected by default");
      const themeButton = page.locator("#theme-toggle");
      assert.equal((await themeButton.textContent()).trim(), "LIGHT", device.name + ": dark theme should offer the LIGHT action");
      const themeStyle = await themeButton.evaluate(element => {
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        const menu = getComputedStyle(document.querySelector("#archive-toggle"));
        return {
          fontFamily:style.fontFamily, fontSize:style.fontSize, letterSpacing:style.letterSpacing,
          border:style.borderTopWidth, radius:style.borderTopLeftRadius, background:style.backgroundColor,
          menuFontFamily:menu.fontFamily, menuFontSize:menu.fontSize, menuLetterSpacing:menu.letterSpacing,
          menuBorder:menu.borderTopWidth, menuRadius:menu.borderTopLeftRadius, menuBackground:menu.backgroundColor,
          width:rect.width
        };
      });
      assert.equal(themeStyle.fontFamily, themeStyle.menuFontFamily, device.name + ": theme control must use the menu font");
      assert.equal(themeStyle.fontSize, themeStyle.menuFontSize, device.name + ": theme control must match the menu font size");
      assert.equal(themeStyle.letterSpacing, themeStyle.menuLetterSpacing, device.name + ": theme control must match menu tracking");
      assert.equal(themeStyle.border, themeStyle.menuBorder, device.name + ": theme control must match the menu border");
      assert.equal(themeStyle.radius, themeStyle.menuRadius, device.name + ": theme control must match the menu corner format");
      assert.equal(themeStyle.background, themeStyle.menuBackground, device.name + ": theme control must match the menu surface");
      assert.ok(themeStyle.width >= 38, device.name + ": theme label tap target is too narrow");
      await themeButton.click();
      assert.equal((await themeButton.textContent()).trim(), "DARK", device.name + ": light theme should offer the DARK action");
      assert.equal(await themeButton.getAttribute("aria-pressed"), "true", device.name + ": light theme state was not announced");
      await themeButton.click();
      assert.equal((await themeButton.textContent()).trim(), "LIGHT", device.name + ": dark theme label did not restore");
      assert.equal(await themeButton.getAttribute("aria-pressed"), "false", device.name + ": dark theme state was not announced");
      const signatures = [];
      for (const [selector, expected] of targets) {
        const target = page.locator(selector);
        assert.equal(await target.count(), 1, device.name + ": missing target " + selector);
        await target.evaluate(element => element.click());
        await page.waitForFunction(expectedComponent => {
          const popup = document.querySelector("#jp-note-popover");
          return popup?.dataset.open === "true" && document.querySelector(".jp-note-kicker")?.textContent.includes(expectedComponent);
        }, expected, { timeout:2500 });
        const title = (await page.locator("#jp-note-title").textContent()).trim();
        const targetIndex = targets.findIndex(item => item[0] === selector);
        const expectedHeading = ["The point where sound begins","Shape the path of every note","Comfort is part of the sound","Built around every interaction"][Math.floor(targetIndex / 4)];
        assert.equal(title, expectedHeading, device.name + ": popup must reuse the exact English chapter heading");
        const description = (await page.locator("#jp-note-description").textContent()).trim();
        const box = await page.locator("#jp-note-popover").evaluate(element => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return { overflowY:style.overflowY, scrollHeight:element.scrollHeight, clientHeight:element.clientHeight, top:rect.top, bottom:rect.bottom, viewportHeight:innerHeight };
        });
        assert.ok(description.length > 0, device.name + ": component description is empty");
        assert.equal(box.overflowY, "hidden", device.name + ": popup must not be scrollable");
        assert.ok(box.scrollHeight <= box.clientHeight + 1, device.name + ": popup content is clipped and would require scrolling: " + JSON.stringify(box));
        assert.ok(box.top >= 0 && box.bottom <= box.viewportHeight + 1, device.name + ": popup is outside the viewport");
        assert.equal(await page.locator("#jp-note-popover").count(), 1, device.name + ": duplicate popup created");
        signatures.push(title + "|" + description);
      }
      assert.equal(new Set(signatures).size, 16, device.name + ": component popups are not unique");
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("#jp-note-popover").getAttribute("aria-hidden"), "true", device.name + ": Escape did not close the popup");
      await page.locator("#archive-toggle").click();
      assert.equal(await page.locator("#archive-panel").getAttribute("data-open"), "true", device.name + ": the dedicated Field Notes menu must open the archive panel");
      assert.equal((await page.locator("#archive-panel-title").textContent()).trim(), "KASANE / Product 01 — Driver Architecture", device.name + ": Field Notes should show the default chapter");
      await page.locator("#archive-close").click();
      assert.equal(await page.locator("#archive-panel").getAttribute("data-open"), "false", device.name + ": the Field Notes close control must close the panel");
      await context.close();
    }
    assert.deepEqual(failures, [], "Browser runtime errors: " + failures.join(" | "));
    console.log("KASANE AUDIO browser regression passed on desktop, mobile and compact mobile: particle mode defaults correctly, theme control matches the menu format, and all 16 component popups are unique, visible, and scrollbar-free.");
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
