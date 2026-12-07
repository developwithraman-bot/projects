# OTOHA — The Listening Reel

A scroll-driven 3D photographic reel for OTOHA. The fixed camera watches seven editorial image plates rotate around a horizontal axis; native page scrolling advances the wheel and changes the chapter copy.

## Live
https://otoha-reel.ramans.workers.dev

## Visual system
- Black stage; warm ivory typography and restrained image-derived accents
- Seven fixed-camera 3D photo plates, mounted around a horizontal reel
- Scroll-only wheel rotation; each frame moves through depth and inverts around the reel
- Chapter-specific copy, accent, counter and progress rail update with scroll
- Layered composition inspired by the KASANE editorial 3D stage

## Rendering
Three.js renders seven static image planes plus a small mechanical reel structure. No particle system, no post-processing, no OrbitControls and no pointer-driven 360-degree view. The camera remains fixed. The scene renders on scroll/resize and when textures finish loading, rather than running an idle animation loop. Reduced-motion and WebGL fallback modes use a single static image and preserve the story copy.

## Media provenance
The Worker proxies the original public image files from `developwithraman-bot/projects`:
- KASANE photo studies from `kasane/photos/`
- Three audio/editorial images from the repository root

The source images are not modified. Worker media routes cache the upstream assets at the edge.

## Local preview
Serve `index.html` through a local HTTP server and point its `/media/` routes to the Worker, or deploy `worker.js` using Wrangler.
