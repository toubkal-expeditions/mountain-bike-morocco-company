# Restore the original booking email delivery

The website now posts a genuine JSON enquiry to the same endpoint as the previous Mountain Bike Morocco production website: `POST /api/contact`.

## 1. Keep the working email backend

In your **old working project**, locate `app/api/contact/route.ts` (or `src/app/api/contact/route.ts`, depending on its layout). Copy the original server route into the new project's `app/api/contact/route.ts`. The incremental update does not overwrite an existing API route.

If the old route imports a local mail helper, templates or validation, copy those specific supporting files into their corresponding paths as well. Check the old project's package.json and install only the mail/validation packages actually imported by that route, using the existing compatible versions.

If the new project has no route yet, the installer adds a temporary route that responds with HTTP 503. It does **not** send email. Replace that temporary file with your original working route. Do not leave the placeholder in production.

## 2. Migrate your existing server-side configuration

In the old project, inspect the names (not publicly shared values) of the email-related environment variables used in the route and helpers. Transfer the necessary values into the new project's private `.env.local`. Merge them with the new project's existing configuration rather than overwriting unrelated settings. Keep secrets out of Git, client code and screenshots. Do not prefix your private mail API keys or SMTP passwords with NEXT_PUBLIC_.

Configure the same server-only values in your production hosting dashboard before deploying the new project. Keep the existing sender and recipient configuration, including your company email address, verified sending domain or SMTP account.

The new frontend sends the same fields as the old public booking form:

- name
- email
- departureDate
- cyclingType: Mountain Bike, E-MTB Tour, Gravel Cycling, Road Cycling, Mixed Cycling Tour or Not sure yet
- groupSize
- destination
- tour
- message

The API must return a successful HTTP status and JSON `{"success":true}` only after your mail service accepts the message. On failure, return an appropriate non-success response. Ensure your original backend validates all fields, limits requests and prevents abuse; browser validation alone is not sufficient.

## 3. Test safely before launch

Start your local site using `npm run dev`. Open a tour page, enter your own name/email and a message clearly marked TEST, then submit the enquiry. Check that the intended company inbox receives the email with all fields and that Reply reaches the sender. Confirm failure handling on a test environment. Do not launch until the real email arrives. The frontend preserves the form on error and offers email/WhatsApp alternatives.

This updater does not obtain or alter private mail credentials and does not send real emails during automated testing.

## SEO and sitemap checks

Run `npm run build` and `npm run start`, then in another terminal:
```sh
node scripts/check-site-seo.mjs http://localhost:3000
```

This reads every canonical English route, tests original sitemap URL coverage and permanent redirects, checks page titles, meta descriptions, canonical URLs, social metadata, tour form fields and internal links. It does not submit any customer enquiries. The personal saved-tour page remains usable but intentionally is not indexed.

Set NEXT_PUBLIC_SITE_URL to the final domain when deploying. Submit the new /sitemap.xml in your Google Search Console after the new site goes live.
