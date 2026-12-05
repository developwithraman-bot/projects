# MASTER BUILD PROMPT — PREMIUM SCROLL-DRIVEN PRODUCT PORTFOLIO

## Role
Act as a senior creative developer, digital art director, motion designer and full-stack engineer. Build a production-quality, responsive product-showcase website that can be used as a flagship portfolio piece and adapted to pitch websites to independent shops, product brands and small businesses.

## Creative direction
Create a premium, minimal, Apple-inspired product experience: warm white or very light neutral background; oversized bold sans-serif headlines; concise copy; generous negative space; precise alignment; restrained monochrome palette; minimal functional buttons; and a centrally staged product that feels tangible and desirable. No neon, glow gradients, cyberpunk styling or gratuitous decoration. Use Apple's product-storytelling discipline as inspiration without copying its branding, proprietary assets or exact layouts.

## Core interaction
Use one persistent, centrally positioned product stage controlled by natural scroll. Pin the stage during the main story. Scroll progress drives a coordinated narrative: hero reveal, controlled product rotation and camera movement, close-up material/feature moments, alternate configurations, then product summary and enquiry. Text and supporting visuals change around the product without turning the page into disconnected slides. Use real 3D geometry when a model is available and a beautiful lightweight fallback otherwise.

## Motion
Motion must have a purpose and remain tied to scroll. Avoid scroll-jacking, excessive blur, filters, particles, radial effects and permanent GPU layers. Prefer transforms and opacity. Transitions must reverse naturally when scrolling backwards. Respect reduced motion and provide touch-friendly mobile behaviour. Keep one persistent 3D canvas.

## Page structure
1. Understated navigation and enquiry action.
2. Product-led hero with bold headline and scroll cue.
3. Pinned product story with scroll-controlled movement.
4. Feature chapters for materials, construction and benefits.
5. Variant/configuration selection.
6. Concise specifications and price or quote.
7. Validated enquiry form.
8. Minimal footer.

## Stack
- Next.js App Router, React and TypeScript.
- Tailwind CSS.
- GSAP + ScrollTrigger for pinned and scrubbed timelines.
- Three.js + React Three Fiber + Drei for real-time 3D.
- Lenis only if it improves the experience; integrate with GSAP and preserve native-scroll fallback.
- React Hook Form + Zod for validated enquiries.
- Resend for server-side enquiry email delivery through a Next.js Route Handler.\n- Supabase may be added later for product/content persistence when a project needs a database.
- Lucide React for restrained interface icons.

## Official resources
- Next.js App Router: https://nextjs.org/docs/app
- Next.js Route Handlers: https://nextjs.org/docs/app/getting-started/route-handlers
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- React Three Fiber: https://r3f.docs.pmnd.rs/
- Three.js glTF loading: https://threejs.org/manual/pages/loading-3d-models.html
- Lenis: https://github.com/darkroomengineering/lenis
- Resend: https://resend.com/docs\n- Supabase: https://supabase.com/docs

## Architecture
Keep page content and metadata server-rendered wherever possible. Keep the 3D scene in a persistent client component. Separate animation logic into reusable hooks/components. Use one scroll timeline as the source of truth. Clean up timelines, ScrollTriggers, listeners and frame loops on unmount. Load 3D assets progressively; prefer optimized GLB/glTF and compressed textures. Do not require database credentials for the demo to render. Keep secrets server-side and never claim an enquiry was persisted unless it actually was.

## Quality and accessibility
Optimize desktop and mobile scrolling. Avoid unnecessary React renders in the 3D frame loop. Use responsive assets, adaptive quality and reduced detail on mobile. Respect prefers-reduced-motion. Use semantic HTML, keyboard-accessible navigation, visible focus states and meaningful form labels. The site must remain useful if WebGL is unavailable. Include setup instructions, environment variable documentation and quality checks.

## Quality bar
The result must not look like a generic SaaS template or standard ecommerce theme. It should feel like a crafted product film translated into an interactive website. Every section has a visual purpose; the product remains the hero; typography is confident and readable; motion is precise and seamless, never gimmicky. Deliver a working full-stack project, not a static mockup, and never claim deployment or backend persistence until verified.
