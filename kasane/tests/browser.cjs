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
      { name:"mobile", viewport:{ width:390,height:844 }, isMobile:true, hasTouch:true },
      { name:"compact-mobile", viewport:{ width:320,height:568 }, isMobile:true, hasTouch:true },
      { name:"mobile-landscape", viewport:{ width:844,height:390 }, isMobile:true, hasTouch:true }
    ]) {
      const context = await browser.newContext({ viewport:device.viewport, isMobile:device.isMobile, hasTouch:device.hasTouch, deviceScaleFactor:device.isMobile ? 2 : 1, reducedMotion:"no-preference" });
      const page = await context.newPage();
      page.on("pageerror", error => failures.push(device.name + " uncaught: " + error.stack));
      page.on("console", message => { if (message.type() === "error" && !/favicon|net::ERR_ABORTED/i.test(message.text())) failures.push(device.name + " console: " + message.text()); });
      await context.addInitScript(() => localStorage.setItem("kasane:experience:v3", JSON.stringify({ version:3, progress:0.94, zoom:1, panX:0, panY:0 })));
      await page.goto("http://127.0.0.1:4173/", { waitUntil:"domcontentloaded", timeout:45000 });
      await page.waitForFunction(() => document.body.classList.contains("ready") || document.body.classList.contains("fallback"), { timeout:60000 });
      assert.ok(await page.locator("body").evaluate(el => el.classList.contains("ready")), device.name + ": particle scene did not initialize; runtime: " + failures.join(" | "));
      assert.ok(await page.evaluate(() => window.scrollY <= 1), device.name + ": stale saved scroll offset caused an initial page jump");
      assert.equal(await page.locator("#scene-rail [data-go-chapter]").count(), 4, device.name + ": expected four chapter controls");
      assert.equal(await page.locator("#tilt-toggle").isVisible(), device.isMobile, device.name + ": TILT visibility is wrong");
      assert.equal(await page.locator("#recenter-view").count(), 1, device.name + ": RECENTER control missing");
      assert.equal(await page.getByText("DOUBLE TAP TO RECENTER", { exact:true }).count(), 0, device.name + ": obsolete double-tap instruction is still visible");
      assert.equal(await page.locator("#theme-toggle").isVisible(), true, device.name + ": theme toggle missing");
      const particleReadout = page.locator("#particle-stat");
      if (!(device.isMobile && device.viewport.width > device.viewport.height)) {
        assert.ok(await particleReadout.isVisible(), device.name + ": particle count should be visible");
        const particleReadoutStyle = await particleReadout.evaluate(el => ({
          fontSize:parseFloat(getComputedStyle(el).fontSize),
          whiteSpace:getComputedStyle(el).whiteSpace,
          text:el.innerText.replace(/\s+/g," ").trim(),
          bounds:el.getBoundingClientRect().toJSON()
        }));
        assert.ok(particleReadoutStyle.fontSize <= 7.5, device.name + ": particle readout should be tiny like the scene controls");
        assert.equal(particleReadoutStyle.whiteSpace, "nowrap", device.name + ": particle readout should stay on one line");
        assert.match(particleReadoutStyle.text, /PARTICLES GENERATED/);
        assert.ok(particleReadoutStyle.bounds.bottom > device.viewport.height * 0.9,
          device.name + ": particle readout should sit at the bottom edge " + JSON.stringify(particleReadoutStyle.bounds));
        const firstParticleValue = await page.locator("#particle-count").textContent();
        const firstParticleNumber = Number(firstParticleValue.replace(/,/g,""));
        assert.ok(firstParticleNumber >= 55000 && firstParticleNumber <= 65000,
          device.name + ": particle meter value escaped the 55k–65k band " + firstParticleValue);
        await page.waitForTimeout(120); // The counter may finish before the browser assertion attaches.
        const liveParticleValue = Number((await page.locator("#particle-count").textContent()).replace(/,/g,""));
        assert.ok(liveParticleValue >= 55000 && liveParticleValue <= 65000,
          device.name + ": live particle meter escaped the 55k–65k band " + liveParticleValue);
      }
      const progressRail = await page.locator(".chapter-index").boundingBox();
      const progressTrack = await page.locator(".chapter-progress-track").boundingBox();
      assert.ok(progressRail && progressRail.x >= 0 && progressRail.x < device.viewport.width * 0.08
        && progressRail.y > device.viewport.height * 0.2 && progressRail.y + progressRail.height < device.viewport.height * 0.82,
        device.name + ": scroll progress should be a slim fixed side rail " + JSON.stringify(progressRail));
      assert.ok(progressTrack && progressTrack.width <= 2 && progressTrack.height >= 78,
        device.name + ": vertical scroll progress track should remain thin and legible " + JSON.stringify(progressTrack));
      assert.equal(await page.locator(".chapter-index").evaluate(el => !!el.closest("#image-world")), false,
        device.name + ": scroll progress must stay outside the transforming artwork plane");
      const japaneseTargets = page.locator(".chapter-jp,.world-kanji,.world-whisper strong,.world-poem,.archive-jp");
      assert.ok(await japaneseTargets.count() >= 17, device.name + ": expected all Japanese editorial annotations to be interactive");
      assert.equal(await japaneseTargets.evaluateAll(nodes => nodes.every(el => el.classList.contains("jp-interactive") && el.hasAttribute("tabindex"))), true, device.name + ": Japanese text glow/focus interaction was not installed consistently");
      if (!device.isMobile) assert.ok(await page.locator(".world-kanji .jp-glyph").count() > 0, device.name + ": desktop Japanese field-note glyphs were not included in the pointer interaction");
      const jpLine = page.locator(".chapter-copy[data-chapter='0'] .chapter-jp");
      // The mobile caption intentionally floats a few pixels; bypass the
      // desktop stability heuristic so the test models a real direct tap.
      await jpLine.click({ force:true });
      await page.waitForFunction(() => document.querySelector("#jp-note-popover")?.dataset.open === "true", { timeout:1200 });
      const driverNote = (await page.locator("#jp-note-meaning").textContent()).trim();
      assert.ok(driverNote.includes("The driver converts an electrical signal into movement") && driverNote.includes("MODEL DATA"), device.name + ": Japanese text click did not reveal the driver component note");
      const noteMotion = await page.locator("#jp-note-popover").evaluate(el => ({
        opacity:getComputedStyle(el).transitionDuration,
        animation:getComputedStyle(el).animationName,
        rect:el.getBoundingClientRect().toJSON(), viewportWidth:window.innerWidth, overflow:getComputedStyle(el).overflow, scrollHeight:el.scrollHeight, clientHeight:el.clientHeight
      }));
      assert.ok(noteMotion.opacity.split(",").some(value => parseFloat(value) >= 0.3), device.name + ": language note entrance should use a smooth transition");
      assert.ok(noteMotion.animation.includes("jp-note-materialize"), device.name + ": language note should use the subtle particle-materialize entrance");
      assert.ok(noteMotion.rect.left >= 0 && noteMotion.rect.right <= noteMotion.viewportWidth + 1, device.name + ": language note escaped the viewport");
      assert.equal(noteMotion.overflow, "hidden", device.name + ": product popover must not show a scrollbar");
      assert.ok(noteMotion.scrollHeight <= noteMotion.clientHeight + 1, device.name + ": product popover content must fit without internal scrolling");
      if (device.isMobile) {
        assert.ok(noteMotion.rect.width <= Math.min(286, device.viewport.width - 28) + 1, device.name + ": mobile language note should fit the viewport");
        assert.ok(noteMotion.rect.height <= 180, device.name + ": mobile language note should remain compact");
      }
      await jpLine.click({ force:true });
      assert.equal(await page.locator("#jp-note-popover").getAttribute("aria-hidden"), "true", device.name + ": clicking the same Japanese text should close its note");
      await jpLine.click({ force:true });
      assert.equal(await page.locator("#jp-note-popover").getAttribute("aria-hidden"), "false", device.name + ": Japanese note should reopen on the next click");
      if (!device.isMobile) {
        await page.locator("#experience").click({ position:{x:8,y:8} });
        const componentTargets = [
          [".chapter-copy[data-chapter='0'] .chapter-jp","Driver unit"],
          [".world-kanji[data-chapter='0']","Diaphragm"],
          [".world-whisper[data-chapter='0'] strong","Magnet and voice coil"],
          [".world-poem[data-chapter='0']","Acoustic tuning"],
          [".chapter-copy[data-chapter='1'] .chapter-jp","Acoustic chamber"],
          [".world-kanji[data-chapter='1']","Resonance control"],
          [".world-whisper[data-chapter='1'] strong","Pressure vent"],
          [".world-poem[data-chapter='1']","Sound nozzle"],
          [".chapter-copy[data-chapter='2'] .chapter-jp","Ergonomic fit"],
          [".world-kanji[data-chapter='2']","Ear tips"],
          [".world-whisper[data-chapter='2'] strong","Acoustic seal"],
          [".world-poem[data-chapter='2']","Wearing pressure"],
          [".chapter-copy[data-chapter='3'] .chapter-jp","Outer housing"],
          [".world-kanji[data-chapter='3']","Electrical contacts"],
          [".world-whisper[data-chapter='3'] strong","Controls and microphones"],
          [".world-poem[data-chapter='3']","Materials and finish"]
        ];
        const componentSignatures = [];
        for (const [selector, expectedTitle] of componentTargets) {
          await page.locator(selector).evaluate(element => element.click());
          try {
            await page.waitForFunction((expected) => document.querySelector("#jp-note-title")?.textContent.trim().endsWith(expected), expectedTitle, {timeout:1800});
          } catch {
            const actual = (await page.locator("#jp-note-title").textContent()).trim();
            throw new Error(device.name + ": " + selector + " opened [" + actual + "] instead of [" + expectedTitle + "]");
          }
          const title = (await page.locator("#jp-note-title").textContent()).trim();
          const meaning = (await page.locator("#jp-note-meaning").textContent()).trim();
          componentSignatures.push(title + "|" + meaning);
          assert.equal(await page.locator("#jp-note-popover").count(), 1, device.name + ": component click created a duplicate popup");
        }
        assert.equal(new Set(componentSignatures).size, 16, device.name + ": each Japanese component label must open unique content");
      }
      await page.locator("#experience").click({ position:{x:8,y:8} });
      assert.equal(await page.locator("#jp-note-popover").getAttribute("aria-hidden"), "true", device.name + ": language note did not dismiss on outside click");

      if (device.isMobile && device.viewport.width < device.viewport.height) {
        const mobileArtwork = await page.locator("#image-world").evaluate(el => {
          const r = el.getBoundingClientRect();
          const frame = getComputedStyle(el, "::after");
          return { width:r.width, frameDisplay:frame.display, frameContent:frame.content, frameBorder:frame.borderTopWidth };
        });
        assert.ok(mobileArtwork.width > device.viewport.width * 0.78, device.name + ": mobile artwork scale is too small");
        assert.ok(mobileArtwork.frameDisplay === "none" || mobileArtwork.frameContent === "none", device.name + ": mobile rectangle frame should be removed");
        assert.equal(parseFloat(mobileArtwork.frameBorder), 0, device.name + ": mobile artwork pseudo-frame still has a border");
        const mobileRail = await page.locator(".scene-rail").boundingBox();
        assert.ok(mobileRail && mobileRail.x >= 0 && mobileRail.x < device.viewport.width * 0.15
          && mobileRail.y > device.viewport.height * 0.8
          && mobileRail.y + mobileRail.height <= device.viewport.height + 1,
          device.name + ": scene index should be a compact bottom-left rail " + JSON.stringify(mobileRail));
        const mobileControls = await page.locator(".explore-controls").boundingBox();
        const railBottom = mobileRail.y + mobileRail.height;
        const controlsBottom = mobileControls ? mobileControls.y + mobileControls.height : 0;
        assert.ok(mobileControls && (railBottom <= mobileControls.y || controlsBottom <= mobileRail.y),
          device.name + ": chapter index should not overlap zoom and render controls " + JSON.stringify({mobileRail,mobileControls}));
        assert.equal(await page.locator(".scroll-hint").isVisible(), false, device.name + ": mobile should use the integrated INDEX/SCROLL rail instead of a separate overlapping hint");
        const mobileDepth = await page.locator(".chapter-copy[data-chapter='0']").evaluate(el => ({
          transform:getComputedStyle(el).transform,
          filter:getComputedStyle(el).filter,
          perspective:getComputedStyle(document.querySelector(".editorial-world")).perspective
        }));
        assert.equal(mobileDepth.transform, "none", device.name + ": mobile headline should not use 3D transforms");
        assert.equal(mobileDepth.filter, "none", device.name + ": mobile headline should not pay for a drop-shadow filter");
        assert.equal(mobileDepth.perspective, "none", device.name + ": mobile editorial plane should remain flat");
        assert.equal(await page.locator(".chapter-copy[data-chapter='0']").evaluate(el => getComputedStyle(el).animationName), "kasane-caption-hover", device.name + ": mobile heading should have a restrained floating motion");
        assert.notEqual(await page.locator(".world-kanji[data-chapter='1']").evaluate(el => getComputedStyle(el).display), "none", device.name + ": Japanese notes should remain visible in the mobile composition");
      }

      const finalArtworkAspect = await page.evaluate(async () => {
        const image = new Image();
        image.src = "./photos/escultura-orbital-v20261005.webp";
        await image.decode();
        return image.naturalWidth / image.naturalHeight;
      });
      assert.ok(finalArtworkAspect > 1.15, device.name + ": page four artwork must be landscape, got aspect " + finalArtworkAspect.toFixed(3));
      // Exercise the per-glyph pointer response with a deterministic pointer event.
      // Headless runners can vary in native :hover capability, so assert the actual
      // transform input supplied to the glyph motion handler instead.
      if (!device.isMobile) {
        const desktopJpLine = page.locator('.chapter-copy[data-chapter="0"] .chapter-jp');
        const glyphCount = await desktopJpLine.locator(".jp-glyph").count();
        assert.ok(glyphCount > 0, "Desktop Japanese text should be split into pointer-reactive glyphs");
        const glyph = desktopJpLine.locator(".jp-glyph").nth(Math.max(0, Math.floor(glyphCount * 0.72)));
        const glyphHandle = await glyph.elementHandle();
        await glyph.evaluate(el => {
          const bounds = el.getBoundingClientRect();
          el.parentElement.dispatchEvent(new PointerEvent("pointermove", {
            bubbles:true,
            clientX:bounds.left + bounds.width * 0.5,
            clientY:bounds.top + bounds.height * 0.5,
            pointerType:"mouse"
          }));
        });
        await page.waitForFunction((el) => Number.parseFloat(el.style.getPropertyValue("--jp-y")) < -0.1, glyphHandle, { timeout:1200 });
        const glyphOffsetY = await glyph.evaluate(el => Number.parseFloat(el.style.getPropertyValue("--jp-y")));
        assert.ok(glyphOffsetY < -0.1, "Japanese glyphs should receive live pointer displacement");
      }

      // Verify that scroll scrubbing drives the camera zoom in and back out.
      const pinSpacerHeight = await page.locator(".pin-spacer").evaluate(el => el.getBoundingClientRect().height);
      const scrollSpan = Math.max(1, pinSpacerHeight - device.viewport.height);
      await page.evaluate(distance => window.scrollTo(0, distance), scrollSpan * 0.085);
      await page.waitForTimeout(4700);
      const globalProgressTransform = await page.locator("#chapter-progress-fill").evaluate(el => el.style.transform);
      assert.ok(globalProgressTransform.includes("scaleY("), device.name + ": scroll progress should fill vertically from the top");
      const zoomInScale = await page.locator("#image-world").evaluate(el => {
        const match = el.style.transform.match(/scale\(([-0-9.]+)\)/);
        return match ? Number(match[1]) : 1;
      });
      assert.ok(zoomInScale > 1.55, device.name + ": scroll did not drive the artwork zoom-in " + zoomInScale);
      await page.evaluate(distance => window.scrollTo(0, distance), scrollSpan * 0.2);
      await page.waitForTimeout(4700);
      const zoomOutScale = await page.locator("#image-world").evaluate(el => {
        const match = el.style.transform.match(/scale\(([-0-9.]+)\)/);
        return match ? Number(match[1]) : 1;
      });
      assert.ok(zoomOutScale < zoomInScale - 0.15 && zoomOutScale > 1.05, device.name + ": scroll did not return the artwork zoom " + zoomInScale + " -> " + zoomOutScale);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(900);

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
        const copyBounds = await page.locator('.chapter-copy[data-chapter="' + index + '"]').evaluate(el => {
          const r = el.getBoundingClientRect();
          return { top:r.top, right:r.right, bottom:r.bottom, left:r.left, height:r.height };
        });
        const editorialBleedAllowance = device.isMobile ? 1 : 4;
        assert.ok(copyBounds.left >= -editorialBleedAllowance && copyBounds.right <= device.viewport.width + 1, device.name + ": chapter copy is clipped horizontally beyond its intended editorial bleed " + JSON.stringify(copyBounds));
        assert.ok(copyBounds.top >= -1 && copyBounds.bottom <= device.viewport.height + 1, device.name + ": chapter copy is clipped vertically " + JSON.stringify(copyBounds));
        if (index === 1) {
          const sideProgress = await page.locator(".chapter-index").boundingBox();
          const progressRight = sideProgress ? sideProgress.x + sideProgress.width : 0;
          const progressBottom = sideProgress ? sideProgress.y + sideProgress.height : 0;
          const overlapsChapterTwo = !!sideProgress && sideProgress.x < copyBounds.right
            && progressRight > copyBounds.left && sideProgress.y < copyBounds.bottom
            && progressBottom > copyBounds.top;
          assert.equal(overlapsChapterTwo, false,
            device.name + ": side progress rail must not overlap chapter two copy " + JSON.stringify({sideProgress,copyBounds}));
        }
        if (device.isMobile && device.viewport.width < device.viewport.height && index === 1) {
          const railBounds = await page.locator(".scene-rail").boundingBox();
          const railRight = railBounds ? railBounds.x + railBounds.width : 0;
          const railBottom = railBounds ? railBounds.y + railBounds.height : 0;
          const overlapsDusk = !!railBounds && railBounds.x < copyBounds.right && railRight > copyBounds.left
            && railBounds.y < copyBounds.bottom && railBottom > copyBounds.top;
          assert.equal(overlapsDusk, false, device.name + ": Dusk headline should clear the relocated chapter rail");
        }
      }

      // Stress interruption handling: several chapter requests before the
      // previous handoff can finish must leave one coherent final text group.
      for (const index of [1,3,0,2]) {
        await page.locator('#scene-rail [data-go-chapter="' + index + '"]').click();
        await page.waitForTimeout(180);
      }
      await page.waitForTimeout(4600);
      assert.equal((await page.locator(".chapter-index strong").textContent()).trim(), "03", device.name + ": rapid navigation did not settle on chapter three");
      const rapidCopy = await page.locator('.chapter-copy[data-chapter="2"]').evaluate(el => ({
        opacity:Number(getComputedStyle(el).opacity),
        visibility:getComputedStyle(el).visibility,
        width:el.getBoundingClientRect().width,
        scrollWidth:el.scrollWidth,
        clientWidth:el.clientWidth
      }));
      assert.ok(rapidCopy.opacity > 0.8 && rapidCopy.visibility === "visible", device.name + ": rapid navigation left chapter text hidden " + JSON.stringify(rapidCopy));
      assert.ok(rapidCopy.scrollWidth <= rapidCopy.clientWidth + 1, device.name + ": chapter text overflows its own layout box " + JSON.stringify(rapidCopy));
      if (device.isMobile && device.viewport.width < device.viewport.height) {
        const textBounds = await page.locator('.chapter-copy[data-chapter="2"]').boundingBox();
        const artworkBounds = await page.locator("#image-world").boundingBox();
        assert.ok(textBounds.y + textBounds.height < artworkBounds.y + 18, device.name + ": chapter three copy overlaps the main artwork " + JSON.stringify({textBounds,artworkBounds}));
      }
      const pageThreeTitle = await page.locator('.chapter-copy[data-chapter="2"] .chapter-title').evaluate(el => ({ scrollWidth:el.scrollWidth, clientWidth:el.clientWidth }));
      assert.ok(pageThreeTitle.scrollWidth <= pageThreeTitle.clientWidth + 1, device.name + ": page three title is clipped " + JSON.stringify(pageThreeTitle));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), device.name + ": page has horizontal overflow");

      const darkTextColor = await page.locator(".chapter-copy[data-chapter=\"0\"] .chapter-title").evaluate(el => getComputedStyle(el).color);
      await page.locator("#theme-toggle").click();
      assert.equal(await page.locator("body").getAttribute("data-theme"), "light", device.name + ": light theme toggle failed");
      await page.waitForFunction(({ selector, previous }) => {
        const el = document.querySelector(selector);
        return el && getComputedStyle(el).color !== previous;
      }, { selector:'.chapter-copy[data-chapter="0"] .chapter-title', previous:darkTextColor }, { timeout:1400 });
      const lightTextColor = await page.locator(".chapter-copy[data-chapter=\"0\"] .chapter-title").evaluate(el => getComputedStyle(el).color);
      assert.notEqual(lightTextColor, darkTextColor, device.name + ": light mode must recolor the white editorial text");
      await page.locator("#theme-toggle").click();
      assert.equal(await page.locator("body").getAttribute("data-theme"), "dark", device.name + ": dark theme toggle failed");
      await page.locator("#mode-solid").click();
      await page.waitForTimeout(1200);
      assert.equal(await page.locator("#mode-solid").getAttribute("aria-pressed"), "true", device.name + ": SOLID mode toggle failed");
      await page.locator("#mode-particles").click();
      await page.waitForTimeout(1200);
      assert.equal(await page.locator("#mode-particles").getAttribute("aria-pressed"), "true", device.name + ": PARTICLES mode toggle failed");
      // Verify the existing particle-to-solid return path without adding another
      // particle system or continuous animation loop.
      await page.locator("#mode-solid").click();
      await page.waitForTimeout(1200);
      assert.equal(await page.locator("#mode-solid").getAttribute("aria-pressed"), "true", device.name + ": return to SOLID mode failed");
      await page.locator("#zoom-in").click();
      await page.waitForFunction(() => document.querySelector("#zoom-readout")?.textContent.trim() !== "1.0×", { timeout:1800 });
      assert.notEqual((await page.locator("#zoom-readout").textContent()).trim(), "1.0×", device.name + ": zoom control did not respond");
      await page.locator("#recenter-view").click();
      await page.waitForFunction(() => document.querySelector("#zoom-readout")?.textContent.trim() === "1.0×", { timeout:1800 });
      assert.equal((await page.locator("#zoom-readout").textContent()).trim(), "1.0×", device.name + ": RECENTER control did not reset the view");
      await page.locator("#archive-toggle").click();
      assert.equal(await page.locator("#archive-panel").getAttribute("data-open"), "true", device.name + ": field notes did not open");
      if (!device.isMobile) {
        assert.ok(await page.locator("#archive-panel-jp .jp-glyph").count() >= 2, device.name + ": dynamic archive Japanese title lost its desktop glyph interaction");
      } else {
        assert.ok((await page.locator("#archive-panel-jp").textContent()).trim().length >= 2, device.name + ": archive Japanese title text was lost on touch");
      }
      await page.locator("#archive-close").click();
      assert.equal(await page.locator("#archive-panel").getAttribute("data-open"), "false", device.name + ": field notes did not close");

      if (device.isMobile) {
        await page.evaluate(() => {
          window.dispatchEvent(new DeviceOrientationEvent("deviceorientation", { beta:10, gamma:8 }));
        });
        const beforeTilt = await page.locator("#image-world").evaluate(el => el.style.transform);
        await page.evaluate(() => {
          window.dispatchEvent(new DeviceOrientationEvent("deviceorientation", { beta:34, gamma:28 }));
        });
        await page.waitForTimeout(700);
        const afterTilt = await page.locator("#image-world").evaluate(el => el.style.transform);
        assert.notEqual(afterTilt, beforeTilt, "mobile device orientation did not move the artwork");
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
