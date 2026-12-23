# KYO — The Golden Current

An image-led visual identity built around portraiture, water, and movement. The art direction combines near-black surfaces, warm porcelain typography, and a restrained koi-orange accent.

## Experience

- **Protected hero:** React-rendered portrait, thermal/liquid reveal, chrome mode, pointer depth, and drag interaction.
- **Portal Descent:** two distinct scroll-controlled spatial passages, with a CSS depth fallback when WebGL is unavailable.
- **Cylindrical archive:** six image/poster frames arranged around a 3D cylinder and rotated by vertical scroll.
- **Local frame preview:** visitors can replace up to six gallery frames with local images. Files are previewed in-browser and are not uploaded.
- **Accessibility:** reduced-motion layout and a CSS gallery fallback.

## Regression checks

Run:

\`\`\`sh
node --test tests/regression.test.mjs
\`\`\`

See REGRESSION.md for the desktop/mobile browser checklist and refinement loop.

## Development

This is a browser-first Cloudflare Worker serving a single HTML document from worker.js.

## Deploy

\`\`\`sh
npx wrangler deploy
\`\`\`

Live: https://kyo.ramans.workers.dev
