# Language editions — batch 1

This release keeps the existing 243 English URLs and introduces 14 native localized pages: the homepage and contact/booking information page in French, Spanish, Italian, German, Dutch, Norwegian Bokmål and Danish. The native editorial homepage is a shorter introduction rather than a translation of every block on the English homepage. The remaining tours, cycling collections, destinations, guides, journal and events remain English until their translations are completed. English-only links are marked EN in localized navigation. The selector goes to the corresponding localized page when available, and to the localized homepage otherwise.

## Install

Stop the development server (Ctrl+C). Run the downloaded updater from your existing project root, then restart Next.js. The updater is for V7/V8 with the previous about/booking/SEO update installed. It does not change package versions, dependencies, the API route, environment files, or images. A backup is saved in .mbm-updates.

English page source files now live under app/(english)/; their public URLs are unchanged. Localized page wrappers are under app/(international)/. The route groups allow each edition to render the correct html lang attribute in static HTML. Do not rerun older updaters after this migration: they target the former source paths. The existing app/api/contact/route.ts stays where it was.

## Next translation batches

- Translator-reviewed text lives in data/localized-content.json and is typed in data/locale-copy.ts.
- data/locales.ts contains the localized paths that are actually complete. Expand this manifest and the localized renderers as pages are translated.
- Every published localized page must have a self-canonical URL, localized title/description, the correct HTML lang, and reciprocal hreflang links only to available translations. The default English URL remains unprefixed; Norwegian uses /no with HTML language nb.
- Update app/sitemap.ts and scripts/check-site-seo.mjs as each new batch is released. Do not index English duplicates under other language prefixes.
- Keep the API field names and stored cycling-type values stable. Enquiry form copy is localized, but its payload and endpoint are unchanged.

## Verify

Run npm test and npm run build. While the local server is running, run node scripts/check-site-seo.mjs to audit the sitemap, metadata, internal links, redirects and enquiry forms. Before going live, verify an actual inbox delivery using your restored original contact API and environment configuration; see BOOKING-EMAIL-SETUP.md.
