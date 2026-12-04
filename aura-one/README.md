# Bibliotheca Romana

A static, motion-led digital antiquarium devoted to Roman portrait sculpture. The visual direction draws on the atmosphere of a private classical library: mineral paper, oxblood, bronze, arch forms, catalogue typography and museum photography.

This is a standalone project within the `projects` monorepo. It does not modify AURELLE or EMBERFALL.

## Experience

- A monumental library-inspired title page with a Roman marble portrait.
- An editorial essay on portraiture, likeness and memory.
- A three-object collection drawn from The Metropolitan Museum of Art's Public Domain Open Access records.
- A typographic interlude and a simple index through portrait, ideal and emperor.
- Restrained scroll reveals, portrait parallax, cursor response and a progress rule.
- No backend, account, database or video dependency.

## Stack

- React + TypeScript + Vite
- GSAP ScrollTrigger for reversible, native-scroll-based animation
- Static markup and remote public-domain collection photography
- Responsive CSS with reduced-motion support

No WebGL or physics engine is used in this direction: the page is designed to feel like an exquisite printed archive brought to life, not a 3D game.

## Run locally

```bash
cd aura-one
npm install
npm run dev
```

Build and type-check:

```bash
npm run check
npm run build
npm run preview
```

## Deployment

Production URL: **https://aura-one.ramans.workers.dev**

The Cloudflare Worker is named `aura-one`. GitHub Actions builds this Vite app and deploys it through `npx wrangler deploy` whenever `aura-one/` changes on `main`.

Repository Actions secrets:
- `DEVELOPWITHRAMAN` — Cloudflare API token, passed to Wrangler as `CLOUDFLARE_API_TOKEN`.
- `CLOUDFLARE_ACCOUNT_ID` — target Cloudflare account ID.

## Image credits

The three collection images and editorial Roman portrait are from The Metropolitan Museum of Art's Open Access collection. The object pages mark these works as Public Domain and link to the museum records:

- [Marble portrait bust of a man, mid-1st century CE, 26.60.3](https://www.metmuseum.org/art/collection/search/252470)
- [Marble portrait bust of a man, mid-3rd century CE, 08.258.46](https://www.metmuseum.org/art/collection/search/248118)
- [Marble portrait bust of Antoninus Pius, 2nd century CE, 03.12.1](https://www.metmuseum.org/art/collection/search/246984)
- [Marble head of a woman, 1st–2nd century CE, 30.11.13](https://www.metmuseum.org/art/collection/search/253057)

The artworks remain attributed to the museum with accession numbers and links in the interface.

## Visual rules

- Mineral parchment, dark oxblood, warm bronze and charcoal.
- Cinzel and Cormorant Garamond for classical/editorial typography.
- Thin rules, arch geometry, catalogue markers and restrained grain.
- Motion should reveal and frame the art rather than compete with it.
- No neon colours, purple gradients, generic cards, fake 3D objects or excessive cursor tricks.
