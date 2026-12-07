# Aurelis Medical — premium clinic website template

A polished fictional private-clinic website running on a Cloudflare Worker with a D1-backed demo booking-request API.

## Design / product references
The UX takes broad inspiration from publicly visible patterns in One Medical (self-service appointment changes and virtual care), premium private-clinic journeys (clear clinician credentials and booking access), and clinic website refresh work that reduces friction between service discovery and booking. No third-party brand assets or page layouts have been copied.

## Included
- Editorial private-clinic visual identity, responsive layout, theme switch, reduced-motion support, responsive sticky mobile actions.
- Service directory, six fictional clinician profiles, search, sample programme pricing, two fictional clinic branches, FAQ, health-journal previews.
- Multi-step appointment request flow, clinician/day-based availability API, D1 persistence, unique clinician/date/time constraint, booking reference.
- General enquiry form, newsletter capture, patient-space and clinic-workspace UI previews using synthetic records only, plus article previews.
- Same-origin POST checks, input validation, honeypot field, basic D1 request throttling, security headers.

## Image credits
- Consultation hero: Vitaly Gariev, via Unsplash, licensed under the Unsplash License (https://unsplash.com/photos/doctor-consults-with-patient-in-medical-office-iyeUwItlIPk).
- Waiting-room image: Amelia Lowell, via Unsplash, licensed under the Unsplash License (https://unsplash.com/photos/modern-waiting-room-with-white-chairs-and-plants-VBzRklOb7JA).

## Fictional template data
Every doctor, qualification, branch, fee, address, schedule, package and programme is fabricated for presentation. Registration identifiers and testimonials are intentionally not fabricated. Replace all sample facts with evidence-backed clinic details before a client launch.

## Demo limitations / patient safety
- A saved appointment is a request only, never a confirmed clinical appointment.
- No diagnosis, treatment advice, EMR, patient portal authentication, OTP, operational staff/admin dashboard (the workspace is a static preview only), secure records, document upload, prescription, telemedicine video, insurance, payment, invoice, SMS/email reminders or patient-management actions are enabled.
- D1 stores demo contact data as plain fields. Do not use real patient data. Production requires field-level encryption, strict RBAC, secure authentication, audit logs, retention controls, Turnstile, managed rate limiting, and reviewed consent and privacy implementation.
- Newsletter rows remain pending; there is no double-opt-in email delivery configured.
- No SMS, WhatsApp, email, payments, maps or analytics credentials have been supplied.
- Privacy policy, terms, consent, data-retention and advertising materials are not provided; have them reviewed by qualified legal counsel and relevant healthcare regulators before real-world use.

## Deploy
The Worker is bound to Cloudflare D1 database clinic-bookings. Run `wrangler dev` for local development and `wrangler deploy` to deploy. Never commit real credentials.