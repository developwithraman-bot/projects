# The Shape of Elsewhere — visual asset guide

The website currently runs with procedural Three.js geometry and shaders, so its core interaction remains available without external 3D or video assets. These optional production assets can raise the visual fidelity later without replacing the live sculpture.

## 1. Hero sculpture — optional production GLB

**Suggested filename:** `public/models/elsewhere-sculpture.glb`

Use Blender to sculpt a distinctive organic form with tactile clay/stone qualities. Keep its origin at the centre of mass and orient the front of the sculpture toward +Z. The web experience currently generates its own deformation-ready icosahedral mesh, so replacing it with a GLB requires adapting the shader mapping or authoring compatible morph targets. Do not simply swap the geometry and assume the existing vertex shader will deform the new topology in the same way.

**Blender art direction prompt**

> Sculpt an abstract, monumental organic object that feels somewhere between a river stone, hand-kneaded clay, and a piece of folded architecture. Asymmetric but balanced, with broad slow folds, soft dents, subtle stretched regions and a few natural creases. The object should feel dense and tactile, never like polished plastic or a generic blob. Use a warm burnt-terracotta surface with delicate mineral inclusions and fine hand-worked imperfections. The silhouette must be recognizable from a distance and have enough topology to support smooth surface deformation. No text, no logos, no stand, no environment, no baked lighting.

**Delivery notes**

- glTF 2.0 binary (.glb)
- Clean, even topology suitable for vertex displacement
- Apply transforms; center origin
- Use one or two PBR materials
- Base colour, roughness and normal maps at 2K maximum
- Avoid non-manifold geometry and extreme thin surfaces
- Keep the file under 10 MB where possible

For an authored morph, provide matching vertex counts and topology for the round, stretched and portal states. Alternatively, preserve the current procedural topology and use a sculpted displacement/normal texture.

## 2. Environment reference stills

These are visual-development references, not replacements for the continuous WebGL environment. Generate at 16:9, 2560×1440 or higher.

### Chapter 01 — Mineral ivory

> A monumental asymmetrical terracotta clay sculpture standing alone in an expansive mineral-ivory room. Large diffused daylight from an unseen skylight, subtle contact shadow, gentle plaster texture, soft warm bounce light, precise contemporary art direction, restrained architectural composition, tactile handmade surface, cinematic wide shot, photorealistic 3D still. No text, no people, no neon, no gradients, no watermark.

### Chapter 02 — Pressure / terracotta

> An abstract monumental landscape formed from stretched ribbons of burnt terracotta clay, folded and pulled into long architectural curves. The same organic clay sculpture is visibly transforming into flowing bands. Warm low sun, deep sculptural shadows, dusty mineral atmosphere, rich red earth and muted sienna, cinematic scale, premium art-installation photography. No text, no people, no cyberpunk light, no watermark.

### Chapter 03 — The crossing / cobalt

> A huge sculptural portal made from continuous folded organic ribbons, seen from the centre of a passage. Deep cobalt-blue architectural atmosphere, pale stone inner surfaces, strong depth perspective, a single path toward an opening, volumetric daylight and subtle motion haze. Monumental contemporary installation, photorealistic 3D environment, wide cinematic composition. No text, no neon outlines, no watermark.

### Chapter 04 — Botanical world

> A surreal botanical architectural world with monumental green stone forms, sculptural columns and fragments of a terracotta object suspended in the air. Deep forest green, muted ochre and mineral ivory, soft atmospheric perspective, natural directional daylight, grounded shadows, tactile surfaces, quiet sense of scale and discovery. Cinematic contemporary art installation, no text, no people, no neon, no watermark.

### Chapter 05 — Return

> A transformed organic terracotta sculpture reformed in a calm mineral-ivory space. The form is recognizable but carries subtle folds, dents and seams from its journey. Warm daylight, elegant long shadow, minimal composition, soft plaster architecture, tactile clay surface, restrained luxury art direction, cinematic 3D still. No text, no logo, no watermark.

## 3. Optional cinematic transition film

The primary experience must remain interactive; do not bake the sculpture interaction into video. A video can be layered behind or between chapters as an atmospheric environment passage.

**Suggested filename:** `public/media/world-crossing.mp4`

- 2560×1440 master; export a 1920×1080 H.264 web version
- 24 fps, 6–8 seconds
- One continuous camera move, no hard cuts
- Use a low-detail region behind typography
- Keep the colour transition from terracotta to cobalt gradual and physically motivated
- Encode for fast start and seekable frames if the clip will be scroll-scrubbed

**Runway image-to-video prompt**

> Use the supplied cobalt portal reference as the exact environment and visual anchor. Create one continuous, slow, cinematic camera move beginning among monumental folded terracotta ribbons. The camera travels forward and passes through the centre of the opening; as it crosses the threshold, the material transitions from warm burnt clay to rich cobalt-blue stone and the environment opens into a vast blue chamber. Preserve the same continuous architecture and spatial direction throughout. Realistic parallax, subtle volumetric daylight, tactile surfaces, gentle particles, no cuts, no camera shake, no sudden object replacement, no text, no logos, no neon, 16:9, 24 fps, 7 seconds.

For the cleanest continuity, build the camera passage in Blender. Runway is best for atmospheric studies and optional transition footage, not for the interactive deformation itself.

## 4. Material texture studies (optional)

Generate seamless 2048×2048 tileable texture sets, ideally as base colour, roughness and normal maps:

- `public/textures/clay-basecolor.webp` — warm terracotta clay with minute mineral variation.
- `public/textures/clay-roughness.webp` — soft, irregular matte roughness.
- `public/textures/stone-basecolor.webp` — warm ivory limestone with tiny pores.
- `public/textures/stone-normal.webp` — subtle shallow stone grain.

**Shared texture prompt**

> Seamless physically based material texture, macro surface study of hand-worked mineral clay and fine stone, subtle natural grain, very restrained imperfections, no directional light or cast shadow, orthographic flat material scan, evenly exposed, tileable on all edges, no seams, no objects, no text, 2048 by 2048.

## 5. Sound (optional)

The experience currently works silently. If sound is introduced, keep it understated:
- Low, soft room tone at the opening
- Gentle textured friction during deformation
- A deep, controlled swell as the portal opens
- Sparse environmental air in the new world
- A warm, resolved tone as the sculpture reforms

Use original or properly licensed audio. Include a clear mute control and never autoplay sound.

## 6. Colour system

- Mineral ivory: `#EEE7DB`
- Terracotta: `#B95E43`
- Cobalt: `#244B9C`
- Botanical green: `#244C3E`
- Ink: `#27231F`
- Warm clay accent: `#A94D36`

Avoid neon, cyberpunk styling, generic purple-blue gradients and excessive glow. Let the physical surfaces and changing environments carry the visual drama.
