# OTOHA — Thoughtful Audio, Made Personal

OTOHA is a Japanese-inspired audio company concept and full-stack storefront. The original KASA:NE particle system remains as the **Sound Lab** product visualization feature; the main customer journey is a responsive audio shop.

## Customer experience
- Responsive shop header, hero, product collection, category filters, search, editorial product story, customer benefits, newsletter and footer.
- Four curated product studies: true-wireless earbuds, over-ear headphones, wired in-ear monitors and a portable Bluetooth speaker.
- Product imagery is served through same-origin media routes, cached by the Worker and reused by the Three.js texture loader. The particle field uses a denser 600×360 desktop grid and 320×192 mobile grid, suppressing near-white and near-black studio backgrounds while keeping the particle counter tied to the actual geometry vertex count.
- The original WebGL shaders, GSAP ScrollTrigger sequence, cursor-focused zoom, recenter, particle/solid modes, chapter rail and mobile tilt remain in the Sound Lab.
- Public-facing Japanese lettering and the old click-to-open language popovers have been removed.

## Full-stack store
- Cloudflare Worker handles same-origin /api endpoints.
- Cloudflare D1 database: otoha-store, bound as DB.
- Product catalogue, carts, cart lines, order requests, order line snapshots, newsletter signups and rate-limit counters are stored in D1.
- Guest carts persist through a browser-generated UUID. The backend owns product prices, validates quantities and customer fields, recalculates totals server-side, and saves each order with its item snapshots in a D1 batch.
- Checkout currently creates an **order request** with status awaiting_confirmation. It does not take payment or mark orders paid. Configure a payment provider and merchant credentials before accepting real payments.
- Newsletter signups and order requests are rate limited. The API only accepts same-origin browser calls.

## Image references
The current projection set uses dark, monochrome product photography with clear silhouettes and controlled highlights:
- Wireless earbuds — Pexels, https://www.pexels.com/photo/close-up-of-wireless-earphones-16229165/
- Over-ear headphones — Unsplash, https://unsplash.com/photos/black-and-silver-headphones-on-black-surface-Ql3TP3pDSRM
- Wired in-ear monitors — Pexels, https://www.pexels.com/photo/close-up-of-stylish-in-ear-headphones-on-textured-background-37217131/
- Portable speaker — Vifa Reykjavik product photography, https://vifa.jp/products.html

The Worker proxies and caches these source images under same-origin /media routes. For commercial resale or a live branded shop, confirm each asset's license and replace reference photography with licensed or commissioned OTOHA product images. Verify all specifications and prices before selling.

## Deploy and verify
GitHub Actions runs OTOHA smoke checks and deploys the Worker using the repository's DEVELOPWITHRAMAN and CLOUDFLARE_ACCOUNT_ID secrets. The production D1 binding is declared in wrangler.toml.

## Visual direction
- The full-viewport particle object is the primary hero; the catalogue follows as an asymmetrical editorial layout.
- The palette is graphite, smoked silver and slate with a restrained cool undertone; no neon gradients or glow panels.
- Typography uses system serif fallbacks, upright and horizontal throughout the artwork.
- The hero canvas matches viewport dimensions. Particle density is increased substantially on desktop and mobile, with a real geometry point count shown in the interface.
