# OBSCURA — Interactive Material & Light Laboratory

Live: https://obscura.ramans.workers.dev

## Version 3.4
An editorial visual field guide exploring light, geometry, texture and composition through a cinematic 3D reel, a real-time optical study and two scroll-through spatial worlds.

## Experience
- Four-frame 3D vertical reel with synchronized chapter copy.
- Real-time optical refraction lens using the original sculptural specimen.
- Two consecutive pinned, scroll-scrubbed zoom chapters: architectural structure and sculptural arrangement.
- Each zoom begins from the current pointer position, expands into a full-screen image environment, then reveals layered depth planes, perspective grid and interactive annotations.
- Scroll direction reverses the transition naturally; no click-to-open modal is used.
- Pointer parallax adds subtle motion to the spatial planes. Mobile uses a centered zoom origin and reduced perspective.
- Monochrome black, graphite, silver and neutral grey art direction.
- Custom monochrome favicon and responsive layouts.
- Reduced-motion mode displays the scenes without the zoom choreography.

## Media
- `01.webp`–`04.webp`: original reel and optical-study imagery
- `05.webp`: new monochrome architectural photograph for the structure study
- `06.webp`: new abstract sculptural photograph for the arrangement study

## Implementation
- Three.js handles the original reel and liquid refraction study.
- GSAP + ScrollTrigger control the two pinned scroll-scrubbed zoom passages.
- CSS 3D perspective planes and layered typography create the spatial environment without adding another continuously rendered WebGL scene.
- Cloudflare Worker proxies and caches the six image assets.

## Files
- `index.html` — page, styles, 3D reel, optical lens and scroll worlds
- `worker.js` — Worker HTML, media proxy and cache headers
- `wrangler.toml` — Worker configuration
