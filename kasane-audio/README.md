# KASANE Audio — Fluid Reel

A self-contained, scroll-driven 3D image reel for KASANE Audio.

- Four original product images arranged around a centred 3D carousel.
- Infinite wheel/touch input with eased motion, subtle pointer parallax and direct chapter navigation.
- SVG turbulence displacement creates a restrained liquid transition as images move into focus.
- No particle renderer, no WebGL dependency, and no separate smooth-scroll loop.
- Reduced-motion support, keyboard navigation, responsive sizing, theme toggle and field notes.

The experience uses GSAP Observer for unified wheel/touch input and GSAP's ticker for frame-synchronised interpolation. If GSAP fails to load, native wheel/touch input and a requestAnimationFrame fallback remain available.

## Reusable motion direction

Keep the image language fluid and tactile, with a central focal image, a shallow 3D reel around the viewer, and restrained parallax. Let user scroll velocity drive the wheel; let each incoming image resolve through liquid displacement. Keep depth subtle, typography stable, and the motion continuous. Avoid particle disintegration, noisy shader fields, and autonomous movement that competes with scroll input.

index.html is the canonical page source. worker.js is the deployable Worker entrypoint generated from that page.