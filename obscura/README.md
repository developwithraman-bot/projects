# OBSCURA® — Motion, made tangible

Experimental motion-led studio showcase deployed on Cloudflare Workers.

## Live
https://obscura.ramans.workers.dev

## Included
- Animated logo/hero typography reveal, oversized minimal hero and 3D hero object
- Scroll-shrinking cinematic image, expanding/circular reveal and editorial storytelling
- Three.js, OGL/GLSL, PixiJS particles, p5.js generative sketch, Babylon.js scene
- Anime.js, Lenis, Theatre.js, Lottie and Rive motion experiments
- React Three Fiber enhancement; accessible native controls inspired by shadcn/ui, Aceternity UI and React Bits
- Responsive layout, reduced-motion handling, lazy-loaded canvas demos

The Worker serves the standalone HTML source. Experimental libraries are loaded lazily where possible; some optional remote engines may fall back gracefully if a third-party CDN or demo asset is unavailable.

## Local preview
Open `index.html` through a local static HTTP server.
