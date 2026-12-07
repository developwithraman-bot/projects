# OBSCURA — Interactive Material & Light Laboratory

An editorial visual field guide exploring light, geometry, texture and composition through a cinematic 3D reel, a real-time optical study and an immersive closing environment.

## Release
Version 3.3 — monochrome art direction, restored sculptural specimen, favicon and immersive 3D parallax ending.

## Live
https://obscura.ramans.workers.dev

## Experience
- A four-image 3D vertical reel introduces the human form, geometry, material and composition.
- A cursor-controlled optical lens refracts the original sculptural specimen (image 03) in real time.
- The final paired studies open into full-screen depth explorations with image-specific explanatory text.
- The two studies share one full-page monochrome photographic environment, with restrained scroll and pointer parallax.
- A persistent dark/light toggle uses neutral black, white and grey values only.
- The final field index remains within the same closing world and teaches light, edges and negative space.
- The favicon is an original monochrome OBSCURA mark.
- The reel and optical study remain separate from the final parallax layer; no particle system or extra always-running WebGL scene is added.
- Motion respects reduced-motion preferences; the ending uses CSS transforms and a single requestAnimationFrame pointer update rather than another renderer.

## Art direction
A monochrome material-research journal: deep black, graphite, silver and paper grey. No olive or green accent. Motion exists to explain structure, depth and composition, not to decorate the page.

## Interaction research
The closing interaction draws selectively from 21st.dev's parallax and scroll-animation patterns, its 3D parallax gallery and scroll-reveal image examples. The implementation adapts the layered-depth principle to OBSCURA's own image-led field-guide concept without importing a heavy component or creating a second WebGL scene.

## Media
Four monochrome editorial photographs are proxied through the Worker and cached at the edge:
- Portrait — Resat Kuleli / Unsplash
- Brutalist interior — Ronan Furuta / Unsplash
- Sculptural study — Julius Drost / Unsplash
- Still-life composition — Maria Lupan / Unsplash

## Files
- `index.html` — reel, optical study, theme switch, closing world and responsive presentation
- `worker.js` — Cloudflare Worker, embedded HTML and cached image proxy
- `wrangler.toml` — Worker configuration
