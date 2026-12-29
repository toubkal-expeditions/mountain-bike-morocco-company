# Language editions batch 4 — destinations

This incremental update adds the main Destinations directory and eight regional destinations in French, Spanish, Italian, German, Dutch, Norwegian Bokmål and Danish (63 new native routes). It also includes dedicated translated metadata and same-page language switching. It preserves the original English content, images and regional tour selection.

Run the supplied updater from the root of an existing Mountain Bike Morocco V7/V8 project with language edition batch 2 or batch 3 installed. If batch 3 is missing, this updater installs it as part of the same atomic change. Existing unrelated edits are preserved; conflicting edited source files stop the update safely. Modified files are backed up in .mbm-updates.

This is a **partial language release**, not complete translation of all 243 English routes. The Imlil detailed guide, remaining tour pages, journal, guides, events, other pages and some interactive interface strings remain to be translated. Tour cards without translated detail pages are marked EN.

Expected canonical sitemap after installation: 418 URLs (243 English + 175 localized). Original booking API, environment variables, Hostinger configuration and dependencies are not touched.

Restart the development server and open /fr/destinations or /de/destinations/atlas-mountains. Use the language selector to switch to another native destination version. You can also run npm run build and the included scripts/check-site-seo.mjs while the site is running.
