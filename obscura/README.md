# OBSCURA — A Visual Field Guide

Live: https://obscura.ramans.workers.dev

## Experience
1. **The Reel** — the original four-frame 3D photographic reel.
2. **The Warp Text** — restored interactive optical refraction, animated displacement typography and a moving lens.
3. **The Portal** — two independent image studies. Hover or focus either study to select its world, then scroll to zoom the complete study platform forward in perspective and pass through the selected image into a real 3D environment.

## Spatial studies
- **The Archive** — a spiral photographic threshold leading into nested circular frames, suspended concrete forms, a deep floor plane and spatial dust.
- **The Passage** — a colonnade threshold leading into repeating pillars, crossbeams, suspended panels and a receding floor grid.

The full HTML platform moves as one 3D composition while a shared Three.js camera dolly travels through the selected environment along the Z axis. Spatial labels occupy separate CSS 3D depths. Pointer movement adds restrained camera parallax.

## Implementation
- Three.js 0.180.0 for the reel, refraction study and both portal environments.
- GSAP 3.14.2 + ScrollTrigger for full-platform perspective zoom and scroll-scrubbed camera travel.
- One portal WebGL renderer; scene groups switch on hover, focus or tap.
- Two separate monochrome photographs served through the Worker media proxy.
- Visibility-aware rendering, reduced pixel ratio on touch devices and reduced-motion fallback.

## Files
- `index.html` — experience markup, styles and interaction logic
- `worker.js` — embedded HTML, image proxy and cache headers
- `wrangler.toml` — Worker configuration
