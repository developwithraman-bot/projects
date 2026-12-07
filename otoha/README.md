# OTOHA — Thoughtful Audio, Made Personal

OTOHA is a Japanese-inspired audio company concept and full-stack storefront. The original KASA:NE particle system remains as the **Sound Lab** product visualization feature; the main customer journey is a responsive audio shop.

## Customer experience
- Responsive shop header, hero, product collection, category filters, search, editorial product story, customer benefits, newsletter and footer.
- Four curated product studies: true-wireless earbuds, over-ear headphones, wired in-ear monitors and a portable Bluetooth speaker.
- Product imagery is served through same-origin media routes, cached by the Worker and reused by the Three.js texture loader. The particle field has increased sampling density and suppresses near-white studio-paper pixels.
- The original WebGL shaders, GSAP ScrollTrigger sequence, cursor-focused zoom, recenter, particle/solid modes, chapter rail, theme mode and mobile tilt remain in the Sound Lab.
- Public-facing Japanese lettering and the old click-to-open language popovers have been removed.

## Full-stack store
- Cloudflare Worker handles same-origin /api endpoints.
- Cloudflare D1 database: otoha-store, bound as DB.
- Product catalogue, carts, cart lines, order requests, order line snapshots, newsletter signups and rate-limit counters are stored in D1.
- Guest carts persist through a browser-generated UUID. The backend owns product prices, validates quantities and customer fields, recalculates totals server-side, and saves each order with its item snapshots in a D1 batch.
- Checkout currently creates an **order request** with status awaiting_confirmation. It does not take payment or mark orders paid. Configure a payment provider and merchant credentials before accepting real payments.
- Newsletter signups and order requests are rate limited. The API only accepts same-origin browser calls.

## Image references
This is a fictional brand concept. Reference photographs show third-party products and remain the property of their respective owners:
- Skullcandy Dime wireless earbuds — https://skullcandy.ae/
- Beyerdynamic DT 900 PRO X over-ear headphone reference — https://www.editions-oreilly.fr/shop/produit/beyerdynamic-dt-900-pro-x
- Enya Music wired in-ear monitor reference — https://enyamusicglobal.com/
- Portable speaker image reference — https://unsplash.com/

For commercial resale or a live branded shop, replace these images with licensed or commissioned OTOHA photography, verify all specifications and prices, and replace illustrative catalogue copy with real inventory data.

## Deploy and verify
GitHub Actions runs OTOHA smoke checks and deploys the Worker using the repository's DEVELOPWITHRAMAN and CLOUDFLARE_ACCOUNT_ID secrets. The production D1 binding is declared in wrangler.toml.

## Visual direction
- The full-viewport particle object is the primary hero; the catalogue follows as an asymmetrical editorial layout.
- The palette uses mineral black, warm ivory and muted brass. Typography uses only system serif fallbacks, upright and horizontal throughout the artwork.
- The canvas and hero share viewport dimensions so the 3D product forms retain their intended proportions on desktop and touch screens.
