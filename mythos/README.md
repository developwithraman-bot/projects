# MYTHOS — Museum of Myth

An immersive, scroll-led digital museum exploring classical mythology and Renaissance art through full-bleed paintings, parallax and carefully choreographed motion.

## Experience

- Four full-bleed painting chapters: Creation of Adam, Galatea, Apollo and Daphne, and Birth of Venus.
- One persistent visual stage with scroll-linked transitions and camera movement.
- Editorial passages and restrained typography layered around the artwork.
- Responsive image crops, touch handling and reduced-motion support.

## Stack

React 19, TypeScript, Vite, GSAP 3 and ScrollTrigger.

## Run locally

```bash
cd mythos
npm install
npm run dev
```

Build and check:

```bash
npm run check
npm run build
```

## Deployment

The project-specific GitHub Actions workflows build and deploy the `mythos` Cloudflare Worker when this directory changes.

Live site: https://mythos.ramans.workers.dev
