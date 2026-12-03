# EMBERFALL — Motocross

A standalone 2D side-view motocross time-attack racer built with Canvas 2D and vanilla JavaScript. No framework, game engine, build step, API, or paid assets required.

## Deploy to its own Cloudflare Worker

Create a separate Worker in Cloudflare Workers Builds connected to this same GitHub repository:

| Setting | Value |
| --- | --- |
| Repository | developwithraman-bot/projects |
| Branch | main |
| Root directory | /game-app |
| Build command | leave blank |
| Deploy command | npx wrangler deploy |

The included wrangler.jsonc names the Worker emberfall-game. The expected address is https://emberfall-game.<your-subdomain>.workers.dev.

## Controls

| Action | Keyboard | Mobile |
| --- | --- | --- |
| Accelerate | W / Arrow Up | GAS |
| Brake | S / Arrow Down | BRAKE |
| Lean back | A / Arrow Left | Left lean button |
| Lean forward | D / Arrow Right | Right lean button |
| Hop | Space | HOP button |
| Pause / resume | Esc or P | Pause button in header |
| Restart after a crash / finish | R | Ride again button |

## Gameplay

- Side-scrolling off-road course with rolling hills and a responsive camera
- Bike and rider drawn with Canvas shapes, rotating wheels, and lean physics
- Throttle, brake, air rotation, manual hop, landing checks, and crash recovery
- Coins, distance, race timer, checkpoints, trick scoring, and a finish line
- Mobile touch controls use press-and-hold input and pointer capture
- Best distance and score saved locally in the current browser

No external game runtime or backend is needed. This is a self-contained time-attack racer; records are stored locally per browser/device.
