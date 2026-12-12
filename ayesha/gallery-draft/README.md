# Ayesha × SABLE — isolated gallery draft

This is a proposal build only. It is not imported by ayesha/index.html, is not referenced by worker.js, and has not been deployed.

## Files
- preview.html — standalone preview of the proposed Industries-page gallery.
- gallery.css — scoped gallery styles.
- ayesha-runway.js — Three.js corridor, scroll-travel camera, parallax response, image plates and click-to-inspect interaction.
- site-parallax.js — optional site-wide parallax pass for the existing Ayesha sections.

## Intended placement
The current Ayesha page order is Opening reel, About, Beyond the screen, Capabilities, Connected intelligence, Industries, Contact. The runway belongs inside Industries, after its heading and before the existing industry list, or as the replacement presentation for that list after review. It is not a new route/page.

## Preview
Serve this folder with a static local server and open preview.html. It uses the pinned Three.js and GSAP CDN versions already used by SABLE. The gallery keeps Ayesha's graphite/blue visual language and reframes the five industry categories as illuminated photographic plates.

## Integration contract — not applied
Copy the .ayesha-runway section markup from preview.html into #industries and load gallery.css. In Ayesha's existing module, import Three.js and initAyeshaRunway from this folder, then call initAyeshaRunway({THREE,gsap}). The existing page already owns GSAP, ScrollTrigger and Lenis; do not create another Lenis instance.

To add the optional global depth pass, import initAyeshaDepth from site-parallax.js and call initAyeshaDepth({gsap,ScrollTrigger}) after the existing ScrollTrigger setup.

## Performance and accessibility
- IntersectionObserver pauses the render loop outside the viewport.
- Pixel ratio is capped at 0.90 desktop and 0.62 on coarse pointers.
- Low-power WebGL renderer, no antialiasing.
- prefers-reduced-motion receives a static image-card fallback.
- Uses the existing page scroll rather than adding a second smooth-scroll engine.
- The module returns a cleanup function for dynamically mounted pages.
- Click a plate to inspect; close with the close control or Escape.

No production HTML, worker, deployment, or default branch files were changed.