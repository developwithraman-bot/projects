# The Spark of Creation

A motion-static creative portfolio built around Michelangelo's Creation of Adam and monumental Roman Neo-Classical architecture.

## Experience
- 550vh native-scroll journey with a 100svh sticky cinematic viewport.
- Four synchronized acts: The Spark, The Pantheon Colonnade, The Oculus, and The Celestial Forum.
- Canvas-based WebP frame scrubbing with a bounded decoded-bitmap LRU cache (six frames on mobile, twelve on desktop).
- All-I-frame MP4 fallback, then a graceful poster mode while the generated footage is pending.
- GSAP ScrollTrigger with native browser scrolling and reversible scrub progress.
- Accessible HTML overlays, project links, magnetic CTA, subtle project-card tilt and Roman-numeral progress.
- Responsive layout and prefers-reduced-motion support.

## Stack
React 19, TypeScript, Vite, GSAP 3, ScrollTrigger, HTML5 Canvas/Video and FFmpeg/libwebp.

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

## Media
The site is viewable before the AI footage is generated. It uses a still artwork reference and CSS-built architectural fallback scenes until a valid WebP frame manifest or fallback video exists.

Read:
- docs/CREATION-PIPELINE.md
- docs/ASSET-GUIDE.md
- public/media/README.md

Expected layout:
~~~text
public/media/
  sequence-all-i.mp4
  frames/
    manifest.json
    frame_0001.webp
    ...
    frame_0360.webp
~~~

The manifest must declare ready=true and count=360 before the canvas engine downloads the frame sequence. If the manifest is absent or not ready, the app attempts the MP4 fallback and then uses poster mode.

For remote hosting, set VITE_MEDIA_BASE_URL to the media origin at build time. That origin must serve the same /frames/manifest.json and /frames/frame_0001.webp path structure with CORS headers for the website.

## Contact placeholder
Replace CONTACT_EMAIL in src/App.tsx with the intended contact address. It is currently hello@example.com.

## Deployment
This remains the standalone aura-one project in the projects monorepo:
https://aura-one.ramans.workers.dev/

The existing GitHub Actions deployment uses DEVELOPWITHRAMAN and CLOUDFLARE_ACCOUNT_ID. No changes are made to AURELLE or EMBERFALL.

## Reference
The static fallback references a Wikimedia Commons reproduction of Michelangelo's Creation of Adam:
https://commons.wikimedia.org/wiki/File:Creation_of_Adam_Michelangelo.jpg

The Commons file page labels the reproduction public domain. The AI shots are creative reinterpretations, not documentary footage or a reconstruction of the Sistine Chapel.