# AURA One — cinematic headphone experience

A full-bleed, scroll-driven product film for a fictional flagship wireless headphone. This is a separate app inside the \`projects\` monorepo and does not import, build, or modify AURELLE or EMBERFALL.

## Experience

The page is structured as seven chapters. On desktop, each chapter pins to the viewport while its copy, the product camera, and supporting elements respond to scroll progress.

1. **Reveal** — dark product reveal, oversized split headline, orbital lighting, and scroll cue.
2. **Craft** — component separation, material callouts, and close-up product language.
3. **Technology** — adaptive-noise story, signal lines, and animated data readout.
4. **In Motion** — scroll-scrubbed lifestyle video slot with an atmospheric fallback.
5. **Details** — horizontally translated detail gallery with CSS material studies and hover glints.
6. **Specs** — count-up figures and precise typographic data layout.
7. **Finale** — full product return and one understated early-access CTA.

## Stack

- Vite + React + TypeScript
- Three.js for the persistent 3D product, PBR materials, cinematic lighting, floating particles, custom GLSL film grain, and restrained desktop bloom
- Optional GLB loading through Three.js GLTFLoader, with a procedural headphone model as the no-asset fallback
- GSAP + ScrollTrigger for pinning, camera/story progress, count-ups, and horizontal gallery motion
- Lenis for desktop smooth scrolling
- Responsive native touch scrolling on smaller screens
- Reduced-motion fallback, keyboard-focus styling, semantic sections, and a skip link

## Run locally

\`\`\`bash
cd aura-one
npm install
npm run dev
\`\`\`

Run checks and a production build:

\`\`\`bash
npm run check
npm run build
npm run preview
\`\`\`

The local development URL is printed by Vite (normally \`http://localhost:5173\`).

## Deploy as its own Cloudflare Worker

Create a **new** Cloudflare Workers Builds project for this app. Do not reuse AURELLE's existing Worker.

| Setting | Value |
| --- | --- |
| Git repository | \`developwithraman-bot/projects\` |
| Branch | \`main\` |
| Root directory | \`/aura-one\` |
| Build command | \`npm install --no-audit --no-fund && npm run build\` |
| Deploy command | \`npx wrangler deploy\` |
| Worker name | \`aura-one\` |
| Watch paths | \`aura-one/*\` |

The app's \`wrangler.jsonc\` publishes the generated \`dist/\` directory as static assets. The included GitHub Actions workflow runs the TypeScript check and production build when files under \`aura-one/\` change. It is a quality check, not a deployment. Configure Cloudflare to create the actual deployment.

## Add the production 3D model

The scene works without external 3D assets. To replace the procedural stand-in, add:

\`public/models/aura-one.glb\`

The GLB should be authored at a real-world scale with the front faces of the earcups facing +Z, centered between the cups, and an overall height of about 3.4 Three.js world units. Use separate named nodes with pivots:

- \`Headband\`
- \`Cup_L\`
- \`Cup_R\`

The loader uses those names to separate the cups during the Craft chapter. If those names are missing, the model still renders and rotates, but the exploded-view offsets are skipped.

Suggested delivery: glTF 2.0 binary (.glb), 80k–180k triangles, 2K PBR textures, packed ORM maps, tangent-space normal map, no embedded animation, target under 8 MB. Apply transforms, use clean weighted normals, keep material count under 8, and place pivots at the hinges. The current procedural headphone remains the fallback if the file is absent or cannot be loaded.

## Add the scroll-scrubbed film

Place the web encode at:

- \`public/media/aura-motion.mp4\` — 1920×1080, 16:9, 24 fps, 8–10 seconds, H.264 MP4, silent, fast-start/moov atom at the beginning, keyframe every 12–24 frames, target 8–14 Mbps.
- \`public/media/aura-motion-poster.jpg\` — 3840×2160, high-quality JPEG poster.

The clip should be one continuous camera move with no hard cuts. The page assigns \`video.currentTime\` from the Motion chapter's ScrollTrigger progress. A CSS-generated atmosphere remains visible when the video is missing or cannot decode.

## Visual asset specifications and generation prompts

See [docs/ASSET-GUIDE.md](docs/ASSET-GUIDE.md) for exact prompts and export settings for the GLB, motion film, poster, and detail stills.

## Content that must be validated before a real product launch

AURA One is a concept product. The current values shown on the page — 48-hour battery life, 42 dB noise reduction, 5-minute quick charge, and 280 g weight — are placeholders for visual storytelling, not tested specifications. Replace them with verified engineering and regulatory data before presenting the page as a real product. Replace the \`hello@auraone.example\` mailto address with a real contact or early-access endpoint before publishing.

## Timing and design tuning

- Chapter pin length is controlled by the \`end: "+=105%"\` ScrollTrigger values in \`src/App.tsx\`. Increase the percentage to let a scene breathe longer.
- The global scroll-to-product animation mapping lives in the \`aura:scroll\` event payload and the render loop in \`src/HeadphoneScene.tsx\`.
- Exploded-view distance is controlled by the \`explode\` offsets in \`HeadphoneScene.tsx\`.
- Color, typography, spacing, and responsive cutovers live in \`src/styles.css\`.
- The desktop bloom strength and threshold are set near the EffectComposer setup in \`HeadphoneScene.tsx\`.
- To reduce motion, test with the operating system's \`prefers-reduced-motion\` setting. The mobile layout deliberately uses native scrolling instead of pinned scenes.
