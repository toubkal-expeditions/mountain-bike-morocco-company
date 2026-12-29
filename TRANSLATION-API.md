# Automatic multilingual website generation

This update installs a local translation generator for the existing Next.js / TypeScript project. It uses OpenAI's GPT-6 Luna API and the OPENAI_API_KEY you already configured in .env.local. It does not call the API merely by installing, building, or visiting the published website.

## Start

Stop Next dev (Ctrl+C). In this project's terminal:

```sh
node scripts/translate-site.cjs --translate --budget=10
```

The budget is a conservative usage estimate in USD for this invocation, not a provider-enforced billing cap. Published rates may change, and failed network requests may incur usage. For a no-charge inventory and cost estimate before translating, instead run:

```sh
node scripts/translate-site.cjs --plan
```

Then run the translate command when ready. OpenAI API billing is separate from your ChatGPT plan. Model availability and usage limits depend on your API account. The generator checks billing/rate-limit responses and stops safely if needed.

## What it does

1. Builds the current English website to inventory rendered text, public tour data, itineraries, article content, and UI labels.
2. Translates unique strings into French, Spanish, Italian, German, Dutch, Norwegian Bokmål, and Danish. Protected tokens preserve published numeric facts, URL strings and the brand.
3. Saves each successful batch in .mbm-i18n-cache. The same command resumes from saved entries if interrupted; only uncached strings are sent. A complete run may take considerable time depending on account limits and processing speeds. If it encounters rate limits, retry later or use --parallel=2.
4. After every language has a full dictionary, generates localized copies of the English Next.js source modules under generated-i18n. Routes remain native pages, with the original designs, booking form fields, filters, maps, itinerary data and images.
5. Adds same-page language navigation and canonical/hreflang SEO for every canonically indexed English route. Saved journeys are also localized but remain noindex.
6. Runs TypeScript checks, the full production build, and a static sitemap/metadata audit. If activation fails, it restores the previous routes and code while preserving completed API translations.

Only the incoming customer-facing content strings and UI labels derived from public source files are sent to the translator. The API scripts do not read, send or change booking enquiries, Resend credentials, .env content other than retrieving the OpenAI key for authorization, original tour data, photos, or the booking endpoint.

## Preview and deploy

After successful generation:

```sh
npm run dev
```

Select FR/ES/IT/DE/NL/NO/DA on any tour or article. The original English edition remains unchanged. Before deployment, review native-language phrasing, especially travel safety, itinerary quantities, review quotations and commercial terms. API-generated editions may contain translation errors or awkward short fragments. Client-side dynamic labels and proper names may remain unchanged where the dictionary has no matching source string; the audit verifies routes and SEO rather than linguistic fluency. OpenStreetMap's own map labels are supplied by its tile provider.

Deploy the complete updated project including generated-i18n/, data/api-localized-paths.json and altered locale routes. You do not need the OpenAI API key on Hostinger for serving localized pages. Keep the Resend booking configuration unchanged on Hostinger. The private cache and backups do not need deployment.

When your English data or UI changes, rerun the same translation command; the source inventory is refreshed and old exact strings are reused. To recover an older version, the generator stores the prior route files in .mbm-updates/translation-api-.../originals.json and, on later runs, the previous generated directory. Ask for help rather than deleting your current project.
