# Ornate – The Fashion Loft

A multi-page editorial boutique website for Ornate, Kolkata. Designed around the real images supplied for the project and inspired by the motion and editorial hierarchy in the AURELLE project.

## Live site
https://ornate.ramans.workers.dev

## Pages
- `/` — Home
- `/collections/` — Filterable visual lookbook
- `/bespoke/` — Made-to-measure, saree recreation, embroidery, urgent orders and enquiry form
- `/story/` — Shruti Modi & Sonia Jaiswal's founders' story
- `/visit/` — Address, hours, map and appointment request
- `/size-guide/` — Measurement reference and cm/in preference toggle
- `/faq/` — Custom order, appointment and shipping FAQs

## Brand assets already included
The supplied images that were in the project root have been organised into these paths:

| File | Visible content / usage |
|---|---|
| `assets/brand/ornate-logo.webp` | Supplied Ornate wordmark image |
| `assets/hero/yellow-occasion-look.webp` | Yellow occasion outfit in a garden; homepage hero |
| `assets/lookbook/lilac-embroidered-drape.webp` | Lilac embellished draped outfit |
| `assets/lookbook/pastel-lehenga-yellow-drape.webp` | Pastel skirt with yellow drape |
| `assets/lookbook/navy-embroidered-occasion.webp` | Supplied navy outfit image retained in assets but excluded from the live lookbook because the photograph contains baked-in text and a visible crop seam |
| `assets/lookbook/midnight-evening-look.webp` | Black layered evening outfit |
| `assets/studio/fabric-selection.webp` | Basket with folded sarees and colourful textiles |
| `assets/studio/fabric-rail.webp` | Fabric and lace options on a studio rail |
| `assets/details/red-embroidery.webp` | Red fabric with decorative embroidery and beadwork |

The gallery descriptions are written to match what is visible in these photographs. The site does not present a fabricated before/after transformation pair or claim a garment's material or availability unless the boutique confirms it.

## Add or replace photos
Replace an existing named image at the same path to update that placement. Keep the extension and filename exact. To add a new lookbook photograph, upload it into `assets/lookbook/` and add a matching `article.gallery-card` in `collections/index.html` with its category, alt text and WhatsApp enquiry label.

Recommended:
- Hero and editorial photos: 1600px wide or larger.
- Lookbook images: portrait 3:4 or 4:5.
- WebP or AVIF preferred; keep file size as low as practical without visible quality loss.
- Use accurate, descriptive alt text.
- Avoid putting customer names or private information in filenames.

## Enquiry behaviour
Custom order and appointment forms prepare a structured WhatsApp message to +91 99032 09022. The customer reviews and sends it. Form submission does not create a paid order or a confirmed appointment. Availability, price, delivery, shipping and fit details are confirmed by the Ornate team.

## Deploy
Worker: `ornate`
Wrangler config: `wrangler.toml`
Worker entry: `worker.js`
Hosting: Cloudflare Workers on `ornate.ramans.workers.dev`
Source of static files: this folder on the public GitHub repository.

The Worker serves static HTML, CSS, JavaScript and image files from this folder. After adding/replacing a photo in GitHub, edge cache may take up to five minutes to refresh.
