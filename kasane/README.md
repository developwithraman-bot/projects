# KASANE — Stories in layers

An editorial, scroll-led 3D product-storytelling template for design-led brands.

**Live direction:** Japanese-inspired restraint, bold typography, warm paper, deliberate RGB colour accents and a tactile 3D object study.

## Experience
- Five chapters: introduction, philosophy, construction, character and project enquiry.
- Persistent Three.js product sculpture that remains visible through every chapter, with eased camera/viewpoint changes tied to scroll position, pointer rotation and subtle idle motion.
- Custom KASANE SVG wordmark and favicon, deployed with the static site.
- Lenis smooth scrolling and GSAP / ScrollTrigger choreography.
- Responsive editorial layouts and reduced-motion support.
- Single-file static build; no build step or package installation required.

## Run locally
Open `index.html` in a modern browser, or serve the repository root:

```bash
python -m http.server 8080
```

Then visit http://localhost:8080.

## Customise
Replace the KADO product story, copy, palette variables in `:root`, and the procedural object in `initScene()`. The 3D object is intentionally self-contained so client projects can swap its geometry without changing the scroll narrative.

## Technical notes
Three.js, GSAP, ScrollTrigger and Lenis are loaded from public CDNs. The 3D scene is progressive enhancement: the editorial site remains readable if WebGL is unavailable. No PARALLAX files are copied or modified; this project independently reuses the broader WebGL / depth-first interaction approach.

## Status
Scroll-linked 3D chapter choreography and brand assets are implemented. Automated smoke checks and the Cloudflare deployment run on each KASANE change.
