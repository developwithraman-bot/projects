# Kohra — Cloudflare Worker

The live website is built from the committed **`kohra-site-v3.zip`** export at the repository root. Its contents are embedded in `worker.js`; the Worker extracts and serves each archive entry on demand using the Workers Compression Streams API.

The original exported `index.html`, `og.jpg`, `robots.txt`, `_headers`, and `vendor/` assets are served without rewriting the design or page source. The Worker does not fetch the archive from GitHub at runtime. Any third-party resources explicitly referenced by the original HTML remain unchanged.

## Deploy

From this directory:

```sh
npx wrangler deploy
```

Live endpoint: https://kohra.ramans.workers.dev

Source archive: `kohra-site-v3.zip`
