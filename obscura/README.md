# OBSCURA — A Visual Field Guide

An interactive monochrome visual field guide exploring light, geometry, material and composition.

## Live
https://obscura.ramans.workers.dev

## Purpose
OBSCURA is a compact visual-literacy archive. Visitors move through four photographic studies and learn to inspect light, edges, negative space and composition. Each frame pairs an image with a practical observation prompt.

## Interaction
- Four image planes arranged around a vertical wheel rotating about its horizontal axis.
- Native page scroll advances the reel through one complete revolution.
- Each viewport of scroll advances the reel by one quarter-turn; after the fourth step, the sticky hero releases and the normal editorial page continues below.
- The prior and next frames travel above and below the focal image, then pass behind the wheel.
- A restrained lens-like UV ripple is applied only to the image currently facing the viewer. Cursor movement adds subtle camera and image-plane parallax; the heading and supporting text sit on separate depth planes. There is no particle system and no large liquid morph transition.
- Scroll direction is reversible; touch, trackpad, mouse wheel and keyboard page scrolling use the same native scroll position.

## Visual direction
Pure black stage, grayscale photographs, neutral typography and a black O mark on a pale disc. The focused frame is enlarged, while pointer and scroll movement create restrained multi-plane parallax.

## Media
Four monochrome editorial photographs are proxied through the Worker and cached at the edge:
- Portrait — Resat Kuleli / Unsplash
- Brutalist interior — Ronan Furuta / Unsplash
- Abstract sculpture — Julius Drost / Unsplash
- Vase still life — Maria Lupan / Unsplash

## Files
- `index.html` — canonical standalone page and 3D reel
- `worker.js` — Cloudflare Worker, HTML and cached image proxy
- `wrangler.toml` — Worker configuration
