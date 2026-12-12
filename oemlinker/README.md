# OEMLinker

React + GSAP manufacturing enquiry website served by a Cloudflare Worker, with Cloudflare D1 persistence.

## Stack
- React 19 ES modules
- GSAP 3 + ScrollTrigger for scroll-driven motion
- Cloudflare Workers API
- Cloudflare D1 database

## API
- `GET /api/health` — database connectivity check.
- `POST /api/inquiries` — validated public project enquiry intake.

The public API intentionally has no list/read endpoint. Enquiries are stored in D1 and can be reviewed from the Cloudflare account/database console. The intake includes server-side validation, a honeypot field, parameterised SQL, hashed-IP rate limiting (5 submissions per hour), and no public exposure of stored leads.

## Database
Database: `oemlinker-production`
Binding: `DB`
Schema: `migrations/0001_oemlinker.sql`

The migration has been applied to the production D1 database.

## Frontend
React is loaded as ES modules. GSAP ScrollTrigger drives hero parallax, staged headline reveal, section entrances, process progression, and navigation state. The interface respects reduced-motion preferences and supports touch/mobile navigation.

## Deployment
The Worker serves `index.html` from the repository default branch and routes `/api/*` to D1.
