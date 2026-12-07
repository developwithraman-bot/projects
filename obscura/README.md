# OBSCURA — The Image, Refracted

Live: https://obscura.ramans.workers.dev

## Experience
Exactly three connected sections:
1. **The Reel** — the existing four-frame 3D photographic reel, with its central ring and hub removed.
2. **The Warp Text** — liquid-refraction imagery with expressive distorted typography, a smaller lens and adjustable refraction controls.
3. **The Portal** — one image expands through a scroll-driven transition into a single continuous spatial environment. Layered planes, a depth grid, annotations and spatial typography emerge as the scroll continues.

The portal is a continuous passage, not a card, modal or collection of separate chapters. Its ending is integrated into the environment. The art direction remains monochrome.

## Implementation
- Three.js powers the four-frame reel and optical refraction shader.
- GSAP + ScrollTrigger choreograph the single portal transition.
- CSS 3D planes and layered typography create depth without another continuously rendered WebGL scene.
- Mobile uses a smaller lens and responsive depth composition.
- Reduced-motion mode presents the portal as a static, readable environment.
- The Cloudflare Worker proxies and caches six photographic assets.

## Files
- `index.html` — page, styles, reel, warp study and portal
- `worker.js` — embedded HTML, media proxy and cache headers
- `wrangler.toml` — Worker configuration
