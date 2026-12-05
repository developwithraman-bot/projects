# EMBERFALL — Product Story

EMBERFALL is a premium, scroll-led product showcase served as a static asset site from its Cloudflare Worker.

## Runtime

- Plain HTML, CSS and browser-native JavaScript modules; no build step.
- Three.js \`0.179.1\` is loaded from a pinned jsDelivr CDN URL for the product presentation.
- The persistent product canvas is animated from native page scroll and a restrained pointer response.
- A CSS vessel fallback remains available when WebGL cannot initialize.
- The page respects \`prefers-reduced-motion\` and simplifies the story into a readable static layout.

## Enquiry interaction

The enquiry form validates locally and prepares a message for clipboard copy. It does not submit to a server, store user data or claim delivery. Connect a real contact endpoint before enabling server-side enquiries.

## Deploy

The \`game-app/wrangler.jsonc\` configuration serves \`public/\` through the \`emberfall\` Worker. A push to \`main\` that changes \`game-app/**\` triggers \`.github/workflows/game-app-deploy.yml\`.
