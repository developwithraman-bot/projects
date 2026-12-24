#!/usr/bin/env bash
set -euo pipefail

ARCHIVE="solstice-—-the-glass-observatory.zip"
APP_DIR=".solstice-build"

if [[ ! -s "$ARCHIVE" ]]; then
  echo "Missing Solstice source archive: $ARCHIVE" >&2
  exit 1
fi

rm -rf "$APP_DIR"
mkdir -p "$APP_DIR"
unzip -q "$ARCHIVE" -d "$APP_DIR"

cd "$APP_DIR"
npm install --no-audit --no-fund
npm run build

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

test -s dist/index.html
echo "Solstice production bundle ready."
