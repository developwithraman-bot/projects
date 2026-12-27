# FIELD STUDY 01 — Spatial Systems

An interactive WebGL2 study in hard-surface geometry, spatial depth and scroll-driven transformation.

## Interaction
- Pointer movement shifts the camera with damped inertia.
- A low-density particle field reacts to pointer proximity.
- Native page scrolling drives a camera path and morphs the square portal frame toward a circular orbit.
- The central faceted assembly rotates independently.
- The Parallax toggle disables pointer influence.

## Implementation
- Self-contained HTML, CSS, JavaScript and GLSL.
- No external libraries, images, fonts or runtime network requests.
- WebGL 2 ray-marched signed-distance geometry (machined frame, faceted core, retaining rails, corner nodes, calibration blocks and floor grid).
- Cloudflare Worker serves the standalone page and exposes `/health`.

## Local preview
Open `index.html` in a modern browser with WebGL 2 enabled. Use a local static server if the browser restricts `file://` WebGL contexts.
