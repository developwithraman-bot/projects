# Cinematic media folder

Add generated and optimized clips here after generation.

Required frame files:
- frames/frame_0001.webp through frames/frame_0360.webp
- frames/manifest.json with ready=true, count=360 and pattern=frame_%04d.webp

Optional fallback:
- sequence-all-i.mp4 — silent H.264 with every frame encoded as an I-frame.

The app prefers the WebP sequence. If the manifest is missing or not ready, it falls back to sequence-all-i.mp4. If neither exists, the art-directed poster scenes remain visible.