# FORMA

A premium, scroll-driven 3D product presentation built as a reusable client-pitch demo. FORMA tells a product story through movement, material, detail and a persistent 3D stage.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Three.js, React Three Fiber, Drei, Zod and Lucide React.

## Local development

```bash
cd forma
npm install
npm run dev
```

Open http://localhost:3000.

## Enquiry delivery

The form uses the Next.js Route Handler at `/api/enquiries`. To deliver submissions, configure these server-only environment variables from `.env.example`:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

The endpoint validates input and returns a clear configuration error until these values are present. Do not expose the API key with a `NEXT_PUBLIC_` prefix.

## Product model

The initial scene uses procedural Three.js geometry so the demo works without a supplied asset. Replace the procedural product in `src/components/product-scene.tsx` with an optimized GLB/glTF model when adapting the site for a client.

## Motion and performance

GSAP ScrollTrigger pins one persistent product stage and scrubs the model's rotation and scale. The scene uses a capped device-pixel ratio and simple studio lighting. Reduced-motion users receive the non-scrubbed layout.

## Quality checks

```bash
npm run typecheck
npm run build
```
