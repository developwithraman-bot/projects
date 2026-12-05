# The Spark of Creation — Generation & Delivery Pipeline

## 1. Master shot direction

Generate three modular five-second clips. Stitched in order, they become one 15-second forward journey.

Global visual direction: Renaissance maximalism meets Roman Neo-Classical monumentality. Deep Obsidian (#0D0C0B), Warm Alabaster (#F4EFE6), Travertine (#D8CFC2), Burnished Gold (#C5A059). Carrara marble, aged fresco pigment, hand-worked travertine, sculpted folds, fine gold leaf and sparse suspended dust. High-contrast chiaroscuro with controlled warm volumetric god-rays. Monumental scale, tactile surface detail, restrained filmic grain.

Global camera rules:
- One continuous dolly forward on the optical/Z axis only.
- Fixed horizon and level camera; roll 0 degrees.
- No pan, no tilt, no orbit, no Dutch angle, no handheld movement.
- Low motion strength; slow linear travel with a gentle ease at the beginning and end.
- No cuts, no time jumps and no speed ramps.
- Keep the middle 40 percent of the composition clear and readable. Put hands, columns, statues and banners at the outer edges.
- Maintain a central vanishing point and stable architectural geometry.
- No text, captions, watermarks, interface graphics or logos.

Master format: landscape 16:9, 1920 × 1080, 24 fps, silent. If a provider only outputs a fixed longer duration, generate the nearest supported duration and trim each shot to its cleanest five-second interval.

## 2. Exact generation prompts

### CLIP 01 — THE HAND PORTAL / THE SPARK

Prompt:

A monumental, hyper-detailed Renaissance fresco and Carrara marble reinterpretation of the instant before creation. In a vast celestial void filled with soft alabaster mist, Adam's relaxed left hand reaches inward from the far left edge; the Creator's dynamic right hand reaches inward from the far right edge. Their fingertips nearly meet, with a precise, small, luminous gap at the exact center of the image. The hands have classical anatomical accuracy, natural knuckles, five clearly formed fingers, delicate veins and believable skin-to-marble transitions. The surrounding forms feel like monumental Michelangelo-inspired sculptural figures emerging from aged fresco plaster, never like plastic CGI.

The central 40 percent remains unobstructed except for the fingertip gap and the subtle golden light within it. Deep Obsidian shadows frame Warm Alabaster and smoky Carrara surfaces. A restrained Burnished Gold spark glows between the fingertips; sparse gold-leaf motes drift outward and fine dust catches a single soft god-ray. Chiaroscuro, painterly depth, fine craquelure, museum-grade surface detail, solemn and timeless.

Camera: a perfectly level, locked-axis forward dolly through the gap between the fingertips. No lateral movement. During the five seconds the gap grows through optical perspective; Adam's hand and the Creator's hand expand in the foreground and naturally pass beyond the left and right frame edges as the camera moves through the center. The final image reveals a clean, luminous central passage with warm stone haze, prepared to match the entrance of a monumental temple aisle. No hand gesture changes.

Negative direction: extra fingers, fused fingers, broken wrists, melting anatomy, face morphing, changing hand identity, duplicated hands, camera shake, pan, tilt, roll, orbit, flicker, jump cuts, rapid zoom, warped perspective, text, watermark, UI, crowded central corridor.

Composition lock: 16:9 landscape, hands anchored at outer left and right thirds, exact center gap, clean center corridor. Five seconds. One take.

### CLIP 02 — THE PANTHEON COLONNADE / THE PASSAGE

Prompt:

Continue from the exact central passage and warm stone haze at the end of the previous clip. The camera has passed through the fingertip portal and is now moving along the central aisle of an immense Roman Pantheon-inspired Neo-Classical basilica. Towering fluted Corinthian columns rise in symmetrical ranks along the far left and far right edges. Their capitals are intricately carved in pale travertine and Carrara marble. Classical statues stand in recessed side niches, always outside the central 40 percent. Fine gold astrolabe rings and translucent ivory silk banners float slowly near the side aisles, never crossing the centerline.

The aisle is long, calm and monumental, with a single vanishing point on the horizon. Warm amber sunlight enters from high apertures and draws subtle volumetric rays through fine marble dust. The floor is polished pale stone with quiet reflections, not a mirror. Architectural details remain rigid and consistent: fluted columns do not bend, capitals do not melt, statues do not animate. Chiaroscuro shadows, mineral ivory, warm travertine, burnished gold, tactile aged stone and restrained grain.

Camera: continue a dead-center, perfectly level Z-axis dolly forward at a slow constant speed. No pan, no tilt, no orbit, no roll. The columns pass slowly along the extreme outer edges through natural parallax; the center aisle remains empty and available for crisp HTML portfolio cards. Finish with the camera arriving beneath the interior of the coffered dome, with the circular oculus becoming visible above the same central axis. The last frame must feel like a natural continuation into the opening frame of the next shot.

Negative direction: asymmetrical vanishing point, curved columns, warped capitals, moving statues, people in the center, objects crossing the central corridor, floating debris, camera shake, side-to-side movement, rapid rotation, flickering sunlight, jump cuts, text, watermark, interface graphics.

Composition lock: central 40 percent empty from foreground to vanishing point. Architectural activity only in the outer thirds. Five seconds. One take.

### CLIP 03 — THE OCULUS TO THE CELESTIAL FORUM / THE RETURN

Prompt:

Continue from the camera position beneath a monumental Roman coffered dome. At the beginning of the shot, the open oculus sits directly above the central axis. A single shaft of late-afternoon golden light falls through the opening, revealing slow, sparse marble dust and soft atmospheric depth. The dome's coffered geometry is precise, symmetrical and monumental; warm Carrara and travertine surfaces catch the light while deep Obsidian shadows define every recess.

During the opening half of the shot, the camera glides forward beneath the oculus and through the quiet pool of light. The camera then continues on exactly the same axis toward a towering travertine archway. It passes under the arch into an elevated marble terrace overlooking an idealized ancient Roman forum at golden hour. The forum is framed at the far left and right by aqueduct arches, cypress silhouettes, distant temple columns and softly layered hills. The central 40 percent opens into a calm, unobstructed amber horizon with clean sky for the final contact typography.

The transition is architectural and continuous: no dissolve, no cut, no scene teleport. Gold light warms the stone gradually as the camera leaves the shadowed dome. The final second settles into a serene, nearly still view over the forum, preserving a strong central horizon and an open central space. Monumental, contemplative, timeless; Renaissance chiaroscuro meets Roman Neo-Classical restraint.

Camera: continue the same locked-axis Z dolly forward, perfectly level, no pan, no tilt, no roll, no shake. The forward movement slows gently during the final second until the camera is nearly still. Architecture remains rigid, statues do not change pose, cypress trees move only imperceptibly in a light breeze.

Negative direction: bent arches, melting stone, warped columns, changing horizon, camera shake, lateral movement, orbit, Dutch angle, fast push, sudden cut, excessive dust, smoke covering the horizon, people in the center, birds crossing the hero text area, words, logos, subtitles, watermark or UI.

Composition lock: first half beneath the oculus; second half exits through the arch toward the forum; final frame is a calm centered horizon. Five seconds. One take.

## 3. Model-specific setup notes

### Kling 1.6 and later

For Kling 1.6 specifically, use Image-to-Video with a carefully prepared 16:9 reference frame and the prompt above. The official Kling 1.6 API release note says that v1.6 did not support tail-frame control, motion brushes or camera control. A March 12, 2025 capability note lists start/end-frame support in V1.6 PRO, but this is not a camera path. Do not assume camera-control or motion-brush controls exist in a v1.6 workflow. Describe the Z-axis movement in the prompt and keep the input still compositionally simple. Use standard mode for initial tests; use Pro only if the additional detail is worth the larger output.

For newer Kling model versions that expose camera movement, choose the single forward/zoom-in or dolly-in direction at the lowest practical displacement. Do not combine it with pan, tilt or roll.

### Runway

Runway Gen-3 Alpha is retired. Runway's official notice says Gen-3 Alpha was retired on July 8, 2026 and Gen-3 Alpha Turbo on July 30, 2026. The same prompts use a motion-first style and can be reused with the current Image-to-Video workflow (for example, Gen-4.5 where available). Start from a reference frame, describe only the motion and timing, and choose the lowest motion setting that still gives a visible forward dolly. Do not rely on Gen-3-specific controls being available.

### Sora

Sora is no longer a usable generation route as of December 4, 2026: OpenAI discontinued the Sora web and app experiences on April 26, 2026, and discontinued the Sora API on September 24, 2026. These prompts remain portable as creative briefs, but new clips must be generated through another currently available provider. Previously exported Sora clips can still be processed through the FFmpeg steps below. See the official [Sora discontinuation notice](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation).

## 4. Media pipeline

Install FFmpeg with libwebp enabled. Confirm both encoders exist:

~~~bash
ffmpeg -hide_banner -encoders | grep -E 'libx264|libwebp'
ffmpeg -version
~~~

Place the three generated source clips in this working folder:

~~~text
media-source/
  01-hand-portal.mp4
  02-pantheon-colonnade.mp4
  03-oculus-forum.mp4
~~~

If the clips were generated at eight seconds (for example, for Sora), trim each to its best five-second interval. This example keeps the first five seconds; adjust the input seek point if the action resolves later:

~~~bash
mkdir -p media-source/trimmed
for file in 01-hand-portal 02-pantheon-colonnade 03-oculus-forum; do
  ffmpeg -y -i "media-source/$file.mp4" -t 5 \
    -an -vf "fps=24,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1" \
    -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
    "media-source/trimmed/$file.mp4"
done
~~~

For clips already exactly five seconds, put them in media-source/trimmed with the same filenames and skip the trim step.

### A. Generate the 360-frame WebP sequence

The command normalizes all three clips, keeps 24 fps, crops to a consistent 16:9 frame, concatenates them in sequence and emits frame_0001.webp through frame_0360.webp:

~~~bash
mkdir -p public/media/frames

ffmpeg -y \
  -i media-source/trimmed/01-hand-portal.mp4 \
  -i media-source/trimmed/02-pantheon-colonnade.mp4 \
  -i media-source/trimmed/03-oculus-forum.mp4 \
  -filter_complex \
  "[0:v]trim=duration=5,setpts=PTS-STARTPTS,fps=24,scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,setsar=1,format=yuv420p[v0]; \
   [1:v]trim=duration=5,setpts=PTS-STARTPTS,fps=24,scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,setsar=1,format=yuv420p[v1]; \
   [2:v]trim=duration=5,setpts=PTS-STARTPTS,fps=24,scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,setsar=1,format=yuv420p[v2]; \
   [v0][v1][v2]concat=n=3:v=1:a=0[outv]" \
  -map "[outv]" -an -fps_mode passthrough \
  -c:v libwebp -lossless 0 -compression_level 6 -q:v 68 \
  public/media/frames/frame_%04d.webp
~~~

Validate the sequence:

~~~bash
count=$(find public/media/frames -maxdepth 1 -name 'frame_*.webp' | wc -l | tr -d ' ')
echo "WebP frames: $count"
test "$count" = "360"
~~~

Only after the count is exactly 360, create the ready manifest:

~~~bash
cat > public/media/frames/manifest.json <<'JSON'
{
  "ready": true,
  "count": 360,
  "pattern": "frame_%04d.webp",
  "fps": 24,
  "width": 1600,
  "height": 900
}
JSON
~~~

The app downloads frame blobs in parallel and keeps a bounded decoded ImageBitmap LRU cache (six frames on mobile, twelve on desktop), rather than retaining hundreds of full-resolution decoded bitmaps at once.

### B. Create the all-I-frame MP4 fallback

The all-I-frame file is intentionally larger than a normal delivery encode, but each frame is independently decodable, making timeline seeking more responsive:

~~~bash
ffmpeg -y \
  -i media-source/trimmed/01-hand-portal.mp4 \
  -i media-source/trimmed/02-pantheon-colonnade.mp4 \
  -i media-source/trimmed/03-oculus-forum.mp4 \
  -filter_complex \
  "[0:v]trim=duration=5,setpts=PTS-STARTPTS,fps=24,scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,setsar=1,format=yuv420p[v0]; \
   [1:v]trim=duration=5,setpts=PTS-STARTPTS,fps=24,scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,setsar=1,format=yuv420p[v1]; \
   [2:v]trim=duration=5,setpts=PTS-STARTPTS,fps=24,scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,setsar=1,format=yuv420p[v2]; \
   [v0][v1][v2]concat=n=3:v=1:a=0[outv]" \
  -map "[outv]" -an \
  -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p \
  -g 1 -keyint_min 1 -sc_threshold 0 \
  -x264-params "keyint=1:min-keyint=1:scenecut=0" \
  -movflags +faststart \
  public/media/sequence-all-i.mp4
~~~

Inspect the output:

~~~bash
ffprobe -v error -select_streams v:0 \
  -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames \
  -of default=noprint_wrappers=1 public/media/sequence-all-i.mp4

du -h public/media/sequence-all-i.mp4
~~~

The MP4 fallback is used only when the WebP manifest is absent or not ready and the video file is present.

## 5. Upload and deployment

Local static assets go into public/media. For a remote media host, set VITE_MEDIA_BASE_URL at build time to the media origin that contains the frames and MP4 paths. The remote origin must:
- Allow GET and HEAD requests from the website origin.
- Send Access-Control-Allow-Origin for the portfolio domain.
- Serve WebP as image/webp and MP4 as video/mp4.
- Keep the exact /frames/manifest.json and /frames/frame_0001.webp path structure.

Do not set ready=true until every expected frame has been uploaded. A partial sequence should not be advertised as production-ready.

## 6. Browser QA checklist

- First load displays a branded Roman-numeral preloader.
- With no generated footage, poster mode remains visible and no blank canvas covers it.
- With all frames installed, progress scrubs forward and backward.
- With the manifest disabled but the MP4 present, the video fallback scrubs both ways.
- Desktop hover interactions stay subtle and do not interfere with links.
- Mobile uses native scroll; no scroll hijacking or forced snapping.
- The center 40 percent of the generated footage stays legible for HTML overlays.
- Keyboard focus remains visible and all project/contact links are reachable.
- Reduced-motion mode does not autoplay or continuously scrub generated motion.


## 7. Official capability references

- [Kling AI API updates](https://kling.ai/document-api/updates/api) — version-specific camera-control and start/end-frame availability.
- [Runway Gen-3 Alpha prompting guide](https://help.runwayml.com/hc/en-us/articles/30586818553107-Gen-3-Alpha-Prompting-Guide) — confirms Gen-3 Alpha and Alpha Turbo retirement and points to Gen-4.5 and current replacement workflows.
- [OpenAI Sora discontinuation notice](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation) — confirms Sora web/app and API shutdown dates.
