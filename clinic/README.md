# Aurelis Medical — premium clinic website + staff workspace template

A premium, fictional private-clinic website running on Cloudflare Workers with D1 persistence and a private staff workspace. It is a template/demo, not a live clinical service.

## Public website

- Premium editorial clinic design, responsive layouts, dark mode and reduced-motion support.
- Six fictional service categories and clinician profiles, sample programme pricing, two fictional branches, opening hours, FAQ and journal previews.
- Multi-step appointment request: service, clinician, branch, visit format, preferred date/time and contact details.
- General enquiry form and newsletter capture.
- The booking API validates service/clinician compatibility, sample clinic schedule and available slot uniqueness before saving.
- Requests are **not confirmations**. Staff must review and confirm them from the workspace.

## Private staff workspace

Open `/admin` on the deployed Worker.

- One-time owner setup protected by the `ADMIN_SETUP_TOKEN` Worker secret. Public registration is disabled.
- Email + password sign-in; passwords are hashed server-side using PBKDF2-HMAC-SHA-256 (600,000 iterations) with a unique random salt.
- HttpOnly, Secure, SameSite=Strict session cookie; sessions are stored as SHA-256 token hashes and expire after seven days.
- Owner can change their password. Password changes revoke other active sessions.
- Appointment inbox: search, filter by requested/confirmed/cancelled, inspect contact and booking details, update status, add internal coordination notes.
- Enquiry inbox: search, filter by new/in-progress/resolved, inspect and manage enquiries.
- CSV export for appointments and enquiries.
- Admin actions are written to `admin_audit_logs`.
- Staff notes are for coordination only. Do not store diagnoses, treatment plans or medical records here.
- Dashboard data is fetched only after authentication. Customer-facing pages do not expose customer records.

## First-time owner setup

1. Deploy the Worker with its D1 binding.
2. Add a unique, high-entropy `ADMIN_SETUP_TOKEN` as a Cloudflare Worker secret. Never put this value in Git or frontend source.
3. Open `https://YOUR-HOST/admin`, paste the setup key, and create the clinic owner's named account and password.
4. Save the password in a password manager. The setup endpoint becomes permanently unavailable once the first owner has been created.
5. For every customer deployment, generate a new setup token and use a separate Worker and D1 database. Do not reuse the demo token across clients.

The current demo deployment has an owner setup key and data-encryption key held as Worker secrets. Both must be replaced with unique values for each client deployment.

## Optional email notifications

The dashboard is the source of truth even when no email provider is configured. To notify the clinic when an appointment request or enquiry arrives, configure:

- `RESEND_API_KEY` as a Worker secret.
- `EMAIL_FROM` as a verified sender identity on the client's email domain (Worker environment variable).
- `NOTIFICATION_EMAIL` as the clinic inbox to receive alerts (Worker environment variable).

The notification message contains no customer details; staff sign in to the workspace to review the record. Email delivery is optional and is not enabled until a client configures the provider and verifies the sender domain.

## Cloudflare deployment and cost

- Worker name: `clinic`; D1 binding name: `DB`.
- D1 database name: `clinic-bookings`.
- `DATA_ENCRYPTION_KEY` is a required 32-byte random hex Worker secret. It encrypts names, contact fields, enquiry message text, internal notes and newsletter addresses using AES-256-GCM. Newsletter deduplication uses a keyed HMAC lookup hash.
- Use the Workers Paid Standard plan for production authentication. Current baseline is USD $5/month per Cloudflare account, with 10 million Worker requests and 30 million CPU milliseconds included monthly; overages apply beyond included usage.
- D1 is included with Free and Paid Workers plans. Free allowance: 5 million rows read/day, 100,000 rows written/day and 5 GB storage across the account; Paid includes 25 billion reads/month, 50 million writes/month and 5 GB-month before usage charges.
- Set a spending limit and monitor D1/Worker usage. Current pricing and limits can change; confirm in the client's Cloudflare dashboard before quoting.
- Cloudflare Turnstile is a free optional layer for public forms. The current template uses same-origin checks, a honeypot and basic D1-backed request throttling; Turnstile is not yet configured.
- Domain registration, optional email-provider costs, payment processing and SMS/WhatsApp charges are separate.

## Current template limitations

- All clinic names, clinicians, qualifications, fees, branch names/addresses, schedules, programmes and sample content are fictional.
- Names, email addresses, phone numbers, enquiry text, staff notes and newsletter emails are encrypted before they are written to D1. Appointment scheduling fields (service, clinician, date/time, branch and status) remain queryable operational metadata; do not store clinical histories or diagnoses.
- Back up the `DATA_ENCRYPTION_KEY` securely and separately from the database. Losing it makes encrypted customer fields unrecoverable. Generate a different key per client deployment; plan key rotation and test restores before real production use.
- The current owner workspace is a single-owner account model; team invites, role-based staff permissions and password-reset emails are not included.
- No patient portal, electronic medical record, clinical notes, diagnoses, prescriptions, telemedicine, medical document uploads, insurance, payments, invoices, customer OTP, SMS, WhatsApp or automated reminders are implemented.
- Newsletter signups remain pending; no double-opt-in email flow is configured.
- Email alerts require the client's Resend account, API key and verified sender domain.
- The appointment availability is illustrative, not a real clinic calendar or external scheduling integration.
- Privacy notice, terms, consent language, retention policy, security responsibilities and healthcare advertising content need client-specific legal and clinical review before production.
- Never enter emergency information or medical history into these forms.

## India privacy and healthcare launch checklist

Before a real clinic uses this system, the clinic must decide and document its lawful purpose, notice, retention periods, access policies, contact/withdrawal process, incident response, processor agreements and deletion workflow. Confirm the current commencement dates and obligations under the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 with qualified counsel. Do not market this as an EMR or as a compliant patient-record system.

## Image credits

- Consultation hero: Vitaly Gariev, via Unsplash, under the Unsplash License: https://unsplash.com/photos/doctor-consults-with-patient-in-medical-office-iyeUwItlIPk
- Waiting-room image: Amelia Lowell, via Unsplash, under the Unsplash License: https://unsplash.com/photos/modern-waiting-room-with-white-chairs-and-plants-VBzRklOb7JA


## Client delivery runbook

See [`CLIENT-DEPLOYMENT.md`](./CLIENT-DEPLOYMENT.md) for the repeatable client onboarding, account isolation, setup, security checklist, pricing assumptions and separate shop workflow.

## Deploy locally

The project includes `wrangler.jsonc` and `schema.sql`. Bind the client-specific D1 database as `DB`, apply the schema to a newly provisioned database, configure Worker secrets/variables, and deploy with Wrangler. Never commit real credentials, customer information or setup tokens.
