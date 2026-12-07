# OBSCURA — Interactive Material & Light Laboratory

An editorial visual field guide that teaches how light, geometry, texture and composition shape perception.

## Release
Version 3.2 — layout refinement, architectural refraction specimen and interactive field index.

## Live
https://obscura.ramans.workers.dev

## Experience
- A four-image 3D vertical reel introduces the human form, geometry, material and composition.
- Reel frames render on both sides, so photographs remain visible as they rotate behind the camera.
- The second act is a hands-on optical study. A cursor-controlled lens locally refracts a sculptural photograph in real time.
- A strength control changes the magnitude of the simulated refraction; holding the compare control reveals the untouched specimen.
- The study uses a different architectural photograph as its specimen and explains the difference between an image and the material bending the light that reaches the eye.
- A final interactive field index teaches three observation principles: light, edges and negative space.
- A persistent dark/light theme switch changes the experience between charcoal/stone and warm paper/graphite.
- The optical study pauses offscreen, uses a capped device pixel ratio, and supports reduced-motion preferences.
- The chapter progress rail is placed on the opposite side from the copy, and the redundant top-right edition label is removed so the theme toggle has clear space.

## Art direction
Editorial material-research journal: mineral greys, warm charcoal, muted sage and paper. Motion exists to explain optical behaviour, not to decorate the page.

## Interaction research
The interaction language was informed by MotionSites' separation of scroll, hover, parallax and shader patterns, Scrolltide's component-first motion examples and shader library, and scrollytelling examples where pinned scenes and scroll position explain a sequence. OBSCURA uses these ideas to make the visual experiment understandable rather than copying a reference.

## Media
Four monochrome editorial photographs are proxied through the Worker and cached at the edge:
- Portrait — Resat Kuleli / Unsplash
- Brutalist interior — Ronan Furuta / Unsplash
- Abstract sculpture — Julius Drost / Unsplash
- Vase still life — Maria Lupan / Unsplash

## Files
- `index.html` — reel, optical study, theme switch and responsive presentation
- `worker.js` — Cloudflare Worker, embedded HTML and cached image proxy
- `wrangler.toml` — Worker configuration
