# KASANE — Stories in layers

An independent digital story studio website and lead-generation experience. KASANE helps design-led brands turn products and ideas into memorable digital experiences through strategy, visual design, motion and interactive 3D.

## Experience

- A clear studio proposition and project-enquiry path: belief, method, visual language and contact.
- Five chapters with five different interaction grammars: a pinned 3D title sequence, a typographic mask reveal, a pinned horizontal method rail, a liquid displacement and radial reveal, and a split-mask contact finale.
- The method chapter intentionally travels sideways while the page is pinned; the story is not a repeated stack of vertical fade-ins.
- A persistent Three.js K-shaped sculpture in a dedicated transparent centre frame, with pointer response, camera choreography, exploded construction layers and smooth reassembly.
- Fixed render-frame sizing, explicit transparent WebGL clearing, responsive camera framing and positive bevel/extrusion geometry address the invisible-object and blank-canvas failure mode.
- LED-inspired dotted display typography with a restrained illuminated pulse.
- A responsive mobile path uses lighter native-feeling scrolling and distinct, non-pinned chapter reveals; reduced-motion preferences are respected.
- Swiss International Typographic Style (Modern 2.0): asymmetric grids, oversized type, restrained RGB blocks and disciplined negative space.
- Subtle Japanese typography and annotations (間, 構想, 造形, 動き).
- Custom KASANE SVG wordmark and favicon.

## Scroll system

- **Lenis 1.3.30** handles wheel smoothing and anchor navigation while retaining native document scrolling.
- **GSAP 3 / ScrollTrigger** drives pinned, scrubbed timelines, horizontal movement, clip-path masks, chapter state, and refresh-aware layout measurements.
- **Inline SVG displacement mapping** gives the colour chapter a liquid distortion on its radial mask.
- Locomotive Scroll v5 was evaluated but not layered on top: it already wraps Lenis, so using both would duplicate the smooth-scroll engine. Its viewport-progress and parallax concepts informed the experience; the custom pinned scenes remain with ScrollTrigger.

## Run locally

Open `index.html` in a modern browser, or serve the repository root:

```bash
python -m http.server 8080
```

Then visit http://localhost:8080.

## Customise

Replace the studio proposition, service copy, palette variables in `:root`, contact email, and the procedural K-shaped object in `initScene()`. The contact email is a template placeholder.

## Technical notes

Three.js, GSAP, ScrollTrigger and Lenis are loaded from public CDNs. The 3D scene is progressive enhancement: the editorial site remains readable if WebGL is unavailable. No build step or package installation is required.

## Quality

`kasane/tests/smoke.cjs` checks the 3D scene setup, positive bevel geometry, transparent renderer, scroll libraries, distinctive chapter timelines, responsive behaviour, Japanese annotations and project-enquiry path.
