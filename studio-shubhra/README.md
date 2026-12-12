# Studio Shubhra — Website Concept

An editorial photography website concept prepared for Studio Shubhra, listed at 20, W Ghosh Para Road, Shyamnagar, Bhatpara, West Bengal 743127.

## Preview

https://studio-shubhra.ramans.workers.dev

## Design direction

- Warm paper / charcoal palette with restrained terracotta accents.
- Large serif typography and image-led editorial composition.
- Portfolio-first layout with simple contact conversion.
- Responsive navigation, reduced-motion support, lazy-loaded gallery imagery.
- Lenis 1.3.30 + GSAP 3.15.1 / ScrollTrigger, loaded from pinned CDNs.
- Single-file Worker response with a health endpoint at `/health`.

## Contact details used in this concept

The public business directory currently lists:
- Phone: +91 98040 30104
- Email: shubhamaystudio@gmail.com
- Address: 20, W Ghosh Para Road, Shyamnagar, Bhatpara, West Bengal 743127
- Listed hours: daily, 10:00 am–2:00 pm and 6:00 pm–10:00 pm. The page asks visitors to call and confirm before travelling.

These details should be reconfirmed directly with the studio before the website is treated as its official site.

## Important content note

This is an independent presentation concept, not an official Studio Shubhra website. All sample gallery photographs are illustrative stock images and are not represented as the studio's work. Replace them with the studio's approved photographs, confirm its services and opening hours, and obtain approval before making this the business's official public website.

## Files

- `index.html` — standalone website.
- `worker.js` — Cloudflare Worker source; serves the website and exposes `GET /health`.

## Deploy

The Worker is deployed as `studio-shubhra` on the `ramans.workers.dev` subdomain. The repository source is the canonical editable copy.
