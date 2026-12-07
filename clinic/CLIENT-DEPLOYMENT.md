# Client sales and deployment runbook — Aurelis Medical template

This file is an internal delivery guide for the website builder. The deployed demo is fictional and must be provisioned separately for every real clinic.

## 1. Product to sell

Sell this as a **clinic website with appointment-request management**, not as an EMR or full practice-management system.

Included:
- Branded responsive clinic website, service and clinician discovery, branches, opening hours, FAQs and contact information.
- Appointment request workflow with sample availability, duplicate slot protection and booking reference.
- General enquiries and newsletter capture.
- Private owner sign-in at `/admin`.
- Appointment and enquiry inbox, search, filters, status updates, internal coordination notes and CSV export.
- D1 database with AES-256-GCM encryption for patient names/contact fields, enquiry text, newsletter email and staff notes.
- Server-side password hashing, session cookies and audit records.

Not included:
- Clinical notes, diagnosis, treatment, prescriptions, medical documents, EMR, insurance, payment, telemedicine, patient self-service, SMS/WhatsApp reminders, automatic confirmation or multi-staff role management.
- The booking is a **request** until staff reviews and confirms it.

## 2. The data workflow

1. A visitor chooses a service, clinician, branch, visit type and preferred time.
2. The Worker validates the form and checks that the clinician is eligible for the selected service and time.
3. Contact details are encrypted in the Worker using AES-256-GCM before D1 persistence. The clinic's scheduling metadata remains queryable so the system can prevent slot conflicts.
4. Staff receive an optional notification email containing no customer details, or sign in to review the inbox.
5. An owner signs in at `/admin`, opens the record, contacts the visitor, changes the status and records a coordination-only note.
6. The owner can export appointment or enquiry data as CSV.
7. The clinic determines the retention period, restricts staff access and handles deletion/requests under its reviewed policy.

No customer registration is required to submit an appointment request. Customer accounts should only be introduced if the clinic later requires patient self-service and has a separately reviewed identity and privacy design.

## 3. Ownership and tenant isolation

For each client:
- Client owns its Cloudflare account, domain, D1 database, Worker, email provider account and billing method.
- Deploy one Worker and one D1 database for that client. Never share a customer database or encryption key across clinics.
- Generate a fresh `ADMIN_SETUP_TOKEN` and `DATA_ENCRYPTION_KEY` for each client deployment.
- Store secrets in Cloudflare Worker Secrets only. Keep a controlled, encrypted backup of the data-encryption key in an approved password manager or key vault. Without the original key, encrypted data cannot be decrypted.
- Give the client owner the initial setup token privately, then have the owner create their personal account and password. Do not create a shared staff password.
- The first owner setup is one-time; the setup endpoint rejects attempts after an owner exists.

## 4. Client onboarding checklist

Collect and verify before customization:
- Legal clinic name, brand assets, approved copy and client-owned domain.
- Real service list, actual prices (if shown), branches, addresses, contact channels and opening hours.
- Clinician names, approved biographies, qualifications and registration details verified by the clinic.
- Real clinician-to-service mapping, working days, appointment lengths, booking rules and who is authorized to confirm/cancel.
- Clinic owner name and work email.
- Privacy notice, consent wording, retention period, contact/withdrawal process and staff access policy reviewed by the clinic's legal/privacy adviser.
- Named client technical owner and billing contact.

Implementation:
1. Create/deploy the Worker and D1 database in the client's Cloudflare account.
2. Apply the checked-in `schema.sql` to the new empty D1 database.
3. Set Worker secrets: `ADMIN_SETUP_TOKEN`, `DATA_ENCRYPTION_KEY`, and `RATE_SALT` (unique random value).
4. Set D1 binding `DB` to the client's database.
5. Set optional Worker variables `EMAIL_FROM` and `NOTIFICATION_EMAIL`; add `RESEND_API_KEY` as a Worker secret after verifying the sender domain.
6. Configure the client's domain/route and HTTPS.
7. Send the one-time setup token privately; owner creates account, saves their password and signs in.
8. Test booking validation with approved test records, D1 persistence, encrypted storage, staff access, status changes, CSV export and notification delivery. Remove all test records afterwards.
9. Confirm desktop/mobile rendering, privacy wording and operational responsibilities with the client.
10. Hand over the account, billing ownership, key-recovery procedure and support contact.

## 5. Operational security checklist before real patient contact details are collected

- Run a separate security review and test the deployed build; this template has not been independently penetration-tested or certified.
- Configure Turnstile and review abuse/rate limiting. The current form protection uses same-origin checks, a honeypot and basic D1-backed throttling; Turnstile is not yet configured.
- Review CSP, security headers, cookie settings, session expiry and staff account recovery. MFA and multi-user staff roles are not implemented in this MVP.
- Set spending alerts/limits; review Cloudflare logs and D1 usage.
- Establish encrypted backups and test a restore. Store the database backup and encryption-key recovery material separately with restricted access.
- Approve retention/deletion and incident response procedures. Verify that notes are used only for appointment coordination and do not contain clinical details.
- Confirm the applicable Indian privacy/healthcare requirements, notices, consent, processor terms, cross-border/data-location needs and commencement dates with qualified counsel. This source code does not confer regulatory compliance.
- Do not promise that this site is compliant with any healthcare law or substitutes for the clinic's clinical record system.

## 6. Hosting and recurring cost

Recommended baseline for a production client:
- Cloudflare Workers Paid Standard: **US$5/month minimum per Cloudflare account**. It includes 10 million requests/month and 30 million CPU milliseconds/month, with usage charges above included allowances.
- D1 is available on Free and Paid Workers plans. Free allowance includes 5 million rows read/day, 100,000 rows written/day and 5 GB total storage. Paid includes large monthly read/write allowances; storage/overage depends on actual usage.
- Resend notification email can start on the Free plan (currently 3,000 emails/month, maximum 100/day) after sender-domain verification.
- Domain registration/renewal, email upgrades, payment provider fees and SMS/WhatsApp are separate.

Indicative conversion only: at an example USD/INR mid-market rate of ₹92.78 per USD, the $5 Workers baseline is about ₹464/month before card/FX margin and taxes. Recheck the actual Cloudflare bill and FX rate when quoting.

## 7. Suggested freelancer pricing (Raman's starting quote, not a claimed market average)

For the clinic website + request-management dashboard:
- One-time design adaptation, data setup, deployment, testing and handover: **₹30,000–₹45,000**.
- Managed hosting, monitoring, dependency/security updates and up to one small content/change request per month: **₹2,499–₹3,499/month**.
- Domain paid by the client at registrar cost. Cloudflare Worker Paid cost is included in the recurring package; disclose that infrastructure is a pass-through operating cost inside the retainer.
- Additional pages, copywriting, photography, custom integrations, email/SMS charges, legal advice and major feature additions are quoted separately.
- Define support window, response target, backup schedule, cancellation and data-export/handover terms in the contract.

For early portfolio customers, discount the one-time setup—not the monthly service to a level that cannot cover infrastructure and ongoing support. The clinic must keep its own Cloudflare billing relationship.

## 8. Shop version is a separate product

Do not sell this clinic workflow as an ecommerce order manager. For a shop, retain guest checkout as the default and add a separate order workflow:
- Tables: products, variants, inventory, carts (optional), orders, order_items, payments, fulfilments, webhook_events and admin users.
- Product page -> cart -> checkout -> payment provider hosted checkout -> signed webhook verification -> mark payment paid -> reserve/deduct stock -> order confirmation -> admin order queue -> packing/shipping/refund status.
- Admin dashboard: new/paid/processing/shipped/delivered/cancelled/refunded filters, customer contact, line items, address, payment reference, stock changes, CSV export and audit trail.
- Use a payment provider such as Razorpay for India. Verify webhook signatures server-side; never store card number, CVV or UPI PIN. Do not mark an order paid based only on the browser redirect.
- Offer accounts only for repeat customers who need saved addresses/order history; guest checkout usually converts with less friction.

Build and price that as a separate shop template rather than mixing shop inventory/payment assumptions into the clinic booking database.
