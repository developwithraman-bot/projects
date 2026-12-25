#!/usr/bin/env bash
set -Eeuo pipefail

# Solstice: reproducible build + Cloudflare Workers Static Assets deployment.
# Run from any directory: bash /path/to/solstice-deploy-build.sh
ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
ARCHIVE="$ROOT/solstice-—-the-glass-observatory.zip"
APP_DIR="$ROOT/.solstice-build"
WORKER_NAME="solstice"
LIVE_URL="https://${WORKER_NAME}.ramans.workers.dev"
BUILD_ONLY="${1:-}"

fail() { printf '\n[solstice] ERROR: %s\n' "$*" >&2; exit 1; }
trap 'rc=$?; if [[ $rc -ne 0 ]]; then printf "\n[solstice] Failed at line %s (exit %s).\n" "$LINENO" "$rc" >&2; fi' EXIT

command -v unzip >/dev/null 2>&1 || fail "unzip is required."
command -v npm >/dev/null 2>&1 || fail "Node.js/npm are required."
command -v curl >/dev/null 2>&1 || fail "curl is required."
[[ -s "$ARCHIVE" ]] || fail "Source archive not found: $ARCHIVE"
[[ "$BUILD_ONLY" == "" || "$BUILD_ONLY" == "--build-only" ]] || fail "Usage: bash solstice-deploy-build.sh [--build-only]"

printf '[solstice] Preparing clean build workspace...\n'
rm -rf "$APP_DIR"
mkdir -p "$APP_DIR"
unzip -q "$ARCHIVE" -d "$APP_DIR"

# Locate the actual app root without assuming how the ZIP was packaged.
PACKAGE_JSON="$(find "$APP_DIR" -maxdepth 4 -type f -name package.json -not -path '*/node_modules/*' -print -quit)"
[[ -n "$PACKAGE_JSON" ]] || fail "No package.json found inside the source archive."
cd "$(dirname "$PACKAGE_JSON")"

[[ -f index.html || -d src ]] || fail "The extracted directory does not look like a Vite app."
printf '[solstice] App root: %s\n' "$PWD"

# Apply the repository-owned Beyond the Stars design layer to the unpacked app.
THEME_SOURCE="$ROOT/solstice-beyond-the-stars.css"
[[ -s "$THEME_SOURCE" ]] || fail "Missing design layer: $THEME_SOURCE"
mkdir -p public
cp "$THEME_SOURCE" public/solstice-beyond-the-stars.css
node -e 'const fs=require("fs"); const p="index.html"; let h=fs.readFileSync(p,"utf8"); const tag="<link rel=\"stylesheet\" href=\"/solstice-beyond-the-stars.css\">"; if (!h.includes(tag)) { if (/<\\/head>/i.test(h)) h=h.replace(/<\\/head>/i, tag+"\\n</head>"); else h=tag+"\\n"+h; fs.writeFileSync(p,h); }'
printf '[solstice] Beyond the Stars stylesheet attached.\\n'

# Vite 8.4.x needs the newer esbuild optional-peer range; keep this
# compatibility adjustment confined to the disposable build workspace.
npm pkg set 'devDependencies.esbuild=^0.28.2'
npm install --no-audit --no-fund
npm run build
[[ -s dist/index.html ]] || fail "Build completed without dist/index.html."

cat > worker.js <<'WORKER'
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  }
};
WORKER

cat > wrangler.toml <<'WRANGLER'
name = "solstice"
main = "worker.js"
compatibility_date = "2026-12-24"
compatibility_flags = ["nodejs_compat"]

[assets]
directory = "./dist"
binding = "ASSETS"
not_found_handling = "single-page-application"
WRANGLER

printf '\n[solstice] Build successful. Output size: '
du -sh dist | awk '{print $1}'

if [[ "$BUILD_ONLY" == "--build-only" ]]; then
  printf '[solstice] Build-only mode requested; skipping deployment.\n'
  exit 0
fi

[[ -n "${CLOUDFLARE_API_TOKEN:-}" ]] || fail "Set CLOUDFLARE_API_TOKEN before deployment."
printf '\n[solstice] Deploying Worker %s...\n' "$WORKER_NAME"
npx --yes wrangler@latest deploy --config wrangler.toml --name "$WORKER_NAME"

printf '[solstice] Waiting for the public endpoint...\n'
http_code=""
for attempt in $(seq 1 12); do
  http_code="$(curl -L -sS -o /tmp/solstice-smoke.html -w '%{http_code}' --max-time 20 "$LIVE_URL" || true)"
  [[ "$http_code" == "200" ]] && break
  sleep 5
done
[[ "$http_code" == "200" ]] || fail "Deployment command completed, but smoke test returned HTTP ${http_code:-no response}."
grep -qi '<html' /tmp/solstice-smoke.html || fail "Endpoint returned HTTP 200 but the response does not look like HTML."

printf '\n[solstice] DEPLOYMENT + HTTP SMOKE TEST PASSED\n'
printf '[solstice] Live URL: %s\n' "$LIVE_URL"
printf '[solstice] Note: run browser-based desktop/mobile, interaction and console regression checks separately.\n'
