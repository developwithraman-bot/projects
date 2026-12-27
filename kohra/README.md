# Kohra — Cloudflare Worker

This Worker serves the committed `kohra-final-site.zip` export as a self-contained website. The archive is embedded in `worker.js`; the Worker extracts individual entries on demand using the Workers Compression Streams API. The Worker does not fetch the archive from GitHub at runtime; bundled files are served from the embedded copy. Any third-party resources explicitly referenced by the original HTML remain unchanged.

## Deploy

From this directory:

```sh
npx wrangler deploy
```

Live endpoint: https://kohra.ramans.workers.dev

The exported `index.html`, `og.jpg`, `robots.txt`, `_headers`, and `vendor/` assets are served from the embedded archive without editing the original site.
