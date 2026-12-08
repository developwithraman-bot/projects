# Ornate – The Fashion Loft

Multi-page editorial boutique website for Ornate, Kolkata, built around the brand's supplied photography and a bespoke-enquiry-led customer journey.

## Live website
https://ornate.ramans.workers.dev

## Pages
- `/` — Home
- `/collections/` — Filterable visual lookbook
- `/bespoke/` — Made-to-measure, saree recreation, embroidery, urgent orders and enquiry form
- `/story/` — Founders' story
- `/visit/` — Address, hours, map and appointment request
- `/size-guide/` — Measurement guide
- `/faq/` — Orders, appointments and shipping FAQs

## Supplied brand photography
- `assets/brand/ornate-logo.webp` — Ornate logo
- `assets/hero/yellow-occasion-look.webp` — Yellow occasion outfit in a garden; homepage hero
- `assets/lookbook/lilac-embroidered-drape.webp` — Lilac embellished drape
- `assets/lookbook/pastel-lehenga-yellow-drape.webp` — Pastel skirt with yellow drape
- `assets/lookbook/midnight-evening-look.webp` — Black layered evening outfit
- `assets/details/red-embroidery.webp` — Red textile with decorative embroidery and beadwork
- `assets/studio/fabric-selection.webp` — Folded fabrics and sarees
- `assets/studio/fabric-rail.webp` — Fabric and lace rail

The navy outfit photo is kept in the repository but not displayed because it includes baked-in text and a visible crop seam. The site does not invent a before/after recreation pair.

## Adding or replacing photographs
Upload files to the matching path under `assets/`, preserving the filename and extension. The live Worker now uses Cloudflare native static assets, so after changing photographs or page files, run a new Worker asset deployment to attach the updated manifest. The files remain in this GitHub repository as the editable source.

## Enquiry behaviour
Custom order and appointment forms prepare a WhatsApp message to +91 99032 09022. The customer reviews and sends the message. The forms do not create a paid order or a confirmed appointment. Price, availability, fitting and delivery are confirmed by the Ornate team.

## Deployment
Worker name: `ornate`
Live URL: `https://ornate.ramans.workers.dev`
Worker entry: `worker.js`
Static asset binding: `ASSETS`
Cloudflare serves the attached asset manifest directly, without a per-request GitHub fetch.

## Visual framing and motion
Portrait image focal points are set per supplied photo so desktop hero and editorial crops prioritise faces and upper-body styling. The home look rail glides continuously, pauses on hover/touch/focus/manual pause, and resumes after interaction. The studio ticker has the same interaction-aware pause behaviour. Reduced-motion preferences disable autoplay.
