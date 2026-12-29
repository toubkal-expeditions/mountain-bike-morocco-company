# Language editions — tour batch 1 and desktop navigation

This update requires language editions batch 2, and works with the current V7/V8 Next.js project. Run the standalone updater from the project root. It backs up modified files under .mbm-updates before applying changes and stops if conflicting local source edits are detected. It is safe to run again.

## Navigation
Full horizontal navigation restored at browser widths of 900 CSS pixels and above. Medium-width laptops use a centered second row so there is room for all labels and the language selector. Mobile retains the compact menu.

## Content
Four individual trips now have native pages in French, Spanish, Italian, German, Dutch, Norwegian Bokmål and Danish:
- atlas-singletrack-mountain-bike-tour-6-day
- atlas-mountains-e-bike-tour-4-day
- atlas-mountains-gravel-ride-4-day
- atlas-mountains-road-cycling-tour-4-day

The pages include translated editorial summaries, stages, hero, key statistics, booking labels, inclusions/exclusions, riding level, FAQs and gallery interface. Tour metrics, imagery, route waypoint data and the booking API remain from the original English source. Confirm actual arrangements from the original booking proposal. The map/chart controls remain in English and are clearly disclosed; mapped place names remain geographic source names. English originals retain their complete copy.

Cards for these four tours are translated and link to the corresponding local-language itinerary and booking section. All other tour cards still carry an EN label. Other untranslated pages remain English and are not incorrectly advertised in hreflang.

28 new native page routes, self-canonical metadata, language alternates and sitemap entries. 112 localized canonical pages total, plus 243 English pages. This is not a complete website translation; remaining tours, destinations, journal, guides, events and other pages require additional translated content.

## Verify
Restart the development server, visit a translated itinerary and select a different language. It will open the same trip in the chosen language. Run npm test, npm run build, and optionally node scripts/check-site-seo.mjs http://localhost:3000 while the site is running.

No translation API key or package is required. Existing Resend settings and Hostinger environment configuration are untouched. Test email delivery after deployment using the existing server-side variables.
