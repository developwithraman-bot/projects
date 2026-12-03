# EMBERFALL — The Shattered Wilds

A standalone, browser-playable 2D pixel-art exploration platformer. Built with Canvas 2D and vanilla JavaScript; no framework, game engine, build step, API, or paid assets required.

## Play locally

From this directory, serve the `public` folder with any static server, for example:

```bash
npx wrangler pages dev public
```

Then open the local URL shown by Wrangler.

## Deploy to its own Cloudflare Worker

Create a **new Worker** in Cloudflare Workers Builds connected to this same GitHub repository:

| Setting | Value |
| --- | --- |
| Repository | `developwithraman-bot/projects` |
| Branch | `main` |
| Root directory | `/game-app` |
| Build command | leave blank (static assets; no build required) |
| Deploy command | `npx wrangler deploy` |

The included `wrangler.jsonc` names the Worker `emberfall-game`. Keep that name to give the game its own `emberfall-game.<your-subdomain>.workers.dev` address. The Worker can be renamed later in Cloudflare if you prefer.

## Controls

- **A / D** or **← / →** — move
- **Space** — jump
- **J** or left-click — sword attack
- **X** or right-click — mine a block
- **E** — interact with shrines and gather nearby herbs
- **1–5** — select a hotbar slot
- **Esc** — pause
- Touch controls appear on phones; tap the world to attack and long-press/right-click is not required for the basic mobile experience.

Progress autosaves to local browser storage. Saves are local to each browser/device.

## Current playable slice

- Side-scrolling world with procedural rolling terrain and parallax sky
- Keyboard and touch movement, jump, attack, and mining
- Roaming slimes, damage, hearts, hit feedback, and respawn
- Three story shrines and Heartstar fragments
- Hotbar, quest updates, day/night cycle, pause, and local autosave

This is the first playable foundation, not the final full Terraria-scale game. Future milestones: real tile collision and caves, inventory/crafting, more biomes and enemies, boss encounters, music/SFX, controller support, and expanded story chapters.
