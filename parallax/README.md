# PARALLAX

PARALLAX turns an uploaded image into an interactive depth scene. Move the pointer to explore parallax, adjust depth, and recenter the composition through a smooth motion transition.

## Experience

- Browser-based image-to-depth and 3D parallax presentation.
- Depth estimation and layered image rendering with an interactive camera.
- Pointer-driven motion, depth controls, and smooth recentering.
- Responsive interface with reduced-motion considerations.
- Static Cloudflare Worker asset deployment.

## Technology

Custom WebGL2 / GLSL rendering, ONNX Runtime Web, Depth Anything V2 Small, Web Workers and WebAssembly. Image processing and rendering are designed to run in the browser.

## Run locally

Serve the `public/` directory with a static server, or use Wrangler:

```bash
npx wrangler dev
```

## Deploy

Project-specific GitHub Actions workflows run the smoke checks and deploy the `parallax` Cloudflare Worker when files in this directory change. Configuration is in `wrangler.jsonc`.

Live site: https://parallax.ramans.workers.dev
