from pathlib import Path
import sys
import re

root = Path(sys.argv[1])

# Temporary source inspection: report the real bottom control markup before placement.
seen = 0
for source_path in (root / "src").rglob("*"):
    if source_path.suffix.lower() not in {".tsx", ".ts", ".jsx", ".js", ".css"}:
        continue
    try:
        source_lines = source_path.read_text(encoding="utf-8").splitlines()
    except (UnicodeDecodeError, OSError):
        continue
    for line_no, source_line in enumerate(source_lines, 1):
        if re.search(r"theme|dark|light|moon|sun|toggle|bottom-|right-|fixed", source_line, re.I):
            print(f"[control-source] {source_path.relative_to(root)}:{line_no}: {source_line[:420]}")
            seen += 1
            if seen >= 90:
                break
    if seen >= 90:
        break
print(f"[control-source] inspected {seen} candidate source lines")
app_inspect = root / "src/App.tsx"
if app_inspect.exists():
    app_lines = app_inspect.read_text(encoding="utf-8").splitlines()
    print("[control-source] BEGIN APP BOTTOM-CONTROLS")
    for line_no in range(max(0, len(app_lines) - 320), len(app_lines)):
        print(f"[app-bottom] {line_no + 1}: {app_lines[line_no]}")
    print("[control-source] END APP BOTTOM-CONTROLS")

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
app_source, removed = re.subn(r'        <button\s+type="button"\s+onClick={handleToggleSound}.*?        </button>\n', "", app_source, count=1, flags=re.S)
if removed:
    print("removed cue-bound sound toggle")
# Keep the theme switch immediately left of the sound control; sound is the rightmost item.
theme_pattern = re.compile(r'<button\\b(?:(?!</button>).)*?</button>', re.S | re.I)
theme_matches = list(theme_pattern.finditer(app_source))
theme_updated = False
for match in reversed(theme_matches):
    block = match.group(0)
    if re.search(r'(aria-label|title)=["\'][^"\']*(theme|dark|light)', block, re.I):
        revised = re.sub(r'right-\\[[^\\]]+\\]', 'right-[calc(max(12px,3vw)+44px)]', block, count=1)
        if revised != block:
            app_source = app_source[:match.start()] + revised + app_source[match.end():]
            theme_updated = True
        break
if not theme_updated:
    print("theme control selector not exposed; keep its original position and place sound at the far-right edge")
persistent_marker = '      <div ref={canvasMountRef} aria-hidden="true" />'
persistent_control = """      {/* Persistent ambient sound control — independent of cue visibility and theme. */}
      <button
        type="button"
        onClick={handleToggleSound}
        aria-pressed={soundOn}
        aria-label={soundOn ? "Turn ambient sound off" : "Turn ambient sound on"} title={soundOn ? "Sound on" : "Sound off"}
        className="fixed z-40 right-[max(12px,3vw)] bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] w-9 h-9 inline-flex items-center justify-center text-[#d83b2d] dark:text-[#ffad42] hover:text-[#ff6848] dark:hover:text-[#ffd166] transition-colors cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-current"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="w-[18px] h-[18px] fill-none stroke-current stroke-[1.55]" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" opacity={soundOn ? 1 : 0.32} />
        </svg>
      </button>

"""
if persistent_control not in app_source:
    if persistent_marker not in app_source:
        raise SystemExit("Theme switcher insertion point missing")
    app_source = app_source.replace(persistent_marker, persistent_marker + "\n\n" + persistent_control, 1)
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
