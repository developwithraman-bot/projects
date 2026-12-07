# OBSCURA — Interactive Material & Light Laboratory

An interactive visual-literacy experience about how light, geometry, texture and motion shape perception.

## Release
Version 3.0 — material and light laboratory, pointer-driven liquid particle field, persistent theme switch.

## Live
https://obscura.ramans.workers.dev

## Purpose
OBSCURA is an experimental visual field guide. It moves from four photographic observations into a hands-on material laboratory. Visitors learn to inspect contrast, edges, negative space and composition, then explore a responsive particle field that makes invisible forces visible.

## Experience
- A four-image 3D vertical reel introduces the human form, geometry, material and composition.
- The reel advances with native scroll and releases into the editorial experience after one full rotation.
- The second act is an interactive particle lattice. Pointer proximity creates local displacement, a tangential current and a damped return to equilibrium. The effect is limited to the field around the cursor.
- A dark/light theme switch changes the full visual system between charcoal/stone and warm paper/graphite, with restrained sage-grey accents.
- The particle field is a separate canvas experiment; it is not a second 3D image reel and does not use Kasane's particle aesthetic.
- The page respects reduced-motion preferences, uses a capped device pixel ratio, and pauses the particle animation when the field leaves the viewport.

## Visual direction
Editorial instrument-panel meets material research journal. Warm charcoal, mineral grey, muted sage and paper tones. Motion is used to explain light, pressure, displacement and return—not as decoration.

## Interaction inspiration
The interaction language is informed by MotionSites' separation of scroll, hover, parallax and shader patterns, and Scrolltide's component-first approach to 3D, shaders and tactile interactions. The implementation is purpose-built for OBSCURA rather than copying a reference.

## Media
Four monochrome editorial photographs are proxied through the Worker and cached at the edge:
- Portrait — Resat Kuleli / Unsplash
- Brutalist interior — Ronan Furuta / Unsplash
- Abstract sculpture — Julius Drost / Unsplash
- Vase still life — Maria Lupan / Unsplash

## Files
- `index.html` — standalone page, reel, theme switch and interactive particle field
- `worker.js` — Cloudflare Worker, embedded HTML and cached image proxy
- `wrangler.toml` — Worker configuration
