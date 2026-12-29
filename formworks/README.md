# Formworks

Formworks is a self-contained studio website served by a Cloudflare Worker.

## Deployment

- Worker: `formworks`
- Live site: https://formworks.ramans.workers.dev
- Main page: `index.html`
- Legal pages: `privacy.html`, `terms.html` (served at `/privacy` and `/terms`)
- Worker entrypoint: `worker.js`
- Enquiry storage: Cloudflare D1 database `formworks-enquiries`, bound to the Worker as `DB`

The Worker currently embeds the site assets in its `ASSETS` object. When changing `index.html`, `privacy.html` or `terms.html`, update the corresponding embedded base64 asset in `worker.js` and deploy the Worker. The Worker handles static routes and `POST /api/enquiry`.

## Enquiry workflow

The two-step form validates project and contact details, requires consent, and sends JSON to `/api/enquiry`. The Worker validates the payload, applies a best-effort per-isolate submission throttle and honeypot check, then stores the enquiry in the D1 `enquiries` table. Each accepted enquiry receives a reference such as `FW-XXXXXXXX`.

There is no outbound email notification configured. Review new submissions in Cloudflare Dashboard → Workers & Pages → D1 → `formworks-enquiries` → `enquiries`. Respond to the email address in the stored record. Do not expose the database or add a public read endpoint.

## Legal and privacy notes

The policy and terms describe the current site and enquiry handling. Enquiry records are retained for up to 12 months after last meaningful contact unless a project or legal requirement needs longer; review and deletion are currently manual. Form values are not intentionally persisted in browser local storage. Update the legal pages if providers, data flows, retention, legal entity or services change.

## Verification

Before deployment, syntax-check all inline scripts, check duplicate IDs and CSS brace balance, confirm all embedded assets match their source files, and test the Worker routes and D1 insert path. Browser visual QA must be run separately on desktop and mobile.


The canonical deployment source is the root Formworks ZIP archive; deploy workflow builds it before publishing.
