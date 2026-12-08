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


## Current live interaction details
- Header wordmark has a heavier stroke so the final "T" stays legible.
- Portrait hero uses a right-side image panel on desktop, with a separate left-side headline column; tablet/mobile return to a full-bleed hero.
- The five-step custom order enquiry is prefilled from lookbook links and captures garment, fit, sizing, fabric source/condition/length, colour, craft, occasion, deadline, delivery and customer contact.
- Custom measurements show garment-specific fields in centimetres or inches; missing measurements can be left blank for the tailor to guide later.
- The enquiry generator formats the customer's selections into a WhatsApp brief. Customers then send any reference photos in the same WhatsApp conversation. The form does not calculate a quote or confirm order acceptance.
- No shopping bag/checkout is enabled: Ornate has not provided a catalogue of purchasable SKUs, live stock, variant prices or payment/fulfilment rules. The enquiry-first flow avoids pretending those exist.


## Recent interaction and enquiry upgrades

- Desktop image crops use per-image focal points so portrait photos keep the subject's face and upper silhouette in view.
- Featured looks can be added to a persistent, device-local **My bag** enquiry shortlist. The shortlist is not a checkout, does not reserve stock and does not take payment.
- The bespoke builder captures garment type, lookbook reference, silhouette, fit, quantity, selected alterations, standard size or body measurements, measurement unit, fabric source/type/condition, available fabric length and width, colour, border/pallu/trims, lining, embroidery, neckline, sleeve, occasion, due date, budget, delivery destination and customer contact details.
- Reference-photo selection shows the selected filenames in the brief. The website does not upload those images; customers are prompted to attach the fabric, existing garment and inspiration photos in the WhatsApp conversation after it opens.
- The custom brief is assembled into a structured WhatsApp message for the studio to review. It is an enquiry, not an automatically accepted order or price quote.
- The featured horizontal rail and service ticker pause during hover, touch, wheel and keyboard interaction, then resume where appropriate. The motion respects `prefers-reduced-motion`.
- All primary WhatsApp labels use **Chat with us**.

## Customer journey: saved looks → custom brief → WhatsApp

1. Visitors browse the homepage reel or full lookbook. Both rails move automatically, pause while hovered/focused/dragged/touched, and resume after interaction.
2. **Add to bag** saves or removes a design from a local shortlist. The bag count is the number of saved designs, not garment quantity; it is not a checkout, stock reservation or payment cart.
3. **Continue to garment brief** opens the five-step enquiry: garment and design changes, size and measurements, cloth and finishing, occasion and delivery, then customer contact.
4. The brief includes saved lookbook designs, quantity, standard/custom sizing, measurement units, fabric source/type/condition, cloth length and width, border/pallu, lining, alterations, occasion, deadline, delivery destination and contact preferences.
5. The customer reviews the generated WhatsApp message and presses Send. Reference-photo selections are not uploaded by the form; the customer attaches the photos in the opened WhatsApp chat. Ornate confirms feasibility, price, fitting and timeline directly.

The shortlist is stored in the visitor's browser using local storage. It is not synced across devices.
