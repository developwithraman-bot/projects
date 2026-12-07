# OBSCURA — The Photographic Reel

A scroll-driven, fixed-camera 3D photographic exhibition. Seven editorial image plates rotate around a horizontal reel as the visitor scrolls; the camera remains fixed while chapter titles, descriptions, accents and progress update in sync.

## Live
https://obscura.ramans.workers.dev

## Visual system
- Deep black stage with warm ivory type and restrained image-derived accents
- Seven fixed-camera image plates arranged around a physical horizontal reel
- Scroll-only rotation with perspective, depth and lateral movement
- Chapter-specific storytelling, counter and progress rail
- Layered composition inspired by the spatial typography and dimensional stage treatment of KASANE

## Rendering and performance
Three.js renders seven static image planes and a small mechanical reel structure. No particle system, post-processing, OrbitControls or pointer-driven 360-degree interaction. The camera remains fixed. The scene renders on scroll, resize and texture completion rather than running an idle animation loop. Reduced-motion and WebGL fallback modes preserve the story and display a static frame.

## Media provenance
The Worker proxies seven public source images from `developwithraman-bot/projects`:
- Four photo studies from `kasane/photos/` (including the selected portraits and object studies)
- Three generated editorial images from the repository root

Source images remain unchanged. Media routes use Cloudflare edge caching.

## Project
- `index.html` — standalone page and 3D reel implementation
- `worker.js` — Cloudflare Worker, HTML response and cached media proxy
- `wrangler.toml` — deployment configuration
