# OTOHA — Sound in Motion

OTOHA is a Japanese-inspired audio brand concept built by adapting the complete KASA:NE interactive particle experience.

## Experience
- Four product chapters: true-wireless earbuds, over-ear headphones, wired in-ear monitors and a portable speaker.
- The original KASA:NE Three.js/WebGL particle engine, image sampling, shader transitions and GSAP ScrollTrigger choreography are preserved.
- Cursor-anchored zoom, recenter, particle/solid modes, chapter navigation, theme control and mobile motion tilt are retained.
- Product photography is loaded through same-origin Worker media routes. The Worker fetches and caches the remote image sources, avoiding cross-origin texture restrictions in WebGL.

## Image references
The four product photographs are visual references for this fictional brand concept. Their respective product names and image rights remain with their owners:
- Skullcandy Dime wireless earbuds — https://audiospares.co.uk/products/replacement-skullcandy-dime-earbud-charging-case
- beyerdynamic Amiron Wireless Copper headphones — https://global.beyerdynamic.com/p/amiron-wireless-copper
- Headphone Zone x KZ Thunder wired IEMs — https://www.headphonezone.in/products/headphone-zone-x-kz-thunder
- JBL portable Bluetooth speaker — https://unsplash.com/photos/red-jbl-portable-speaker-mS95of4-oV0

For commercial resale, replace these reference photographs with licensed or commissioned product photography.

## Deploy
GitHub Actions deploys this project to the Cloudflare Worker named `otoha` using the repository's existing `DEVELOPWITHRAMAN` and `CLOUDFLARE_ACCOUNT_ID` secrets.
