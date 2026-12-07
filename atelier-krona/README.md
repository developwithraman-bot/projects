# ATELIER KRONA

An editorial storefront concept for a curated specialty shop: artifacts, scale models, tactile objects and small-batch curiosities. The experience puts provenance and physical details alongside a practical discovery and reservation flow.

> **Demo status:** all names, makers, provenance notes, edition counts, stock quantities and prices in `src/data/catalog.ts` are fictional demonstration data. The bag and reservation confirmation are browser-side only. No inventory is held, no order is stored and no payment is collected. Replace sample records and confirm every claim before using this as a live shop.

## File tree

```text
atelier-krona/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── wrangler.jsonc
├── README.md
├── public/
│   └── favicon.svg
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── styles.css
    ├── worker.ts
    ├── data/catalog.ts
    ├── types/shop.ts
    ├── context/ShopContext.tsx
    └── components/
        ├── Navbar.tsx
        ├── HeroSection.tsx
        ├── CuratorsSpotlight.tsx
        ├── CatalogSection.tsx
        ├── SpecimenModal.tsx
        ├── CartDrawer.tsx
        ├── CraftAndPitchSection.tsx
        └── Footer.tsx
```

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS 4 via the Vite plugin, with a project-specific editorial design system in `src/styles.css`
- Motion for React (`motion/react`) for layout, shared-element and drawer transitions
- Lenis for smooth desktop scrolling; it is disabled when reduced motion is requested
- Lucide icons
- Cloudflare Workers Static Assets for production hosting

## Local development

Use Node.js 22.12+ and npm.

To create a fresh Vite React + TypeScript scaffold, use:

```bash
npm create vite@latest atelier-krona -- --template react-ts
cd atelier-krona
```

When working from the GitHub `projects` repository, the project source is stored in a compressed text archive to keep the project commit compact. From the `atelier-krona/` directory, expand it with:\n\n```bash\nbase64 --decode atelier-krona-source.tar.xz.b64 | tar -xJf - --strip-components=1\n```\n\nWhen using the supplied ZIP download, it already contains the expanded `atelier-krona/` folder. Then run:

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run typecheck
npm run build
npm run preview
```

The output is written to `dist/`.

## Commerce integration checklist

1. Replace the sample catalog with verified product records, real imagery and documented provenance.
2. Connect the inventory source and enforce stock validation on the server. The client-side stock caps in this concept are convenience only.
3. Add a backend order/reservation endpoint and persistent order storage. Do not rely on localStorage for customer orders.
4. Connect transactional email for reservation/order acknowledgements.
5. Configure real shipping regions, rates, tax rules, returns and privacy/terms pages.
6. Integrate a payment provider through a server-side checkout session. Never collect or store card data in this front end.
7. Add analytics events for search, filter use, specimen inspection, add-to-bag and checkout start.

## Cloudflare Workers

This repo is structured to follow the existing `developwithraman-bot/projects` project convention. `wrangler.jsonc` serves the Vite `dist/` directory as Workers Static Assets and enables SPA fallback.

```bash
npm install
npm run build
npx wrangler login
npx wrangler deploy
```

The Worker name is `atelier-krona`; the deployed endpoint is `https://atelier-krona.ramans.workers.dev`.

For GitHub Actions deployment, configure repository secrets:

- `DEVELOPWITHRAMAN` — Cloudflare API token with the required Workers deployment permissions.
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID.

The repository workflow deploys only when `atelier-krona/**` or its own workflow changes. A quality workflow typechecks, builds and smoke-checks `dist/index.html`.

## Other deployment targets

### Vercel

Import this repository and set the project root to `atelier-krona`.

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

CLI deployment from the project directory:

```bash
npx vercel
npx vercel --prod
```

### Netlify

Create a site from the repository and set the base directory to `atelier-krona`.

- Build command: `npm run build`
- Publish directory: `dist`

CLI deployment from the project directory:

```bash
npx netlify-cli deploy --dir=dist
npx netlify-cli deploy --prod --dir=dist
```

Add an SPA fallback redirect in `public/_redirects` if client-side routes are added:

```text
/* /index.html 200
```

### Cloudflare Pages

For Pages instead of the recommended Workers Static Assets deployment:

- Root directory: `atelier-krona`
- Build command: `npm run build`
- Build output directory: `dist`

CLI deployment from the project directory:

```bash
npx wrangler pages project create atelier-krona --production-branch main
npx wrangler pages deploy dist --project-name atelier-krona
```

This project currently uses the Worker deployment workflow, not Pages Functions. The dedicated Worker config is `wrangler.jsonc`.

## Client Pitch Playbook

**1 — Problem.** Specialist shops often have interesting objects but present them in flat grids. A buyer cannot quickly understand what makes a piece different, what it is made from or why its edition matters.

**2 — Solution.** Show the hero and curator's table first, then search/filter by category, material and tags. Open one specimen and walk through provenance, maker, dimensions, condition, scale and edition before adding it to the bag.

**3 — Business value.** The design gives every object a story, makes product confidence easier to earn, reduces browsing friction and keeps the next action visible. The responsive experience demonstrates a consistent path from discovery to reservation. These are conversion hypotheses to validate with real analytics, not guaranteed revenue claims.

**4 — Next step.** Offer a paid catalogue setup: verify product data and photography, connect inventory and payments, write shipping/returns policies, add analytics, then run a short test with a focused product range.

## Photography note

The current remote images are visual references from Wikimedia Commons, Unsplash and a model-photography source. Review each source's licence and intended commercial use, record any required attribution, or replace the files with client-owned/licensed photography before a commercial release. Do not present these reference images as the shop's own archival photographs.