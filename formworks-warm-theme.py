from pathlib import Path
import sys
import re

root = Path(sys.argv[1])

def replace(path, old, new, label):
    p = root / path
    source = p.read_text(encoding="utf-8")
    if new in source and old not in source:
        print(f"already applied: {label}")
        return
    if old not in source:
        raise SystemExit(f"Expected source marker not found for {label}: {path}")
    p.write_text(source.replace(old, new), encoding="utf-8")
    print(f"applied: {label}")

replace("src/index.css", """--prism-1: #563a86;
  --prism-2: #7e57b8;
  --prism-3: #a8569c;
  --prism-4: #5f62b8;
  --prism-5: #7a746a;""", """--prism-1: #7f2025;
  --prism-2: #c82f32;
  --prism-3: #f04e35;
  --prism-4: #ff9f2e;
  --prism-5: #ffe08a;""", "light prism palette")
replace("src/index.css", """--prism-1: #9a78d6;
  --prism-2: #b99cf0;
  --prism-3: #e2a8e4;
  --prism-4: #a9b4f2;
  --prism-5: #d9d3c7;""", """--prism-1: #8c202b;
  --prism-2: #e93d37;
  --prism-3: #ff6540;
  --prism-4: #ffb23f;
  --prism-5: #ffe8a4;""", "dark prism palette")
replace("src/index.css", "/* Iconic 5-stop washed halo rainbow — live seamless shimmer anchored strictly to key lockups */", "/* Warm red-to-amber live accent, anchored to key lockups. */", "prism description")
replace("src/motion.css", "--brand: #7e57b8;\n  --brand-deep: #563a86;", "--brand: #c82f32;\n  --brand-deep: #7f2025;", "light brand")
replace("src/motion.css", "--brand: #b99cf0;\n  --brand-deep: #9a78d6;", "--brand: #e93d37;\n  --brand-deep: #8c202b;", "dark brand")
motion = root / "src/motion.css"
s = motion.read_text(encoding="utf-8")
motion = root / "src/motion.css"
s = motion.read_text(encoding="utf-8")
start = "/* Washed live accent: one slow drift through the spectrum."
new_wash = """/* Persistent founder-spectrum accent: deep red, vermilion, ember, amber and gold. */
@property --warm-drift { syntax: '<angle>'; inherits: true; initial-value: 0deg; }
:root {
  --brand: #c82f32;
  --brand-deep: #7f2025;
  --prism-1: #7f2025;
  --prism-2: #c82f32;
  --prism-3: #f04e35;
  --prism-4: #ff9f2e;
  --prism-5: #ffe08a;
  --warm-ember-wash: linear-gradient(112deg, #7f2025 0%, #c82f32 24%, #f04e35 48%, #ff9f2e 74%, #ffe08a 100%);
}
:root.dark, .dark {
  --brand: #e93d37;
  --brand-deep: #8c202b;
  --prism-1: #8c202b;
  --prism-2: #e93d37;
  --prism-3: #ff6540;
  --prism-4: #ffb23f;
  --prism-5: #ffe8a4;
  --warm-ember-wash: linear-gradient(112deg, #8c202b 0%, #e93d37 24%, #ff6540 48%, #ffb23f 74%, #ffe8a4 100%);
}
@media (prefers-reduced-motion: reduce) {
  :root { animation: none; }
}

/* Futuristic mesh button surface with a continuously travelling amber outline.
   Its five stops exactly match the founders' animated prism-name treatment. */
@property --fw-button-angle { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
@keyframes fwButtonAmberOrbit {
  to { --fw-button-angle: 360deg; }
}
@keyframes fwButtonMeshDrift {
  0% { background-position: 0% 35%, 100% 65%, 0% 50%, 0 0, 0 0; }
  100% { background-position: 100% 65%, 0% 35%, 100% 50%, 18px 0, 0 18px; }
}
.fw-btn {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-color: transparent !important;
  background-image:
    radial-gradient(ellipse at 16% 12%, rgba(255, 224, 138, 0.18), transparent 44%),
    radial-gradient(ellipse at 86% 88%, rgba(240, 78, 53, 0.17), transparent 43%),
    linear-gradient(115deg, transparent 20%, rgba(255, 159, 46, 0.14) 48%, transparent 76%),
    repeating-linear-gradient(90deg, rgba(255, 224, 138, 0.075) 0 1px, transparent 1px 9px),
    repeating-linear-gradient(0deg, rgba(255, 159, 46, 0.04) 0 1px, transparent 1px 9px) !important;
  background-size: 180% 180%, 180% 180%, 220% 100%, 100% 100%, 100% 100% !important;
  background-repeat: no-repeat;
  animation: fwButtonMeshDrift 12s ease-in-out infinite alternate;
  transition:
    color 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.35s ease,
    scale 0.2s var(--ease-set);
}
.fw-btn::after {
  content: "";
  position: absolute;
  inset: -1.5px;
  padding: 1.5px;
  border-radius: inherit;
  background: conic-gradient(
    from var(--fw-button-angle),
    var(--prism-1) 0deg,
    var(--prism-2) 82deg,
    var(--prism-3) 158deg,
    var(--prism-4) 242deg,
    var(--prism-5) 300deg,
    var(--prism-4) 326deg,
    var(--prism-2) 348deg,
    var(--prism-1) 360deg
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0.76;
  animation: fwButtonAmberOrbit 8s linear infinite;
  pointer-events: none;
}
.fw-btn:hover,
.fw-btn:focus-visible {
  background-size: 220% 220%, 220% 220%, 260% 100%, 100% 100%, 100% 100% !important;
  color: var(--on-brand) !important;
  border-color: transparent !important;
  box-shadow:
    0 0 0 1px rgba(255, 178, 63, 0.26),
    0 0 18px rgba(255, 159, 46, 0.14),
    0 14px 34px rgba(17, 17, 16, 0.2);
}
.fw-btn:hover::after,
.fw-btn:focus-visible::after {
  opacity: 1;
  animation-duration: 3.2s;
  filter: drop-shadow(0 0 3px rgba(255, 178, 63, 0.58));
}
.fw-btn:active { scale: 0.975; }
@media (prefers-reduced-motion: reduce) {
  .fw-btn { animation: none !important; }
  .fw-btn::after { animation: none !important; }
}
"""
if start in s:
    s = s[:s.index(start)] + new_wash
elif "Persistent washed ember spectrum" not in s:
    raise SystemExit("Expected live spectrum animation not found in src/motion.css")
motion.write_text(s, encoding="utf-8")
replace("src/lib/portalTransition.ts", "dark: ['#9a78d6', '#b99cf0', '#e2a8e4', '#a9b4f2', '#d9d3c7'],\n  light: ['#563a86', '#7e57b8', '#a8569c', '#5f62b8', '#7a746a'],", "dark: ['#8c202b', '#e93d37', '#ff6540', '#ffb23f', '#ffe8a4'],\n  light: ['#7f2025', '#c82f32', '#f04e35', '#ff9f2e', '#ffe08a'],", "portal transition palette")
replace("src/lib/portalTransition.ts", "// Subtle washed live rainbow gradient drifting along the hexagonal aperture lines", "// Warm red-to-amber live accent drifting along the hexagonal aperture lines", "portal transition description")
replace("src/lib/monolithEngine.ts", "// Washed high-tint live rainbow spectral halo pairs blended over neutral ivory", "// Warm red, ember, orange and golden-yellow volumetric halo pairs", "volumetric halo description")
replace("src/lib/soundEngine.ts", "  toggle: () => boolean;\n", "  start: () => Promise<boolean>;\n  toggle: () => boolean;\n", "sound engine explicit start API")
replace("src/lib/soundEngine.ts", """  return {\n    toggle: () => {""", """  return {\n    start: async () => {\n      active = true;\n      if (!ctx) init();\n      if (!ctx || !master) {\n        active = false;\n        return false;\n      }\n      const audioContext = ctx;\n      const output = master;\n      try {\n        if (audioContext.state !== 'running') await audioContext.resume();\n        if (audioContext.state !== 'running') throw new Error('AudioContext did not resume');\n        if (active) {\n          output.gain.cancelScheduledValues(audioContext.currentTime);\n          output.gain.setTargetAtTime(0.52, audioContext.currentTime, 0.32);\n        }\n        return active;\n      } catch {\n        active = false;\n        output.gain.cancelScheduledValues(audioContext.currentTime);\n        output.gain.setTargetAtTime(0, audioContext.currentTime, 0.08);\n        return false;\n      }\n    },\n    toggle: () => {""", "idempotent browser-gesture audio start")
replace("src/lib/monolithEngine.ts", """    [0xb99cf0, 0xe2a8e4],
    [0xa9b4f2, 0x9a78d6],
    [0xe2a8e4, 0xa9b4f2],
    [0xb99cf0, 0xd9d3c7],
    [0x9a78d6, 0xa9b4f2],""", """    [0xff5548, 0xff783e],
    [0xff783e, 0xffad42],
    [0xff6942, 0xff9f3d],
    [0xd83b2d, 0xff8a36],
    [0xff9a3c, 0xffd166],""", "3D halo palette")

app = root / "src/App.tsx"
app_source = app.read_text(encoding="utf-8")

# AudioContext autoplay policy: keep the default switch armed, then actually start
# the existing sound engine on the first trusted user gesture.
if "const soundBootstrappedRef" not in app_source:
    ref_anchor = "const soundRef = useRef<SoundEngine | null>(null);"
    if ref_anchor not in app_source:
        raise SystemExit("Sound engine ref was not found in App.tsx")
    app_source = app_source.replace(
        ref_anchor,
        ref_anchor + "\n  const soundBootstrappedRef = useRef(false);\n  const logoRevealSoundPlayedRef = useRef(false);",
        1,
    )

handle_anchor = """  const handleToggleSound = useCallback(() => {
    if (!soundRef.current) return;
    const next = soundRef.current.toggle();"""
handle_new = """  const handleToggleSound = useCallback(() => {
    if (!soundRef.current) return;
    soundBootstrappedRef.current = true;
    const next = soundRef.current.toggle();"""
if handle_anchor in app_source:
    app_source = app_source.replace(handle_anchor, handle_new, 1)
elif handle_new not in app_source:
    raise SystemExit("Could not patch the sound toggle handler")

init_anchor = """    const sound = createSoundEngine();
    soundRef.current = sound;

    const onPointerOverUi"""
init_new = """    const sound = createSoundEngine();
    soundRef.current = sound;

    const onFirstAudioGesture = (event: Event) => {
      const target = event.target instanceof Element ? event.target : null;
      // The sound button handles its own first activation; do not start and
      // immediately toggle it back off during the same pointer sequence.
      if (target?.closest('[data-sound-toggle]')) return;
      if (soundBootstrappedRef.current) return;
      soundBootstrappedRef.current = true;
      void sound.start().then((started) => {
        setSoundOn(started && sound.isOn());
      });
    };
    window.addEventListener('pointerdown', onFirstAudioGesture, { passive: true });
    window.addEventListener('touchstart', onFirstAudioGesture, { passive: true });
    window.addEventListener('keydown', onFirstAudioGesture);
    window.addEventListener('wheel', onFirstAudioGesture, { passive: true });

    const onPointerOverUi"""
if init_anchor in app_source:
    app_source = app_source.replace(init_anchor, init_new, 1)
elif "const onFirstAudioGesture" not in app_source:
    raise SystemExit("Sound engine initialization point not found")

cleanup_anchor = "      sound.dispose();"
cleanup_new = """      window.removeEventListener('pointerdown', onFirstAudioGesture);
      window.removeEventListener('touchstart', onFirstAudioGesture);
      window.removeEventListener('keydown', onFirstAudioGesture);
      window.removeEventListener('wheel', onFirstAudioGesture);
      sound.dispose();"""
if cleanup_anchor in app_source:
    app_source = app_source.replace(cleanup_anchor, cleanup_new, 1)
elif "window.removeEventListener('pointerdown', onFirstAudioGesture);" not in app_source:
    raise SystemExit("Sound engine cleanup point not found")

reveal_anchor = "            sound.setInPortal(info.inPortal);"
reveal_new = """            sound.setInPortal(info.inPortal);
            if (info.introProgress < 0.08) {
              logoRevealSoundPlayedRef.current = false;
            } else if (info.introProgress > 0.72 && !logoRevealSoundPlayedRef.current && sound.isOn()) {
              logoRevealSoundPlayedRef.current = true;
              // Reuse the existing layered iris swoosh / sub impact timed to the logo zoom.
              sound.portalWarp('hub');
            }"""
if reveal_anchor in app_source:
    app_source = app_source.replace(reveal_anchor, reveal_new, 1)
elif "logoRevealSoundPlayedRef.current = true;" not in app_source:
    raise SystemExit("Logo reveal progress callback not found")


def get_button(source, handler, scope_start=0):
    handler_marker = f"onClick={{{handler}}}"
    handler_pos = source.find(handler_marker, scope_start)
    if handler_pos < 0:
        raise SystemExit(f"Could not find {handler} button in the expected control group")
    button_start = source.rfind("<button", scope_start, handler_pos)
    button_end = source.find("</button>", handler_pos)
    if button_start < 0 or button_end < 0:
        raise SystemExit(f"Could not isolate the {handler} button")
    button_end += len("</button>")
    return button_start, button_end, source[button_start:button_end]

# 1) In the cue/status rail, keep both controls in its existing flex group.
# The theme switch must come first so the sound toggle sits immediately to its right.
dynamic_marker = "{/* Dynamic unboxed bottom-right status & toggles"
dynamic_start = app_source.find(dynamic_marker)
if dynamic_start < 0:
    raise SystemExit("Could not find the existing bottom-right status/toggles group")
sound_start, sound_end, sound_button = get_button(app_source, "handleToggleSound", dynamic_start)
if 'data-sound-toggle' not in sound_button:
    sound_button = sound_button.replace('type="button"', 'type="button" data-sound-toggle="true"', 1)
theme_start, theme_end, theme_button = get_button(app_source, "toggleTheme", sound_end)
if sound_start > theme_start:
    raise SystemExit("Unexpected bottom control order; refusing an unsafe reorder")
app_source = app_source[:sound_start] + theme_button + "\n        " + sound_button + app_source[theme_end:]
print("paired cue/status controls: theme toggle immediately left of sound toggle")

# 2) When the cue/status rail is hidden, render the same two controls in one shared
# fixed flex wrapper. This replaces the old standalone theme button and avoids
# overlapping independently-positioned fixed elements.
secondary_marker = "{/* Discreet unboxed bottom-right theme switcher once scrolled into Plans */}"
route_marker = "{/* Route-scoped scroll tracks matching reference proportions */}"
secondary_start = app_source.find(secondary_marker)
secondary_end = app_source.find(route_marker, secondary_start)
if secondary_start < 0 or secondary_end < 0:
    raise SystemExit("Could not find the alternate bottom-right theme switcher block")
secondary_block = app_source[secondary_start:secondary_end]
_, _, alternate_theme_button = get_button(secondary_block, "toggleTheme")
alternate_theme_button = re.sub(
    r'focus-reveal fixed z-30 right-\[[^"]+\] bottom-\[[^"]+\] ',
    '',
    alternate_theme_button,
    count=1
)
# Reuse the exact sound button markup from the primary control group.
sound_button_inline = re.sub(
    r'\s+',
    ' ',
    sound_button
).strip()
alternate_controls = f"""
      {{/* Paired bottom-right sound and theme controls when the cue rail is hidden */}}
      {{!showCue && showHeader && (
        <div className="focus-reveal fixed z-30 right-[max(14px,3vw)] bottom-[calc(0.95rem+env(safe-area-inset-bottom,0px))] flex items-center gap-3.5 whitespace-nowrap font-mono-index text-[0.68rem] uppercase tracking-[0.09em]">
          {alternate_theme_button}
          {sound_button_inline}
        </div>
      )}}

      """
app_source = app_source[:secondary_start] + alternate_controls + app_source[secondary_end:]
app.write_text(app_source, encoding="utf-8")

import re
index_file = root / "index.html"
index_source = index_file.read_text(encoding="utf-8")
new_icon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 92 120'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='18' y1='18' x2='72' y2='104' gradientUnits='userSpaceOnUse'%3E%3Cstop offset='0%25' stop-color='%23a92827'/%3E%3Cstop offset='25%25' stop-color='%23e84435'/%3E%3Cstop offset='50%25' stop-color='%23ff6848'/%3E%3Cstop offset='75%25' stop-color='%23ff914c'/%3E%3Cstop offset='100%25' stop-color='%23f5ca79'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M45 4 74 28 80 78 45 116 12 80 18 30Z' fill='none' stroke='url(%23g)' stroke-width='5.2' stroke-linejoin='round'/%3E%3Cpath d='M18 30 52 46 74 28M52 46 45 116' fill='none' stroke='url(%23g)' stroke-opacity='0.88' stroke-width='4.2' stroke-linejoin='round'/%3E%3C/svg%3E"
pattern = r'(<link\s+rel="icon".*?href=")[^"]+("\s*/?>)'
updated, count = re.subn(pattern, lambda m: m.group(1) + new_icon + m.group(2), index_source, count=1, flags=re.S)
if count != 1:
    raise SystemExit("Expected exactly one active Formworks favicon in index.html")
if updated != index_source:
    index_file.write_text(updated, encoding="utf-8")
    print("applied: transparent original monolith favicon with warm gradient")
else:
    print("already applied: transparent original monolith favicon")


css_path = root / "src/index.css"
css_source = css_path.read_text(encoding="utf-8")
begin = css_source.find("/* Warm red-to-amber live accent")
if begin < 0:
    begin = css_source.find("/* Iconic 5-stop washed halo rainbow")
end = css_source.find("@media (prefers-reduced-motion: reduce)", begin)
if begin < 0 or end < 0:
    raise SystemExit("Could not locate the live accent CSS block")
warm_css = """/* Founder-name spectrum reused throughout the site: red -> vermilion -> ember -> amber -> gold. */
@keyframes prismLiveFlow {
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}
.prism-name {
  background-image: linear-gradient(105deg, var(--prism-1) 0%, var(--prism-2) 23%, var(--prism-3) 48%, var(--prism-4) 73%, var(--prism-5) 100%);
  background-size: 180% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: prismLiveFlow 11s ease-in-out infinite alternate;
}
.prism-hairline {
  background-image: linear-gradient(90deg, color-mix(in srgb, var(--prism-1) 28%, transparent), var(--prism-2), var(--prism-3), var(--prism-4), color-mix(in srgb, var(--prism-5) 72%, transparent));
  background-size: 180% 100%;
  animation: prismLiveFlow 13s ease-in-out infinite alternate;
}
"""
css_source = css_source[:begin] + warm_css + css_source[end:]
css_path.write_text(css_source, encoding="utf-8")
print("applied: warm live gradients in both themes")
