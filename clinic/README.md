# Haven Clinic — demo build

Cloudflare Worker + D1-backed appointment-request and general-enquiry demo.

## Included
- Responsive clinic landing page with services, fictional doctor placeholders, FAQ and contact form.
- Appointment-request API with server-side validation, same-origin checks, honeypot, basic per-IP throttling and a unique clinician/date/time constraint.
- D1 persistence for requests and enquiries; health endpoint at /api/health.
- Security headers, no analytics, no payment capture and no medical document uploads.

## Important: not production-ready for real patients
- Replace all clinic details, doctor names, credentials, registration numbers, schedules, address, hours, emergency number and copy with verified information.
- This is a REQUEST system only. Demo slots are not real availability and requests are not confirmed appointments.
- No patient portal, OTP, staff dashboard, doctor scheduling engine, slot holds, reschedule/cancel links, waitlist, reminders, email/SMS, teleconsultation, payments, invoices, prescriptions, document storage or audit dashboard is enabled.
- Do not enter symptoms, diagnoses, reports or other health information. This demo does not implement healthcare-grade field encryption, staff access controls, 2FA, verified OTP, retention workflows or breach response.
- No Turnstile keys or transactional messaging credentials were supplied. Basic D1 throttling is not a substitute for a production rate-limiting service.
- Privacy policy, terms, consent, retention and advertising compliance require review by qualified legal counsel and relevant regulators before launch.

## Local commands
Install Wrangler in your development environment, then run: wrangler dev; wrangler deploy.
Set RATE_SALT as a Worker secret before public use. Never commit secrets.