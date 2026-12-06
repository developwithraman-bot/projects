# KASANE

A black-frame cinematic image sequence. Scroll drives a custom WebGL particle field through four photographs: a blue-lit profile, an amber portrait, an orange silhouette, and a brushed-metal orbital sculpture.

The transitions push into a focal detail, disperse the image into particles, then reform those particles into the next frame. Three.js custom shaders render the particles; GSAP ScrollTrigger choreographs the pinned sequence using native browser scrolling as the single source of truth.

The four source images live in `photos/`. The Cloudflare deployment copies that directory alongside the static entry point.
