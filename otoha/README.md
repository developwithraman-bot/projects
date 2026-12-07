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
The current monochrome reference set uses:
- Wireless earbuds — Pexels, https://www.pexels.com/photo/minimalist-wireless-earbuds-on-black-surface-30009009/
- Over-ear headphones — Pexels, https://www.pexels.com/photo/black-and-silver-headphones-on-black-surface-3721941/
- Wired in-ear monitors — Pexels, https://www.pexels.com/photo/close-up-of-stylish-in-ear-headphones-on-textured-background-37217131/
- Portable Bluetooth speaker — Pexels, https://www.pexels.com/photo/a-close-up-shot-of-a-portable-bluetooth-speakers-4917455/

The Worker proxies and caches the image files through same-origin /media routes. Pexels currently marks these source pages as free to use; confirm current license terms for the intended deployment, and replace reference photos with owned or client-approved assets before presenting the shop as a live branded catalogue. Verify all specifications and prices before selling.

## Deploy and verify
GitHub Actions runs OTOHA smoke checks and deploys the Worker using the repository's DEVELOPWITHRAMAN and CLOUDFLARE_ACCOUNT_ID secrets. The production D1 binding is declared in wrangler.toml.

## Visual direction
- Premium, pitch-black editorial storefront with a minimal monochrome base and restrained chapter-specific colour in typography.
- Agency FB is the preferred display face when installed; Barlow Condensed is the web fallback, with Barlow for longer reading text.
- The four-study hero retains image-to-image particle dissolves, but the projection is flat: no Z-axis displacement, perspective sizing, cursor parallax, rotation, touch tilt or depth zoom.
- The product catalogue remains an asymmetrical editorial grid with high-contrast monochrome photography.
- Particle density remains 600×360 on desktop and 320×192 on mobile. The count shown is the actual geometry vertex count.
