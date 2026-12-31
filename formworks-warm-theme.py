from pathlib import Path
import sys
import re

root = Path(sys.argv[1])

# Inspect original button treatment before adding the upgraded mesh/amber motion.
for rel in ("src/index.css", "src/motion.css", "src/App.tsx"):
    p = root / rel
    if not p.exists():
        continue
    rows = p.read_text(encoding="utf-8").splitlines()
    print(f"[button-inspect] BEGIN {rel}")
    for n, line in enumerate(rows, 1):
        if re.search(r"fw-btn|button|keyframes|prism-name|amber|mesh|outline", line, re.I):
            print(f"[button-inspect] {rel}:{n}: {line[:520]}")
    print(f"[button-inspect] END {rel}")

for rel, ranges in {
    "src/motion.css": [(1, 125), (235, 255)],
    "src/index.css": [(1, 110)],
}.items():
    p = root / rel
    rows = p.read_text(encoding="utf-8").splitlines()
    for start, end in ranges:
        print(f"[button-css] BEGIN {rel}:{start}-{min(end, len(rows))}")
        for i in range(start - 1, min(end, len(rows))):
            print(f"[button-css] {rel}:{i+1}: {rows[i]}")
        print(f"[button-css] END {rel}:{start}-{end}")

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
  --prism-5: #7a746a;""", """--prism-1: #8f211d;
  --prism-2: #d83b2d;
  --prism-3: #f06432;
  --prism-4: #ff9a3c;
  --prism-5: #ffc857;""", "light prism palette")
replace("src/index.css", """--prism-1: #9a78d6;
  --prism-2: #b99cf0;
  --prism-3: #e2a8e4;
  --prism-4: #a9b4f2;
  --prism-5: #d9d3c7;""", """--prism-1: #a92827;
  --prism-2: #ff5548;
  --prism-3: #ff783e;
  --prism-4: #ffad42;
  --prism-5: #ffd166;""", "dark prism palette")
replace("src/index.css", "/* Iconic 5-stop washed halo rainbow — live seamless shimmer anchored strictly to key lockups */", "/* Warm red-to-amber live accent, anchored to key lockups. */", "prism description")
replace("src/motion.css", "--brand: #7e57b8;\n  --brand-deep: #563a86;", "--brand: #d83b2d;\n  --brand-deep: #8f211d;", "light brand")
replace("src/motion.css", "--brand: #b99cf0;\n  --brand-deep: #9a78d6;", "--brand: #ff5548;\n  --brand-deep: #a92827;", "dark brand")
motion = root / "src/motion.css"
s = motion.read_text(encoding="utf-8")
motion = root / "src/motion.css"
s = motion.read_text(encoding="utf-8")
start = "/* Washed live accent: one slow drift through the spectrum."
new_wash = """/* Persistent washed ember spectrum: every warm tone is present together. */
@property --warm-drift { syntax: '<angle>'; inherits: true; initial-value: 0deg; }
:root {
  --brand: #e94b32;
  --brand-deep: #9f241f;
  --prism-1: #9f241f;
  --prism-2: #d83b2d;
  --prism-3: #ef5935;
  --prism-4: #f58a3d;
  --prism-5: #f3c36b;
  --warm-ember-wash: linear-gradient(118deg, #9f241f 0%, #d83b2d 22%, #ef5935 48%, #f58a3d 72%, #f3c36b 100%);
  animation: fwEmberDrift 18s ease-in-out infinite alternate;
}
:root.dark, .dark {
  --brand: #ff624d;
  --brand-deep: #a92827;
  --prism-1: #a92827;
  --prism-2: #e84435;
  --prism-3: #ff6848;
  --prism-4: #ff914c;
  --prism-5: #f5ca79;
  --warm-ember-wash: linear-gradient(118deg, #a92827 0%, #e84435 22%, #ff6848 48%, #ff914c 72%, #f5ca79 100%);
}
@keyframes fwEmberDrift {
  from { --warm-drift: 0deg; }
  to { --warm-drift: 18deg; }
}
@media (prefers-reduced-motion: reduce) {
  :root { animation: none; }
}
"""
if start in s:
    s = s[:s.index(start)] + new_wash
elif "Persistent washed ember spectrum" not in s:
    raise SystemExit("Expected live spectrum animation not found in src/motion.css")
motion.write_text(s, encoding="utf-8")
replace("src/lib/portalTransition.ts", "dark: ['#9a78d6', '#b99cf0', '#e2a8e4', '#a9b4f2', '#d9d3c7'],\n  light: ['#563a86', '#7e57b8', '#a8569c', '#5f62b8', '#7a746a'],", "dark: ['#a92827', '#ff5548', '#ff783e', '#ffad42', '#ffd166'],\n  light: ['#8f211d', '#d83b2d', '#f06432', '#ff9a3c', '#ffc857'],", "portal transition palette")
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
warm_css = """/* Persistent warm live accent: red, ember, orange and gold remain visible together. */
@keyframes prismLiveFlow {
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}
.prism-name {
  background-image: linear-gradient(105deg, #8f211d 0%, #d83b2d 23%, #ef5935 48%, #f58a3d 72%, #f3c36b 100%);
  background-size: 180% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: prismLiveFlow 11s ease-in-out infinite alternate;
}
.dark .prism-name {
  background-image: linear-gradient(105deg, #a92827 0%, #e84435 23%, #ff6848 48%, #ff914c 72%, #f5ca79 100%);
}
.prism-hairline {
  background-image: linear-gradient(90deg, rgba(159,36,31,.2), rgba(216,59,45,.62), rgba(239,89,53,.72), rgba(245,138,61,.66), rgba(243,195,107,.4));
  background-size: 180% 100%;
  animation: prismLiveFlow 13s ease-in-out infinite alternate;
}
.dark .prism-hairline {
  background-image: linear-gradient(90deg, rgba(169,40,39,.72), rgba(232,68,53,.82), rgba(255,104,72,.9), rgba(255,145,76,.84), rgba(245,202,121,.7));
}
"""
css_source = css_source[:begin] + warm_css + css_source[end:]
css_path.write_text(css_source, encoding="utf-8")
print("applied: warm live gradients in both themes")
