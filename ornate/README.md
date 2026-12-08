# Ornate – The Fashion Loft

Production website source for **https://ornate.ramans.workers.dev**.

## Add your photographs

Upload your real brand photographs into the matching folders below. Keep the filenames exactly as shown, or update the corresponding `src` in `index.html`.

### Image slots

| Folder | Filename | Used for |
|---|---|---|
| `assets/hero/` | `hero-main.webp` | Homepage hero |
| `assets/collections/` | `bridal-01.webp` | Bridal & wedding card |
| `assets/collections/` | `festive-01.webp` | Festive collection card |
| `assets/collections/` | `sarees-01.webp` | Designer sarees card |
| `assets/collections/` | `blouses-01.webp` | Designer blouses card |
| `assets/collections/` | `indo-western-01.webp` | Indo-Western card |
| `assets/collections/` | `everyday-01.webp` | Everyday style card |
| `assets/transformations/` | `saree-before-01.webp` | Original saree |
| `assets/transformations/` | `saree-after-01.webp` | Recreated outfit |
| `assets/founders/` | `shruti-modi-sonia-jaiswal.webp` | Founders' story |
| `assets/studio/` | `virtual-styling.webp` | Remote styling section |
| `assets/craft/` | `embroidery-detail.webp` | Optional craftsmanship detail |
| `assets/lookbook/` | Add more images | Future lookbook expansion |

### Recommended image preparation
- Use WebP or AVIF where possible.
- Hero: landscape or portrait crop, ideally 1600px or wider.
- Collection cards: portrait 4:5 crop.
- Transformation pair: matching dimensions and similar framing.
- Founders: landscape or portrait photograph with both founders visible.
- Keep each image ideally under 500 KB without visible quality loss.

After adding photographs to this folder on GitHub, the Worker serves them from the same path. Image updates may take up to five minutes to clear edge cache.

## Local preview
Open `index.html` directly in a browser, or serve this folder with any local static server.

## Deployment
The Cloudflare Worker named `ornate` proxies this repository folder and serves the site at:
https://ornate.ramans.workers.dev

The Worker source is in `worker.js`. It reads the published files from the public GitHub repository, so new photographs added to `assets/` become available without a separate Worker code deployment.

## Important
- Appointment and custom-order forms create a prefilled WhatsApp message. The customer sends it after reviewing it.
- Appointment times are requests, not confirmed bookings.
- No payment gateway or customer database is connected in this first release.
- Confirm review links and the current public review count before adding direct review badges.
