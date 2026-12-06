const assert = require("node:assert/strict");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const mime = { ".html":"text/html; charset=utf-8", ".webp":"image/webp", ".jpg":"image/jpeg", ".jpeg":"image/jpeg", ".png":"image/png", ".svg":"image/svg+xml" };
const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
  const file = path.resolve(root, "." + (pathname === "/" ? "/index.html" : pathname));
  if (!file.startsWith(root + path.sep) && file !== path.join(root, "index.html")) {
    res.writeHead(403).end("Forbidden"); return;
  }
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404).end("Not found"); return; }
    res.writeHead(200, { "content-type": mime[path.extname(file)] || "application/octet-stream", "cache-control":"no-store" });
    res.end(data);
  });
});

(async () => {
  await new Promise(resolve => server.listen(4173, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless:true, args:["--no-sandbox","--enable-webgl","--enable-unsafe-swiftshader","--use-gl=angle","--use-angle=swiftshader"] });
  const failures = [];
  try {
    for (const device of [
      { name:"desktop", viewport:{ width:1440,height:900 }, isMobile:false, hasTouch:false },
      { name:"mobile", viewport:{ width:390,height:844 }, isMobile:true, hasTouch:true }
    ]) {
      const context = await browser.newContext({ viewport:device.viewport, isMobile:device.isMobile, hasTouch:device.hasTouch, deviceScaleFactor:device.isMobile ? 2 : 1, reducedMotion:"no-preference" });
      const page = await context.newPage();
      page.on("pageerror", error => failures.push(device.name + " uncaught: " + error.stack));
      page.on("console", message => { if (message.type() === "error" && !/favicon|net::ERR_ABORTED/i.test(message.text())) failures.push(device.name + " console: " + message.text()); });
      await page.goto("http://127.0.0.1:4173/", { waitUntil:"domcontentloaded", timeout:45000 });
      await page.waitForFunction(() => document.body.classList.contains("ready") || document.body.classList.contains("fallback"), { timeout:60000 });
      assert.ok(await page.locator("body").evaluate(el => el.classList.contains("ready")), device.name + ": particle scene did not initialize");
      assert.equal(await page.locator("#scene-rail [data-go-chapter]").count(), 4, device.name + ": expected four chapter controls");
      assert.equal(await page.locator("#tilt-toggle").isVisible(), device.isMobile, device.name + ": TILT visibility is wrong");
      assert.equal(await page.locator("#recenter-view").isVisible(), true, device.name + ": RECENTER missing");
      assert.equal(await page.locator("#theme-toggle").isVisible(), true, device.name + ": theme toggle missing");

      // Exercise every chapter, then interrupt transitions rapidly and settle again.
      for (const index of [1,2,3,0,2,3]) {
        await page.locator('#scene-rail [data-go-chapter="' + index + '"]').click();
        await page.waitForFunction(i => {
          const active = document.querySelector('#scene-rail [aria-current="step"]');
          return active && Number(active.dataset.goChapter) === i;
        }, index, { timeout:5000 });
        await page.waitForTimeout(4200);
        const number = await page.locator(".chapter-index strong").textContent();
        assert.equal(number.trim(), String(index + 1).padStart(2,"0"), device.name + ": chapter number desynchronized");
        const visibleCopy = await page.locator('.chapter-copy[data-chapter="' + index + '"]').evaluate(el => {
          const style = getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          return { opacity:Number(style.opacity), visibility:style.visibility, width:rect.width, height:rect.height };
        });
        assert.ok(visibleCopy.opacity > 0.8 && visibleCopy.visibility === "visible", device.name + ": chapter copy did not resolve " + JSON.stringify(visibleCopy));
        assert.ok(visibleCopy.width > 0 && visibleCopy.height > 0, device.name + ": chapter copy has zero layout size");
      }

      await page.locator("#theme-toggle").click();
      assert.equal(await page.locator("body").getAttribute("data-theme"), "light", device.name + ": light theme toggle failed");
      await page.locator("#theme-toggle").click();
      assert.equal(await page.locator("body").getAttribute("data-theme"), "dark", device.name + ": dark theme toggle failed");
      await page.locator("#mode-solid").click();
      await page.waitForTimeout(1200);
      assert.equal(await page.locator("#mode-solid").getAttribute("aria-pressed"), "true", device.name + ": SOLID mode toggle failed");
      await page.locator("#mode-particles").click();
      await page.waitForTimeout(1200);
      assert.equal(await page.locator("#mode-particles").getAttribute("aria-pressed"), "true", device.name + ": PARTICLES mode toggle failed");
      await page.locator("#zoom-in").click();
      await page.waitForTimeout(500);
      assert.notEqual((await page.locator("#zoom-readout").textContent()).trim(), "1.0×", device.name + ": zoom control did not respond");
      await page.locator("#recenter-view").click();
      await page.locator("#archive-toggle").click();
      assert.equal(await page.locator("#archive-panel").getAttribute("data-open"), "true", device.name + ": field notes did not open");
      await page.locator("#archive-close").click();
      assert.equal(await page.locator("#archive-panel").getAttribute("data-open"), "false", device.name + ": field notes did not close");

      if (device.isMobile) {
        await page.evaluate(() => {
          window.dispatchEvent(new DeviceOrientationEvent("deviceorientation", { beta:22, gamma:18 }));
        });
        await page.waitForTimeout(450);
        assert.equal(await page.locator("#tilt-toggle").isVisible(), true, "mobile TILT control missing");
      }
      await context.close();
      console.log("KASANE " + device.name + " interaction suite passed");
    }
    assert.deepEqual(failures, [], "Browser runtime errors:\n" + failures.join("\n"));
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
