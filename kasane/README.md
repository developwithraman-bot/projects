# KASANE — Stories in layers

An independent digital story studio website and lead-generation experience. KASANE helps design-led brands turn products and ideas into memorable digital experiences through strategy, visual design, motion and interactive 3D.

**Live direction:** Swiss International Typographic Style (Modern 2.0): mathematical asymmetric grids, oversized cropped sans-serif typography, hard-edged RGB blocks, translucent overlays and disciplined negative space.

## Experience
- A clear studio proposition and project-enquiry path: belief, method, visual language and contact.
- Five chapters that explain what KASANE does, how it works and how to start a project.
- A single persistent Three.js K-shaped layered sculpture, rendered in a reserved central column. Editorial copy sits in separate left and right grid rails, so text does not sit on top of the render.
- Scroll-linked camera changes, pointer-driven viewpoint shifts, exploded construction layers and smooth reassembly across the five chapters.
- Chapter-aware object labels keep the 3D study connected to the story currently on screen.
- Procedural geometry, layered material treatment, directional/rim lighting and a restrained idle motion pass.
- Custom KASANE SVG wordmark and favicon, deployed with the static site.
- Lenis smooth scrolling and GSAP / ScrollTrigger choreography.
- Responsive editorial layouts with a dedicated compact-screen camera and render frame, plus reduced-motion support.
- Restrained Japanese typography and annotations (間, 構想, 造形, 動き) complement the Swiss grid without turning the site into a themed pastiche.
- Single-file static build; no build step or package installation required.

## Run locally
Open `index.html` in a modern browser, or serve the repository root:

```bash
python -m http.server 8080
```

Then visit http://localhost:8080.

## Customise
Replace the studio proposition, service copy, palette variables in `:root`, contact email, and the procedural K-shaped object in `initScene()`. The contact email is a template placeholder. The 3D object is self-contained so client projects can swap its geometry without changing the scroll narrative.

## Technical notes
Three.js, GSAP, ScrollTrigger and Lenis are loaded from public CDNs. The 3D scene is progressive enhancement: the editorial site remains readable if WebGL is unavailable. No PARALLAX files are copied or modified; this project independently reuses the broader WebGL / depth-first interaction approach.

## Status
Swiss Modern 2.0 art direction, transforming 3D chapter choreography and matching brand assets are implemented. Automated smoke checks and Cloudflare deployment run on each KASANE change.
