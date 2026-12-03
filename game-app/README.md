# EMBERFALL — Motocross

A standalone 2D side-view head-to-head motocross racer built with Canvas 2D and vanilla JavaScript. No framework, game engine, build step, API, or paid assets required.

## Deploy to its own Cloudflare Worker

Create a separate Worker in Cloudflare Workers Builds connected to this same GitHub repository:

| Setting | Value |
| --- | --- |
| Repository | developwithraman-bot/projects |
| Branch | main |
| Root directory | /game-app |
| Build command | leave blank |
| Deploy command | npx wrangler deploy |
| Worker name | emberfall |
| Build watch include path | `game-app/*` |

The included wrangler.jsonc names the Worker `emberfall`. The production address is https://emberfall.ramans.workers.dev/.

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

- Side-scrolling off-road course with rolling hills, raised jump sections, and a responsive camera
- AI rival rider with live first/second-place tracking
- Bike and rider drawn with Canvas shapes, rotating wheels, and lean physics
- Arcade motocross physics: throttle, brake, air rotation, manual hop, landing checks, and checkpoint crash recovery
- Raised dirt jumps, log/rock hazards, coin lines, and a checkered finish gate
- Coins, distance, race timer, checkpoints, trick scoring, rival results, and a finish line
- Mobile touch controls use press-and-hold input, multi-touch lean/throttle, and pointer capture
- Procedural engine tone, pickup tones, and crash effects (toggleable)
- Best distance and score saved locally in the current browser

No external game runtime or backend is needed. This is a self-contained time-attack racer; records are stored locally per browser/device. GitHub Actions checks JavaScript syntax, required assets, and a simulated keyboard/touch-control smoke test.
