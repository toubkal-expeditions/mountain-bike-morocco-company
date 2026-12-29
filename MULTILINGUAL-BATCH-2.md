# Language editions — batch 2 (cycling collections and flags)

This update adds 70 localized URLs: the Cycling Trips overview and all nine cycling collections in French, Spanish, Italian, German, Dutch, Norwegian Bokmål, and Danish.

The existing 14 localized home/contact URLs remain, for 84 localized and 243 English canonical URLs (327 total). The language selector keeps users on the corresponding page whenever a translation exists and displays eight national flags. All existing public English URLs, tours, photographs, route data, email API and environment variables are preserved.

## Current coverage

- Localized editorial home and contact pages, navigation, enquiry labels.
- Localized Cycling Trips directory and nine category editorials, with real catalogue filters, card controls, and translated review summaries.
- Individual tour titles, short descriptions, itinerary pages and saved-tour page remain English until their translation batch. They retain an explicit EN badge or language notice. Other untranslated sections (destinations, about, guides, events and journal) remain linked to their original English URLs.
- Each completed URL renders native HTML, has its own title and meta description, self-canonical URL, HTML language, reciprocal hreflang and sitemap entry.
- No external translation API is required.

## Install and verify

Stop the dev server, install the downloaded updater from the project root, restart Next.js. The updater requires the first language editions update, creates a backup and will not overwrite conflicting custom edits. It does not alter your contact API or .env.local. When deploying to Hostinger, retain the existing environment variables and verify a real booking enquiry from the deployed app before switching your live site.

Run `npm test` and `npm run build`. With the site running, use `node scripts/check-site-seo.mjs` to check all canonical pages and existing redirects.

## Next batches

Translate the individual tours and their card content, then the remaining destination, guide, event, journal and company pages. Add hreflang and sitemap URLs only once a real localized page is ready.
