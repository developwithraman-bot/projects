# MORROW — Contemporary Wardrobe

A separate editorial fashion storefront for a contemporary clothing and accessories label.

## Stack
- Static HTML, CSS and JavaScript
- Cloudflare Workers Static Assets
- Browser localStorage for the demo shopping bag

## Preview
The storefront includes responsive navigation, editorial campaign sections, product categories and filters, add-to-bag interactions, a local bag drawer, basic product search and a newsletter demo.

## Commerce status
This is a visual storefront prototype. Checkout does not collect payment or create orders. Product imagery and prices are illustrative demo content. Replace with owned or licensed product photography and confirmed catalogue data before commercial launch. Newsletter form does not store email addresses.

## Cloudflare
- Worker: `morrow`
- Git repository: `developwithraman-bot/projects`
- Branch: `main`
- Root directory: `/morrow`
- Build command: leave empty
- Deploy command: `npx wrangler deploy`
- Build watch path: `morrow/**`

Deployments run from the MORROW directory and use `wrangler.jsonc`.
