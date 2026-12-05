# EMBERFALL

EMBERFALL is currently a clean, single-screen Hello World landing page — a deliberate blank canvas for the next direction of the project.

## Deploy to its Cloudflare Worker

| Setting | Value |
| --- | --- |
| Repository | developwithraman-bot/projects |
| Branch | main |
| Root directory | /game-app |
| Build command | leave blank |
| Deploy command | npx wrangler deploy |
| Worker name | emberfall |

The included `wrangler.jsonc` deploys the static site to https://emberfall.ramans.workers.dev/.

## Current page

- Oversized Hello World headline.
- Agency FB is the preferred local display font, with condensed system fallbacks.
- Minimal responsive layout with a dark editorial palette.
- No game engine, canvas, gameplay script, external font request, or runtime dependency.
