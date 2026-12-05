# AFTERFORM

AFTERFORM is a minimal, full-screen interactive 3D artwork experiment from the Emberfall project.

## Experience
- A real-time Three.js point sculpture with four morphing forms.
- Drag to rotate and use the wheel or trackpad to zoom.
- Morph between forms with the arrow controls or keyboard arrows.
- Load a photograph to translate its tonal structure and colour into a point-cloud form.
- Reduced-motion preference disables automatic rotation.
- Responsive rendering with a capped pixel ratio for performance.

## Stack
Plain HTML, CSS and vanilla JavaScript. Three.js is loaded from a pinned jsDelivr URL; no build step is required.

## Deploy
The app is served from `public/` by the existing Cloudflare Worker configuration. Push changes to `main` to run the quality gate and deployment workflow.
