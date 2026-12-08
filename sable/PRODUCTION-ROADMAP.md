# SABLE — Production Audit & Roadmap

**Audit date:** 8 December 2026  
**Production URL:** https://sable.ramans.workers.dev/  
**Repository:** `developwithraman-bot/projects`  
**Scope:** production experience, interaction friction, rendering lifecycle, delivery, accessibility, and reusable production standards.

## Executive assessment

SABLE is a scroll-driven visual exhibition built around four WebGL scenes: the opening image reel, the liquid-material study, the photographic runway, and the particle finale. The implementation already contains several sound production practices: animation loops are generally demand-driven, scenes use intersection observers, the document uses Lenis with ScrollTrigger synchronization, the finale has a separate preload/visibility lifecycle, and media is served through a Worker allowlist with browser and edge caching.

The main avoidable rendering cost identified in source was that the material study and photographic runway each used a 180px IntersectionObserver root margin as their *render visibility* signal. That lets them render before entering the viewport and can overlap with another active scene during section transitions. The finale already uses the safer pattern: preload early, render only when actually visible.

The main interaction friction was the artwork detail overlay. Opening a plate locks scrolling, but the panel had no visible close control. Returning required clicking the artwork again or knowing the Escape shortcut. The canvas also lacked keyboard focus and keyboard activation.

## Production snapshot

Source-level inventory from the inspected production branch:

| Area | Observed state |
|---|---|
| HTML document | About 140 KB before this audit's additions |
| Inline JavaScript | About 73 KB |
| Inline CSS | About 59.5 KB across 7 style blocks |
| WebGL renderers | 4 independent contexts |
| Canvas surfaces | 4 |
| Intersection observers | 5 |
| Animation-frame references | 12 |
| External ESM imports | Three.js, GSAP, ScrollTrigger, SplitText, Lenis |
| Media allowlist | 10 image assets |
| Runway scroll distance | Final CSS override: 720vh desktop / 640vh mobile |
| HTML cache policy | no-store / revalidate |
| Media cache policy | 1 day browser max-age, 7 days shared-cache max-age, stale-while-revalidate |

These are source measurements, not browser performance measurements. Actual LCP, INP, CLS, FPS, GPU memory, image transfer sizes, and device temperatures have not been measured on physical devices.

## Findings and risk register

### P0 — Render overlap at section boundaries

**Finding:** the material study and runway used 180px root margins to set the same boolean that controls their animation loops. Preloading and visibility were coupled.

**Impact:** two WebGL renderers can run concurrently around section boundaries, adding GPU work precisely while the user is scrolling.

**Change shipped:** each scene now has two observers:
- a 180px preload observer that initializes assets and compiles the scene before entry;
- a strict viewport observer that alone enables the render loop.

This preserves early loading while preventing offscreen animation.

### P0 — Artwork detail exit friction

**Finding:** the detail overlay locked Lenis and prevented wheel/touch scrolling, but exposed no close button. The only exits were clicking the image again or pressing Escape.

**Change shipped:** added a visible CLOSE control, dialog semantics, focus transfer into the panel, focus restoration to the canvas, a one-control focus trap, and Enter/Space keyboard activation for the nearest artwork.

### P1 — Navigation friction

**Finding:** the long-form experience had no direct skip-to-exhibition control or return-to-start link.

**Change shipped:** added a compact SKIP TO EXHIBITION link, a keyboard-only skip link, and BACK TO START at the end. Existing section pacing and track lengths remain unchanged.

### P1 — GPU memory lifetime

**Finding:** four WebGL contexts are created lazily and their render loops stop when their sections are inactive, but the scenes/resources are retained after first initialization. Stopping a render loop does not release textures, geometries, or materials.

**Risk:** memory use can accumulate as a visitor traverses the page, especially on mobile devices with limited GPU memory.

**Next action:** instrument `renderer.info.memory`, texture dimensions, and context loss; then introduce explicit scene/resource ownership and disposal only when a scene can be safely reconstructed. Do not dispose shared textures or renderers blindly. Three.js requires explicit disposal of geometries, materials, and textures; renderer instances themselves have their own lifecycle.

### P1 — Asset delivery and decoding

**Finding:** image URLs are proxied through the Worker and receive browser/edge caching, which is a good baseline. Source inspection does not establish the actual byte size, decode cost, or upstream response time of each image.

**Next action:** record transfer sizes and decode time on a cold cache. Generate responsive AVIF/WebP derivatives where quality permits, use smaller GPU texture dimensions for distant artwork, and avoid loading full-resolution assets when the scene only needs a smaller texture. Keep original source assets intact.

### P2 — CSS and source maintainability

**Finding:** styling has accumulated across 7 inline style blocks with multiple historical overrides and repeated `!important` declarations. The final runway height is determined by the last matching override.

**Risk:** future changes are harder to reason about and can accidentally revive obsolete behavior.

**Next action:** consolidate styles by component/section, remove only demonstrably unused selectors, preserve computed values, and add regression checks before changing the CSS cascade.

### P2 — Loading and dependency connection setup

**Finding:** five ESM modules are imported from jsDelivr. Google Fonts already has preconnect hints.

**Change shipped:** added a preconnect hint for jsDelivr to reduce connection setup on a cold visit.

## Changes shipped in this audit

- Split preload and active-visibility observers for the material study and runway.
- Kept the 180px warm-up window but stopped offscreen render loops.
- Added keyboard-accessible artwork inspection and an explicit close control.
- Added focus management and dialog semantics to artwork details.
- Added skip-to-exhibition and back-to-start navigation.
- Added a keyboard skip link.
- Added jsDelivr preconnect.
- Reordered the hero renderer resize operations so pixel ratio is set before the drawing-buffer size.
- Extended the SABLE smoke test to protect the new lifecycle and accessibility requirements.

## Production roadmap

### Stage 1 — Measure the real bottleneck

**Priority: highest; required before claiming that all lag is removed.**

1. Run Lighthouse on desktop and mobile using cold and warm cache.
2. Record LCP, INP, CLS, TTFB, total transferred bytes, image decode time, and long tasks.
3. Profile a complete scroll from hero through material study, runway, and finale.
4. Record frame-time percentiles per scene, not just average FPS.
5. Record `renderer.info.render.calls`, triangles, geometries, and textures for each renderer.
6. Test at least one integrated-GPU laptop, one current phone, and one lower-end Android device under throttled 4G.

**Acceptance targets:** Core Web Vitals good thresholds at the 75th percentile: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1. Target 60fps where hardware supports it; maintain a stable 30fps floor on constrained devices without input or scroll stalls.

### Stage 2 — Asset pipeline

1. Measure every image's actual transfer and decoded dimensions.
2. Create AVIF/WebP responsive variants; keep originals as source-of-truth.
3. Use smaller textures for gallery images that are never displayed at full-screen resolution.
4. Preload only the opening image and fonts needed above the fold.
5. Load later gallery assets progressively before their scene enters view.
6. Preserve Worker cache headers and verify cold-cache and warm-cache behavior.
7. Reduce font weights and subsets only after visual regression checks.

### Stage 3 — GPU lifecycle and adaptive quality

1. Add per-scene diagnostics for render calls, triangles, geometries, and textures.
2. Establish a page-wide GPU budget and avoid running multiple heavy scenes concurrently.
3. Track scene-owned geometries, materials, textures, and event listeners.
4. Dispose resources when a scene is truly retired; recreate them safely when revisited.
5. Handle `webglcontextlost` and `webglcontextrestored` for every canvas.
6. Add quality tiers based on measured frame time and conservative device capability hints.
7. Keep the visual design intact; lower pixel ratio or particle density progressively before removing core effects.

### Stage 4 — Interaction and accessibility

1. Test every interaction with mouse, touch, keyboard, and screen reader.
2. Ensure all modal/detail states have a visible exit and predictable focus return.
3. Keep scroll locks scoped to the active interaction and always release them on close, Escape, and error paths.
4. Provide non-WebGL fallbacks and meaningful text alternatives.
5. Verify reduced-motion behavior for every animation system.
6. Test touch targets, safe areas, focus visibility, and browser zoom.

### Stage 5 — Architecture and maintenance

1. Consolidate the 7 CSS blocks into section-level stylesheets or clearly separated source regions.
2. Remove dead CSS only after checking runtime selectors and visual snapshots.
3. Split the inline module into logical modules if the deployment format allows it without introducing a heavy build pipeline.
4. Centralize observer, event-listener, and animation-loop cleanup.
5. Add CI assertions for source parity, syntax, accessibility affordances, media allowlists, and performance budgets.

### Stage 6 — Release validation

- Desktop: Chromium and Firefox, integrated GPU, 60Hz display.
- Mobile: current iOS Safari and Android Chrome, including a constrained Android device.
- Network: warm cache, cold cache, throttled 4G, and offline after first load.
- Interactions: rapid scroll reversals, repeated artwork open/close, repeated section revisits, tab hidden/restored, resize/orientation change, WebGL context loss.
- Confirm no uncaught errors, stuck scroll locks, accumulating render loops, blank canvases, or repeated texture uploads.

## Current verification boundary

The GitHub smoke workflow checks source parity, JavaScript syntax, unique IDs, and the Worker media allowlist. The audit changes add regression assertions for navigation, keyboard access, dialog close behavior, and separate preload/visibility observers.

A live browser/FPS test and physical-device profiling have not been performed in this environment. The public-site fetch used for this audit returned 403 from the connected execution environment, so that result is not treated as proof that the public website is down. Do not describe the current state as “zero lag” until device profiling confirms it.
