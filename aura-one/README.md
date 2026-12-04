# The Shape of Elsewhere

A full-bleed, interactive digital-art journey about a living sculptural form that changes through touch and travels across five surreal environments. This is a standalone application inside the `projects` monorepo. It does not import or modify AURELLE or EMBERFALL.

## The five-chapter story

1. **The First Disturbance** — a tactile, organic sculpture appears in a mineral-ivory world. The visitor can bend its surface with a pointer or touch.
2. **Pressure** — the form elongates and stretches as the environment warms into terracotta.
3. **The Crossing** — the sculpture folds into a portal and the camera passes through it into cobalt blue.
4. **The New World** — fragments drift through a botanical environment with monumental abstract architecture.
5. **Return** — the fragments gather and the central sculpture reforms in a warm daylight world.

The persistent Three.js scene is the visual spine of the experience. The page never uses a prerecorded video as a substitute for its primary mouse interaction.

## Interaction and rendering

- Three.js persistent full-viewport WebGL scene with a physically lit sculptural mesh.
- Custom `MeshPhysicalMaterial.onBeforeCompile` vertex shader deformation driven by pointer location, pointer velocity, a decaying click impulse, and scroll progress.
- A spherical organic form morphs into a toroidal passage, separates into fragments and reforms.
- Pointer deformation is a GPU shader displacement field with spring-like recovery and a damped pointer impulse; it is not a full finite-element soft-body solver.
- Scroll progress drives the world palette, camera path, surface morph, portal visibility, fragment dispersion and reassembly.
- Three.js directional shadows, PBR material response, fog and environmental forms.
- GSAP ScrollTrigger for pinned desktop chapters and reversible scrubbed motion.
- Lenis desktop wheel smoothing, synchronized to ScrollTrigger.
- Native mobile scrolling with touch interaction, simplified geometry and lower pixel ratio.
- Reduced-motion support and a CSS fallback if WebGL cannot initialize.

## Run locally

```bash
cd aura-one
npm install
npm run dev
```

Run validation and build:

```bash
npm run check
npm run build
npm run preview
```

Vite normally serves the local project at `http://localhost:5173`.

## Production deployment

The application is deployed as its own Cloudflare Worker:

**https://aura-one.ramans.workers.dev**

The Worker name is `aura-one` in `wrangler.jsonc`. The GitHub Actions workflow `.github/workflows/aura-one-deploy.yml` builds the Vite application and runs `npx wrangler deploy` when `aura-one/` changes on `main`.

Repository Actions secrets used by the workflow:

- `DEVELOPWITHRAMAN` — Cloudflare API token. The workflow maps this secret to Wrangler's required `CLOUDFLARE_API_TOKEN` environment variable.
- `CLOUDFLARE_ACCOUNT_ID` — target Cloudflare account ID.

This only deploys the `aura-one` Worker. It does not replace `projects`, `aurelle` or `emberfall`.

## Art direction

The experience uses a changing mineral palette rather than a permanently dark interface:

- Mineral ivory
- Terracotta and burnt vermilion
- Cobalt blue
- Botanical green
- Muted saffron and warm stone

No neon, cyberpunk styling or generic purple-blue gradients.

## Optional production assets

The experience runs without external models or videos. It currently uses generated Three.js geometry and procedural environments so the central sculpture stays interactive.

For a higher-detail authored sculpture, see [docs/ASSET-GUIDE.md](docs/ASSET-GUIDE.md). A future GLB should retain clean, dense topology and a centered origin. Do not replace the interactive sculpture with a baked video; the mouse-driven deformation must remain live.

## Performance notes

- Desktop geometry uses a denser icosahedral mesh; mobile uses a lower subdivision level.
- Renderer pixel ratio is capped per device class.
- Fragment and architecture groups are only visible during the relevant part of the journey.
- The render loop pauses while the document is hidden.
- No post-processing bloom pass is required; surface quality comes from PBR material, lighting and shadow response.
- Validate with Chrome Performance and GPU tooling on mid-range hardware and a real mobile device before final public release.

## Further refinement

The current deformation is shader-based and spring-damped. It is intentionally not described as a full finite-element or cloth simulation. If later scenes require physical collisions between deformable ribbons, evaluate a dedicated GPU simulation or a CPU position-based solver for the specific scene rather than applying rigid-body physics to the sculpture.
