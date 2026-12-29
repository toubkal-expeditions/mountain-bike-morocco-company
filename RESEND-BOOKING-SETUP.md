# Booking emails with Resend

The existing tour, event, contact and multilingual enquiry forms now submit to the server-only POST /api/contact handler, which sends a plain-text email through Resend's HTTPS API. No extra package is required.

Keep the three values copied from the live Hostinger dashboard in the new project's private .env.local (never share these values):
BOOKING_EMAIL_FROM
BOOKING_EMAIL_TO
RESEND_API_KEY

Restart Next.js after changing environment variables. The updater does not read, create or modify .env.local, nor does it send a real email.

## Local test

1. Stop the previous server, install the updater, and run `npm run dev`.
2. Open a tour or /contact. Submit one message clearly labelled TEST using your own email address. Choose a cycling style. The success message means Resend accepted the message for sending, not that final inbox delivery is guaranteed.
3. Check your company inbox, spam folder, and Resend's Emails dashboard. Reply should address the email entered in the enquiry. If no email arrives, do not go live until resolved. Do not post private keys or provider response details in chat.
4. On Hostinger keep all three variables in the new deployment's Environment variables. The sender must be verified in Resend, and the API key must have the required sending permissions. Test again after deploying.

The handler uses server-side validation, bounded JSON bodies, same-site browser checks, idempotency and best-effort per-process request limits. Distributed limits/bot protection at the hosting layer are recommended before public launch; process limits reset on restart and do not coordinate across instances.

`node scripts/test-booking-api.mjs` runs isolated mocked tests, never sending real email. The frontend retains the form and email/WhatsApp alternatives if the provider fails.
