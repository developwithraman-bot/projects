# AYESHA BOT — BUILD PROMPT

Build a complete, production-ready digital-human AI company website using the supplied Ayesha Bot HTML as the content and product reference, and the user's SABLE art-gallery website as the motion/experience reference (NOT sable.ai).

## Creative direction
Create a premium, cinematic, human-centred AI identity. Dark graphite/ink backgrounds, warm off-white typography, restrained icy-blue highlights, architectural negative space, editorial type, realistic photography. The site should feel spatial and deliberate, not like a generic SaaS template.

## Required motion language
1. GSAP ScrollTrigger is the primary storytelling engine.
2. A pinned hero reel with multiple scroll chapters and scroll-scrubbed image/copy transitions.
3. Reel-scroll depth: layered hero imagery, rings, foreground copy and background move at different rates.
4. Parallax on scroll and subtle pointer parallax on selected image planes.
5. A warp transition between key chapters: controlled lens/warp distortion, scale compression/expansion and a restrained light pulse. It must be tied to scroll progress, not random autonomous animation.
6. Keep Lenis synchronized to ScrollTrigger and gsap.ticker; call gsap.ticker.lagSmoothing(0).
7. Mobile: preserve the composition and scroll narrative, but reduce render cost, image scale, blur, and pointer effects. Respect prefers-reduced-motion.

## Content architecture
Hero / Ayesha introduction / visual perception / capabilities / communication / everyday use cases / industries / technology and trust / contact CTA. Preserve the meaningful content in the supplied HTML: digital-human assistant, face recognition, object/text understanding, emotion-aware interaction, voice, WhatsApp/calls, tutoring, home assistance, business support, healthcare, education, retail and enterprise. Do not invent verified performance, security, language or diagnostic claims.

## Imagery
Source real, relevant, commercially usable digital-human portraits, humanoid/robotics imagery, computer-vision imagery, education/home/business use-case photography. Prefer Unsplash images with clear source/creator attribution and confirm licensing; avoid generic AI clip-art, fake UI screenshots, low-quality stock collages and placeholder gradients. Use stable image URLs, explicit alt text, responsive crops, lazy loading and local/same-origin proxying where practical. Record source and license notes in README.

## Implementation
Use semantic HTML, responsive CSS, GSAP + ScrollTrigger + Lenis from pinned CDN versions for this vanilla Worker build. Keep the code lightweight; do not add React or a bundler. All nav links, anchors and email/contact actions must work. Add SEO, Open Graph, favicon, loading states and a /healthz endpoint. Ensure keyboard access, visible focus, adequate contrast and reduced-motion fallback.

## Quality gate
Test desktop and mobile widths, all image loads, anchor navigation, scroll progression, console errors, reduced motion, and Worker health. Fix all regressions before deployment. Preserve the desktop composition while optimizing mobile GPU/RAM use.

## Reference research reviewed for this direction
- SABLE art-gallery project in this same repository: use its pinned scroll chapters, spatial depth, restrained monochrome material language and image-led pacing as the experience reference.
- 21st.dev: inspect scroll media expansion, Scroll Morph Hero, pinned scroll and shader/warp patterns; adapt only the motion structure, not the component's generic styling.
- Scrolltide: inspect pinned storytelling, shader treatments and controlled tunnel/warp concepts.
- MotionSites: inspect pinned scroll scenes, parallax and shader backdrops.
- Spell UI: use refined, minimal text and interaction patterns only where they fit.
- Origin UI / coss UI: reference accessible primitives and restrained interaction behavior; avoid importing a full generic component system into this vanilla build.
- Kawaii / Kinetics: selectively inspect text motion; reject cute/pastel mascot styling for this brand. Use purposeful masked text reveals and restrained kinetic type instead.
- Fontesk: use only as a font discovery source; verify each individual font's commercial and web-embedding license before use. Current prototype uses Space Grotesk, Manrope and DM Mono from Google Fonts.

## Research links
- https://21st.dev/
- https://21st.dev/community/components/explore/scroll-animation-component
- https://www.scrolltide.co/
- https://motionsites.org/motion
- https://spell.sh/docs/components
- https://coss.com/ui/
- https://fontesk.com/
- https://swashmotion.com/templates
