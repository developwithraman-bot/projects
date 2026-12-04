# The Spark of Creation

A full-bleed, scroll-led portfolio experience built around Michelangelo's *Creation of Adam*.

## Experience

- One monumental artwork fills the browser viewport.
- Native scrolling drives a slow, continuous zoom toward the fingertips.
- Four short editorial passages appear and disappear at deliberate scroll thresholds.
- Minimal studio signature and live progress indicator; no section menu, project-card grid or button-heavy interface.
- GSAP ScrollTrigger uses scrubbed, reversible motion without taking over native scroll.
- Responsive crop and typography for phones, plus reduced-motion support.

## Stack

React 19, TypeScript, Vite, GSAP 3 and ScrollTrigger.

## Run locally

~~~bash
cd aura-one
npm install
npm run dev
~~~

Build:

~~~bash
npm run check
npm run build
npm run preview
~~~

## Main artwork

The hero image is a Wikimedia Commons reproduction of Michelangelo's *Creation of Adam*, circa 1511:
https://commons.wikimedia.org/wiki/File:Michelangelo,_Creation_of_Adam_01.jpg

The Commons file page identifies the reproduction as a faithful image of a public-domain two-dimensional artwork. Check local reuse rules if redistributing the image separately.

## Optional cinematic development notes

docs/CREATION-PIPELINE.md preserves the earlier modular video concept and FFmpeg commands as a separate future direction. The current website does not load video or image-sequence assets; its interaction is a single-image scroll zoom.

## Deployment

Standalone project in the projects monorepo:
https://aura-one.ramans.workers.dev/

The existing GitHub Actions deployment uses the DEVELOPWITHRAMAN and CLOUDFLARE_ACCOUNT_ID repository secrets. AURELLE and EMBERFALL are separate projects and are not changed by this app.
