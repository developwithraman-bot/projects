# EMBERFALL — Product Story

EMBERFALL is a premium, scroll-led product showcase served as a static asset site from its Cloudflare Worker.

## Runtime

- Plain HTML, CSS and browser-native JavaScript; no build step.
- Three.js 0.179.1 is loaded dynamically from a pinned jsDelivr CDN URL.
- Native scroll and story transitions initialize independently from the 3D scene, so a blocked CDN never locks the page.
- Desktop uses one pinned product stage; tablets and phones use natural document flow to keep all copy readable.
- The product is a procedural beveled flacon with an editable finish, cap, label and studio lighting.
- A CSS product fallback remains available when WebGL cannot initialize.
- The page respects prefers-reduced-motion.

## Enquiry interaction

The enquiry form validates locally and prepares a message for clipboard copy. It does not submit to a server, store user data or claim delivery. Connect a real contact endpoint before enabling server-side enquiries.

## Deploy

The game-app/wrangler.jsonc configuration serves public/ through the emberfall Worker. A push to main that changes game-app/** triggers .github/workflows/game-app-deploy.yml.
