# AURELLE

A premium editorial fashion storefront built with Next.js 15, React 19, TypeScript and the OpenNext Cloudflare adapter.

## Deployment status

The frontend preview is ready for a Cloudflare Workers deployment. The catalogue, product pages, responsive navigation, quick view, local shopping bag, search, category filters, price sorting and editorial motion are implemented.

This is not yet a live transactional shop:
- Checkout is a preview only. It does not create orders or collect payment.
- No payment provider, tax calculation, shipping label or inventory reservation is connected.
- Customer account screens are placeholders; Supabase Auth is not wired into the UI.
- The shopping bag is saved in the visitor's browser, not synced to a customer account.
- Product photos and prices are catalogue/demo content. Replace reference imagery with AURELLE-owned or properly licensed product photography and confirm prices, stock, sizes, delivery and returns before accepting orders.

Do not advertise checkout as live until the order API, payment provider, server-side price/stock validation, fulfilment and customer notifications are implemented and tested.

## Stack and data

- Next.js 15 / React 19 / TypeScript
- @opennextjs/cloudflare deployed to Cloudflare Workers
- Supabase Data API for reading active product rows
- A local curated catalogue fallback so the storefront remains visible if Supabase is not configured or unavailable
- Browser localStorage for the current preview shopping bag

The Supabase products policy permits public reads only where active = true. Profile and wishlist policies are scoped to the authenticated owner. The storefront does not use a service-role key.

## Cloudflare Workers Builds

The repository is configured for the existing Worker named aurelle in wrangler.jsonc.

| Setting | Value |
| --- | --- |
| Git repository | developwithraman-bot/projects |
| Production branch | main |
| Root directory | `/aurelle/` |
| Build command | `npx @opennextjs/cloudflare build` |
| Deploy command | `npx @opennextjs/cloudflare deploy` |

The Worker name in Cloudflare must remain `aurelle` to match `wrangler.jsonc`. The current preview URL is https://aurelle.ramans.workers.dev.

Because this is a monorepo, configure **Build watch paths** in Cloudflare Workers > aurelle > Settings > Build so AURELLE commits trigger builds:
- Include paths: `aurelle/*`
- Exclude paths: leave empty (or exclude `game-app/*` only if needed)

Cloudflare stores the Git connection, watch paths, root directory and build/deploy commands in Workers Builds settings; these are not controlled by `wrangler.jsonc`.

### Build variables

In Cloudflare, open Workers & Pages > aurelle > Settings > Builds > Build variables and secrets and set:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

These NEXT_PUBLIC_ values are embedded into the client bundle during the build. The publishable key is designed for browser use and must be protected by Supabase RLS policies. Never add a Supabase service-role or secret key to this project or to any NEXT_PUBLIC_ variable.

For local development, copy .env.example to .env.local.

## Local checks

Use Node.js 22 (see .nvmrc).

~~~bash
npm install
cp .env.example .env.local
npm run dev
~~~

Before deploying:

~~~bash
npm run check
npm run cf:build
npm run preview
~~~

A GitHub Actions workflow runs lint, TypeScript and the OpenNext Cloudflare build on pushes to main and pull requests.

## Final launch checklist

1. Confirm business identity, contact email, custom domain, currency, prices, product photos and usage rights.
2. Confirm stock and size availability for every product; enforce it on the server.
3. Choose a payment provider and implement server-side order creation, payment verification, refunds and webhooks.
4. Implement Supabase Auth if customer accounts are required, plus account-specific data access.
5. Finalize shipping zones, delivery charges, tax treatment, returns, privacy and terms pages for the launch market.
6. Test the production build, mobile devices, accessibility, checkout and payment flows, and a real order end to end.

## Scripts

- npm run dev — local Next.js development
- npm run check — ESLint and TypeScript checks
- npm run cf:build — OpenNext Cloudflare build
- npm run preview — run the built Worker locally
- npm run deploy — build and deploy with Wrangler/OpenNext
