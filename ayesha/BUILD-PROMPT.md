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
