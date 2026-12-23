# KYO — The Golden Current

An image-led visual identity built around portraiture, water and movement. The art direction combines near-black surfaces, warm porcelain typography and a restrained koi-orange accent.

## Experience

- **Protected hero:** React-rendered portrait, thermal/liquid reveal, chrome mode, pointer depth and drag interaction.
- **Single image carousel:** five image studies, previous/next controls, keyboard navigation and touch/mouse swiping.
- **Responsive:** desktop and mobile layouts with reduced-motion support.
- **No portal system:** no pinned scroll sequence, spatial tunnel, cylindrical gallery or extra WebGL canvas.

## Regression checks

Run from the kyo directory:

    node --test tests/regression.test.mjs

The suite fingerprints the original hero markup, React composition, shader module and core hero styles to prevent unintended changes. It also verifies the one-carousel structure and that the old portal/gallery systems remain absent.

See REGRESSION.md for the browser regression checklist.

## Development

This is a browser-first Cloudflare Worker serving a single HTML document from worker.js.

## Deploy

    npx wrangler deploy

Live: https://kyo.ramans.workers.dev
