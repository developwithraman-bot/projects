# Premium immersive website — reusable build prompt

Use this prompt to create a **new website that shares the production principles and experiential ambition of SABLE without copying SABLE**. The output must be an original work, not a reskin, clone, or rearrangement of its sections.

---

## Project brief

**Project / brand:** [PROJECT NAME]  
**Industry / subject:** [INDUSTRY OR SUBJECT]  
**Audience:** [TARGET AUDIENCE]  
**Primary goal:** [CONVERSION, PORTFOLIO, PRODUCT STORY, EXHIBITION, LAUNCH, ETC.]  
**Main action:** [PRIMARY CTA]  
**Content / assets:** [PROVIDED COPY, IMAGES, PRODUCTS, BRAND ASSETS]  
**Art direction:** [MOOD, MATERIALS, COLOR, TYPOGRAPHY, REFERENCES]  
**Technical constraints:** [REPOSITORY, FRAMEWORK, HOSTING, INTEGRATIONS]  
**Performance target devices:** desktop, mid-range mobile, and constrained mobile.

If a required detail is missing, make a sensible documented assumption and proceed. Ask only when a missing fact would materially change the product or its correctness.

## Non-negotiable originality rule

Create something **similar in quality, not the same in appearance or structure**.

- Do not copy SABLE's name, text, images, gallery subjects, exact layout, section order, visual motifs, shader design, timing, or composition.
- Do not reproduce the same black photographic runway, liquid portrait, four-frame hero, or particle finale unless the new brief independently justifies a related treatment.
- Extract only transferable principles: strong art direction, scroll as narrative, deliberate spatial depth, tactile interaction, restrained motion, coherent transitions, and high production quality.
- Build a distinct visual concept from the brand, audience, content, and conversion goal.
- Every section must earn its place. Do not add 3D or animation merely to imitate a reference.

## Mandatory research before design

Research and selectively inspect current references before coding. Choose references that fit this specific brand and goal:

- Components and interaction patterns: 21st.dev, Origin UI / Origin Kit, Spell UI.
- Typography and text animation: Kawaii, Kinetics, Fontesk.
- Motion and scroll references: Scrolltide, Motion Sites, GetLayers.
- Also inspect relevant Awwwards / FWA examples and project-specific references.
- Research color palettes and typefaces that suit the brand.

Record what was borrowed as a *principle* (for example: editorial hierarchy, spatial pacing, masking, tactile feedback), and explain how the implementation will be made original. Do not copy a complete page or use a reference as a wireframe.

## Art direction and experience design

1. Define the brand's visual thesis in one sentence.
2. Define the emotional progression and the user journey.
3. Select one primary hero pattern based on the content and conversion goal. Consider an animated logo reveal, minimal reveal, bold typography reveal, scroll-shrinking hero, image transition, product spotlight, or a different pattern that fits better.
4. Create a unique section map. Do not assume the same sections as SABLE.
5. Establish a typography system, spacing scale, color system, surface/material language, and image treatment.
6. Choose one signature interaction and a small supporting motion vocabulary.
7. Keep hierarchy clear: users should understand what the site is, why it matters, and what to do next without decoding the animation.
8. Use real content and real assets. Never invent testimonials, metrics, client logos, awards, or product claims.

## Motion direction

Use motion as communication, not decoration.

- Give each important section its own motion identity: directional entrances, masked line reveals, word/character choreography, centre-origin scaling, spatial depth, image parallax, pinned transitions, or restrained kinetic typography.
- Do not repeat one text animation across the whole page.
- Tie scroll-driven effects to scroll progress; preserve continuity when the user reverses direction.
- Use physically coherent spring/inertia where appropriate, with sensible mass, stiffness, damping, velocity, and settling. Avoid arbitrary elastic overshoot.
- Keep hover/touch responses immediate and reversible.
- Avoid layout shifts, text clipping, flashes, jumps, competing timelines, and animation races.
- Synchronize Lenis and GSAP ScrollTrigger correctly when both are used.
- Respect `prefers-reduced-motion`; provide a coherent static or simplified experience.
- Mobile must be intentionally composed, not a shrunk desktop layout.

## Technology selection

Use the existing project stack and installed packages first. Do not reinstall packages that are already present. Choose tools selectively:

- 2D motion: GSAP, ScrollTrigger, SplitText, Anime.js, Motion.
- Smooth scroll: Lenis, synchronized with ScrollTrigger and the GSAP ticker when used.
- 3D: Three.js, OGL/WebGL, React Three Fiber, Drei, Theatre.js, or another appropriate tool.
- Motion graphics: Rive or Lottie when they genuinely fit.
- UI: semantic HTML and CSS first; use shadcn/ui, React Bits, Aceternity UI, Origin UI, or other component libraries selectively.
- Avoid adding dependencies for effects that can be implemented cleanly with the current stack.

## Production performance requirements

Performance is part of the design, not a final cleanup step.

### Rendering lifecycle
- Lazy-initialize heavy scenes before they enter view.
- Separate preload proximity from actual render visibility.
- Run a heavy render loop only while its scene is actually visible and the document is visible.
- Avoid simultaneous heavy WebGL renderers; use a page-wide GPU budget.
- Stop RAF loops when motion settles; do not render idle frames.
- Coalesce scroll, pointer, and resize work into animation frames.
- Use conservative device-pixel-ratio caps and progressive quality tiers.
- Avoid expensive DOM reads/writes inside every render frame.
- Avoid unnecessary shadow maps, post-processing, overdraw, and per-fragment shader work.

### GPU and memory
- Track renderer statistics and scene-owned resources.
- Explicitly dispose geometries, materials, textures, render targets, and listeners when their scene lifetime ends.
- Do not dispose shared resources while another scene uses them.
- Handle WebGL context loss and restoration.
- Keep a graceful non-WebGL fallback.
- Adapt quality gradually when frame time degrades; preserve the core composition and signature effect.

### Asset delivery
- Inspect image dimensions, format, transfer size, and decode cost.
- Serve responsive AVIF/WebP derivatives where visually appropriate.
- Do not send 4K assets to small canvases.
- Preload only critical above-the-fold assets.
- Lazy-load later content without causing a visible blank state.
- Use immutable or long-lived caching for versioned media and sensible revalidation for HTML.
- Use preconnect for genuinely critical third-party origins.
- Subset fonts and limit weights when possible.

### User experience and accessibility
- Provide obvious next actions and useful section navigation for long experiences.
- Include skip navigation and a clear return path.
- Every overlay, modal, or locked-scroll interaction needs a visible close action.
- Manage keyboard focus and restore it when overlays close.
- Support keyboard, touch, pointer, and screen readers.
- Provide meaningful alt text and text alternatives for canvas/WebGL content.
- Keep tap targets usable, respect safe areas, and support browser zoom.
- Never trap scrolling without a visible and reliable escape route.
- Use semantic landmarks, headings, buttons, links, and dialog semantics.

## SEO, delivery, and reliability

- Write original page title, meta description, Open Graph metadata, canonical URL when known, and favicon.
- Use semantic HTML, accessible labels, correct heading hierarchy, and useful fallbacks.
- Keep security headers and CSP aligned with actual required origins.
- Preserve correct cache behavior for HTML and assets.
- Validate every asset path and every external dependency.
- Handle failed image, font, module, and WebGL loads without leaving a broken interface.
- Do not expose secrets in client code.

## Required workflow

1. Inspect the existing repository, stack, assets, routes, and deployment configuration.
2. Research design references and document the selected principles.
3. Produce the visual thesis, section map, interaction plan, and performance plan.
4. Build the complete site, including responsive states and fallback states.
5. Implement all interactions and animation lifecycles.
6. Add automated smoke tests for syntax, IDs, assets, source parity, accessibility affordances, and runtime invariants.
7. Run the available tests, inspect failures, fix them, and repeat.
8. Push the complete project to the configured GitHub projects repository.
9. Create or update the Cloudflare Worker using the project's established naming convention and bindings.
10. Deploy, verify deployment status, run production smoke checks, and return the exact live URL.
11. Report what was tested and what could not be tested. Never claim physical-device testing, FPS, or Lighthouse scores unless those measurements were actually taken.

## Definition of done

The website is complete only when:
- It has a distinct, coherent art direction and a clear user journey.
- It does not copy SABLE or any reference page.
- Every interactive state works with pointer, touch, and keyboard where applicable.
- No overlay can trap the user without a visible exit.
- Heavy render loops are visibility-gated and idle when settled.
- GPU resources have explicit ownership and cleanup.
- Mobile performance and reduced-motion behavior are intentionally handled.
- Automated checks pass.
- GitHub source and deployed Worker are in sync.
- The live URL is verified and reported with an honest test summary.

**Build the complete product end-to-end. Do not stop after a plan or a visual mockup. Make reasonable decisions autonomously, preserve existing project constraints, test the implementation, deploy it, and report the result.**
