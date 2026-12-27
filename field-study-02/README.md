# KEEP / 014 — Study 002

A rebuild of the first WebGL study. This version is based on two distinct reference ingredients:

- **Lusion:** a tactile, cursor-reactive hero object and continuous 3D storytelling rather than a static 3D ornament.
- **KPRverse:** archive/world-building language, controlled console-like framing and strong editorial hierarchy.

## Visual system

- Near-black environment with a restrained cobalt accent and porcelain / graphite / silver materials.
- Oversized typography sits outside the main geometry.
- A custom 3D assembly built from beveled mesh components, with socket rings and recessed bores.
- The object cluster separates into an orbital configuration and re-aligns as scroll progresses.

## Interaction

- Pointer movement shifts the view and adds subtle torque / spatial displacement.
- Pointer press triggers a short assembly impulse.
- Native scrolling controls camera movement and the three assembly states.
- The index panel jumps between the three scroll states.
- The replay action returns to the opening frame.
- Reduced-motion preference suppresses autonomous motion.

## Technical implementation

- Self-contained HTML, CSS, JavaScript and WebGL 2 GLSL.
- Custom subdivided rounded-box, torus and inset-bore mesh generation.
- Per-object merged geometry: 11 draw calls per frame for the assembly, rather than separate draw calls for every component.
- Custom directional / studio-lobe material shading with metalness, roughness, Fresnel and tone compression.
- No third-party runtime libraries, image assets, fonts or API calls.
- Worker serves the HTML and provides a JSON health endpoint at `/health`.

## Local use

Open `index.html` in a current browser with WebGL 2 and hardware acceleration enabled. The browser may block WebGL on `file://`; a local static server is preferable.
