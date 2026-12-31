from pathlib import Path
import sys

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
import re
index_file = root / "index.html"
index_source = index_file.read_text(encoding="utf-8")
new_icon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%23050505'/%3E%3Cpath d='M17 49V15h32v8H26v7h19v8H26v11Z' fill='%23ff5548'/%3E%3C/svg%3E"
pattern = r'(<link\\s+rel="icon".*?href=")[^"]+("\\s*/?>)'
updated, count = re.subn(pattern, lambda m: m.group(1) + new_icon + m.group(2), index_source, count=1, flags=re.S)
if count != 1:
    raise SystemExit("Expected exactly one active Formworks favicon in index.html")
if updated != index_source:
    index_file.write_text(updated, encoding="utf-8")
    print("applied: minimal F favicon")
else:
    print("already applied: minimal F favicon")
