# AURA One — production asset guide

The site is designed to look complete with its procedural Three.js headphone and CSS-generated motion environment. These assets are the production upgrades that make the experience feel like a filmed, photoreal product launch rather than a prototype.

## 1. Hero / master 3D headphone

**Filename:** \`public/models/aura-one.glb\`  
**Format:** glTF 2.0 binary (.glb)  
**Suggested limits:** 80k–180k triangles, under 8 MB, up to 8 materials  
**Textures:** 2K base-color, roughness, metallic, normal, and packed AO/roughness/metalness maps; use KTX2/Basis only if the export pipeline is configured for it  
**Scale/orientation:** about 3.4 world units tall, headband at the top, left/right cup fronts facing +Z, symmetry around X=0  
**Required named nodes:** \`Headband\`, \`Cup_L\`, \`Cup_R\`; place each cup pivot at its hinge  
**Look:** anodised graphite titanium, satin-machined aluminium, dense black memory-foam cushions, restrained electric-lime micro accents, physically plausible seams and perforations.

**3D-generation prompt**

> Create a premium, physically plausible flagship over-ear wireless headphone product model for a cinematic product launch. Design language: monolithic graphite-anodised aluminium earcups, precision satin titanium yokes, dense black memory-foam cushions, a smooth sculpted headband, near-invisible seams, micro-perforated acoustic detail, and one extremely restrained electric-lime status ring. Make the silhouette distinctive but believable and manufacturable. Deliver a clean, symmetrical, production-ready hard-surface asset with realistic thickness and no floating parts. Use separate objects and correctly placed pivots named Headband, Cup_L and Cup_R. Front faces point along +Z, origin centered between the earcups, approximately 3.4 units tall. PBR materials, clean weighted normals, no text, no logo, no stand, no person, no environment, no baked shadows. Export one optimized glTF 2.0 GLB with 2K texture maps and under 8 MB.

Use a 3D asset generator that can export a mesh/GLB, then inspect the pivots and material roughness in Blender before delivery. A single rendered image is not a substitute for the GLB.

## 2. Motion chapter film

**Filename:** \`public/media/aura-motion.mp4\`  
**Web encode:** 1920×1080, 16:9, 24 fps, 8–10 seconds, H.264 MP4, no audio, 8–14 Mbps, fast-start metadata, keyframe interval 12–24 frames  
**Master:** 3840×2160 ProRes 422 HQ or equivalent mezzanine file  
**Composition:** leave the left 40% relatively dark and low-detail for white story text; keep the headphone wearer or hero product in the center/right third.

**Video-generation prompt**

> A premium 8-second cinematic campaign film for a fictional graphite over-ear headphone. A single uninterrupted camera move: begin in a dark architectural corridor just before dawn, glide past a person wearing the headphones in profile, then move into a wide empty rooftop where wind moves their coat and distant city lights softly bloom. Keep the headphones clearly visible, sculptural, and consistent in every frame. Near-black palette, cold graphite, muted steel, subtle electric-lime practical light, real-world reflections, shallow depth of field, restrained anamorphic highlights, tactile realism, expensive commercial cinematography. Slow deliberate movement, no cuts, no readable text, no logos, no watermark, no exaggerated neon, no rapid action. Compose important subject matter center/right with low-detail shadow space in the left 40%. 16:9, 24 fps, 8 seconds.

The current implementation scrubs \`currentTime\` from scroll progress. Avoid whip pans or fast cuts because random-access seeking makes those feel abrupt.

## 3. Motion film poster

**Filename:** \`public/media/aura-motion-poster.jpg\`  
**Dimensions:** 3840×2160, 16:9, JPEG quality 88–92  
**Prompt**

> Wide 16:9 still from a high-end graphite headphone campaign film, a solitary figure wearing sculptural over-ear headphones on a dark modern rooftop at blue hour, distant city lights as soft bokeh, low-contrast steel and charcoal tones, one fine electric-lime light reflection, filmic highlight rolloff, subtle grain, photorealistic premium art direction. Leave the left 40% in deep simple shadow for white editorial typography. No text, no logo, no watermark. 3840×2160.

## 4. Detail gallery stills (optional replacement for the CSS material studies)

Export four individual 2048×2048 JPEGs or WebP at quality 88–92:

- \`public/media/detail-shell.webp\` — macro of the machined graphite outer cup and lime trim.
- \`public/media/detail-cushion.webp\` — macro of black memory foam, fabric grain, and the ear seal.
- \`public/media/detail-hinge.webp\` — precision titanium hinge and yoke at a three-quarter angle.
- \`public/media/detail-control.webp\` — tactile haptic dial and tiny status light.

**Shared prompt**

> Ultra-detailed macro product photograph of a premium graphite over-ear headphone component, true-to-life manufactured materials, physically accurate reflections, shallow depth of field, charcoal-black studio environment, controlled strip softboxes, subtle electric-lime reflection only as a small material accent, elegant luxury audio campaign art direction, crisp tactile micro-detail, no text, no logo, no watermark, square crop, 2048×2048.

Keep the subject centered with breathing room; the site crops card media to fit its editorial grid. If replacing the CSS cards, keep their labels and image alt text in sync.

## 5. Colour / finish reference

Use near-black \`#090A0B\`, off-white \`#EEF0E9\`, and electric lime \`#C8FF00\`. Keep the accent under 5% of the visible frame. Avoid colorful RGB lighting or generic cyberpunk gradients; the materials should do most of the visual work.
