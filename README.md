# Projects

A workspace for separate applications. Each app lives in its own folder so its code, dependencies, configuration and deployment can evolve independently.

## Apps

- **[AURELLE](./aurelle/README.md)** — premium editorial fashion storefront.
- **[Game app](./game-app/README.md)** — reserved for the next game-style app.

## Repository layout

```
projects/
├── aurelle/       # Existing Next.js + Cloudflare storefront
├── game-app/      # New game app workspace
└── .github/       # Repository-level automation
```

## AURELLE deployment

AURELLE remains the existing Cloudflare Worker named `projects`, with its own Wrangler configuration in `aurelle/wrangler.jsonc`.

**Cloudflare Workers Builds must use these settings after this folder move:**

| Setting | Value |
| --- | --- |
| Repository | `developwithraman-bot/projects` |
| Branch | `main` |
| Root directory | `/aurelle` |
| Build command | `npx @opennextjs/cloudflare build` |
| Deploy command | `npx @opennextjs/cloudflare deploy` |

Keep the Worker name as `projects`. The current preview URL remains `https://projects.aurelle.workers.dev`.

A GitHub Actions workflow at `.github/workflows/quality.yml` runs AURELLE checks from its app folder.

## Working on AURELLE locally

```bash
cd aurelle
npm install
cp .env.example .env.local
npm run dev
```

See [AURELLE's README](./aurelle/README.md) for setup, environment variables and launch readiness notes.

## Adding another app

Create a new folder at the repository root (for example, `game-app/`). Keep that app's source, package manifest, dependencies, environment example and deployment config inside its folder. Avoid sharing app-specific config unless intentionally building a shared workspace package.
