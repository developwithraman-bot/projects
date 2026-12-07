# KASANE — Acoustic Form

A standalone headphone-design edition of KASANE. It reuses the original blue-lit portrait as its only photographic asset and retains the Three.js particle field, GSAP/ScrollTrigger chapter choreography, Japanese glyph motion, touch tilt, zoom and render-mode controls.

Four scroll chapters reinterpret the same portrait through acoustic components: dynamic driver, diaphragm and voice coil, acoustic chamber, and ear-pad fit. Japanese annotations are interactive and open component notes.

The `kasane-audio` Cloudflare Worker is self-contained: its deployment bundles this HTML and the original `kasane/photos/silueta-azul-v20261005.webp` portrait. It does not fetch source files from GitHub at runtime. No additional photographs are used.
