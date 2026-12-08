# Fox Global Technologies

A complete, browser-first website rebuild for Fox Global Technologies.

## Direction
- Dark editorial visual system inspired by the motion, material detail and typographic restraint of the existing SABLE experience.
- Distinct Foxglobal identity: copper fox-form artwork, charcoal surfaces, warm neutral typography and thin technical details.
- No copied SABLE marks, copy or visual assets.
- Accessible navigation, reduced-motion handling, responsive layouts and a pointer-driven canvas mark with bounded spring motion.

## Routes
- / — Home
- /services — Service areas
- /work — Selected work / portfolio categories
- /studio — Studio overview
- /contact — Contact and enquiry
- /careers — Careers
- /insights — Article archive review notice

The Worker also maps legacy WordPress paths to the new route structure. This is an initial alias map; the complete old-URL inventory and SEO redirect plan must be verified before switching the official domain.

## Source
- `index.html` is the editable site source.
- `build.mjs` creates `worker.js` from the HTML source.
- `worker.js` is the deployed Cloudflare Worker entry point.
- `deploy.mjs` deploys the Worker using Cloudflare's API.
- `.github/workflows/foxglobal-deploy.yml` runs checks and deployment for changes in this folder.

## Deploy
GitHub Actions requires repository secrets:
- `DEVELOPWITHRAMAN` — Cloudflare API token with permission to manage Workers scripts.
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID.

The site is deployed to `https://foxglobal.ramans.workers.dev`.

## Content integrity
Existing public contact details and broad service categories were retained. Performance claims, review badges, client identities, team biographies, legal statements, compliance claims and historical claims are not repeated unless independently confirmed and approved. The insights archive remains marked for review rather than republishing unverified articles.
