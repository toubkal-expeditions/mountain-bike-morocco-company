# Multilingual edition — batch 5: Imlil Valley guide

Install after MULTILINGUAL-BATCH-4.md:

```sh
node ~/Downloads/mountain-bike-morocco-imlil-guide-languages-update.cjs
npm run dev
```

The English guide at /destinations/imlil retains its existing route and page. All seven language variants now have independently translated content, the original eight sections, nine detailed ride concepts, six FAQs, image descriptions and localized guide controls. Visit /fr/destinations/imlil, /es/destinations/imlil, /it/destinations/imlil, /de/destinations/imlil, /nl/destinations/imlil, /no/destinations/imlil or /da/destinations/imlil.

The localized destination directory, Imlil & Toubkal regional page and footer link to the guide. The language selector stays on the same guide. The sitemap and canonical/hreflang signals cover all eight versions. Norwegian uses Bokmål (nb) for HTML and SEO language tags.

The guide preserves original route and tour references. Two embedded tour cards still point to English detail pages and are explicitly marked EN; related guide previews are translated, but their links remain marked EN until those pages receive their own translations. Contact links keep their original identifying query data.

This release contains seven new native pages: 243 English + 182 localized = 425 canonical URLs. The rest of the site is still being translated. No booking email credentials, API code, package dependencies, original English content, photos or routes are overwritten. Automatic backups are in .mbm-updates/.
