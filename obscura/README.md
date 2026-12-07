# OBSCURA — A Visual Field Guide

Live: https://obscura.ramans.workers.dev

## Three-part experience
1. **The Reel** — the original four-frame 3D photographic reel.
2. **The Warp Text** — the original `/media/03.webp` specimen and Three.js refraction lens, with expressive warped typography.
3. **The Portal** — two selectable studies. Hover, focus or tap a study to select it, then scroll to move the complete study platform forward in 3D. The portal transitions into one of two distinct Three.js environments.

## Two worlds
- **The Archive** — a deep architectural passage with repeating structural frames, columns, suspended blocks, a floor grid and layered image planes.
- **The Orbit** — a separate orbital environment with rings, floating polyhedra, spheres and a distinct image plane.

The entire portal platform (both images, framing, text, labels and composition) advances in perspective as one unit. After the threshold, the camera travels through the selected 3D environment. Pointer movement subtly shifts the camera. The scene renders only while the portal is visible.

## Implementation
- Three.js 0.180.0 for the reel, refraction specimen and two portal environments.
- GSAP 3.14.2 + ScrollTrigger for pinned, scroll-scrubbed platform zoom and camera travel.
- Two separate monochrome Unsplash photographs served through the Worker media proxy.
- Reduced-motion mode keeps the two studies accessible without scroll zoom.
- Mobile uses reduced pixel ratio, lower antialiasing cost and smaller parallax.

## Files
- `index.html` — experience markup, styles and interaction logic
- `worker.js` — embedded HTML, media proxy and cache headers
- `wrangler.toml` — Worker configuration
