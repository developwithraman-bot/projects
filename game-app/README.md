# EMBERFALL — Somewhere, endlessly

A complete rebuild of the EMBERFALL experience as a dark, editorial landscape study. The centerpiece is an infinite horizontal ribbon rendered with Canvas2D; there is no Three.js, WebGL, 3D model, or build step.

## Experience
- Endless landscape ribbon with image-strip rendering and a shared velocity-reactive sine deformation.
- Inertial drag, touch, trackpad/mouse wheel, arrow keys, previous/next controls and autoplay.
- Customization panel for up to 20 photographs, image dimensions and ratio, spacing, wave strength/frequency, sensitivity, settling, colors, autoplay and wordmark.
- Offline HTML export that inlines the page CSS and JavaScript and embeds accessible photographs as data URLs where the original image host permits CORS.
- Reduced-motion support; no continuous animation loop when reduced motion is enabled.
- Plain HTML, CSS and browser-native JavaScript; remote default landscape photography is served from Unsplash.

## Deploy
Cloudflare Worker assets are served from \`public/\`. A push to \`main\` affecting \`game-app/**\` triggers the existing deployment workflow.