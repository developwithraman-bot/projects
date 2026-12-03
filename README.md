# AURELLE

AURELLE is an editorial fashion storefront built with Next.js 15, React 19, TypeScript, and OpenNext for Cloudflare Workers.

## Current storefront

- Responsive editorial homepage and mobile navigation
- Curated 12-piece FW26 edit, product detail pages, and quick-view modal
- Continuous wardrobe reel with native touch scrolling and reduced-motion support
- Search, category filters, featured sorting, and price sorting
- Size selection, persistent browser shopping bag, quantity controls, and toast feedback
- Checkout preview with client-side field validation and clearly disclosed demo-only behavior
- Supabase catalogue read with a local catalogue fallback

## Important launch status

This repository currently ships a **frontend storefront preview**, not a complete transactional e-commerce service.

- Checkout does not create an order, store delivery details, or collect payment.
- No payment provider is connected.
- Customer accounts are placeholders; authentication is not enabled.
- Newsletter signup is not connected to an email service.
- Shipping charges, delivery timelines, taxes, and return policy must be confirmed as business rules before orders open.
- Product photography and product data must be checked against actual inventory and usage rights before public sale.

Do not advertise checkout as live until order creation, server-side validation, stock reservation, payment confirmation, order emails, refunds, and operational handling are implemented and tested.

## Local setup

Requirements: Node.js 20 or 22 and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

Set these in `.env.local` for local work and in **Cloudflare Workers Builds → Settings → Variables and Secrets** for production builds:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

These are public client-side Supabase values. Never put a Supabase service-role key or other server secret in a `NEXT_PUBLIC_*` variable or commit it to Git.

If either variable is missing or the catalogue request fails, the storefront falls back to the local catalogue in `app/lib/catalog.ts`.

## Cloudflare deployment

The repository is configured for the existing Worker named `projects` in `wrangler.jsonc`.

Cloudflare Workers Builds should use:

- Repository: `developwithraman-bot/projects`
- Branch: `main`
- Root directory: `/`
- Build command: `npx @opennextjs/cloudflare build`
- Deploy command: `npx @opennextjs/cloudflare deploy`

For a manual deployment from a configured local environment:

```bash
npm install
npm run check
npm run deploy:cloudflare
```

Do not change the Worker name or compatibility settings without checking the existing Cloudflare Worker configuration first.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run check
npm run build:cloudflare
```

The Cloudflare build is the deployment build. A successful GitHub commit alone does not mean the Worker deployed; confirm the corresponding **Workers Builds** check is completed successfully and then smoke-test the live URL.

## Pre-launch checklist

- [ ] Confirm all product names, prices, sizes, stock, descriptions, and photos against real inventory.
- [ ] Confirm rights to use every product and editorial image.
- [ ] Configure the Supabase production environment and verify public read policies for the catalogue.
- [ ] Confirm shipping, tax, delivery, and returns rules.
- [ ] Connect and test order creation, payment provider, payment webhooks, refunds, and transactional email before accepting real orders.
- [ ] Implement customer authentication before presenting account features as available.
- [ ] Connect newsletter signup to a consent-aware email service or keep it marked as coming soon.
- [ ] Test desktop, iOS Safari, and Android Chrome, including product images, touch carousel, cart persistence, and all routes.
- [ ] Verify the latest Cloudflare build and production smoke tests.

## Design principles

Editorial restraint, accessible interactions, responsive layouts, motion that respects reduced-motion preferences, and no secrets committed to source control.
