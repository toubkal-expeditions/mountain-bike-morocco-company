# Mountain Bike Morocco Company

**Version 7 — Next.js App Router, React and TypeScript**

Premium travel website for Mountain Bike Morocco, using the company's own photography and content. This is a genuine Next.js project, not a standalone HTML file or a vanilla JavaScript website.

## Start in VS Code

1. Extract the ZIP archive and open the `mountain-bike-morocco-company` folder in VS Code.
2. Install Node.js 20.9 or newer (Node.js 22 LTS recommended). Check with `node -v`.
3. Open **Terminal → New Terminal**.
4. Install the pinned project dependencies and run the dev server:

   ```bash
   npm install
   npm run dev
   ```

5. Open **http://localhost:3000**. Saving a file refreshes the development preview.

Production build:

```bash
npm run build
npm start
```

Check TypeScript and content integrity:

```bash
npm test
```

## Project organisation

```
mountain-bike-morocco-company/
├── app/
│   ├── layout.tsx                   # Shared navigation, footer, metadata
│   ├── page.tsx                     # Homepage
│   ├── home.css                     # Responsive editorial homepage design
│   ├── premium-tours.css            # Shared cards, tour layout and route visualisations
│   ├── expedition.css               # V7 single-image expedition tour template
│   ├── refinement.css               # V5 compact spacing, itinerary, sticky booking and maps
│   ├── globals.css                  # Premium visual identity and responsive styles
│   ├── cycling-trips/
│   │   ├── page.tsx                 # All cycling trips
│   │   ├── [category]/page.tsx      # Category pages
│   │   └── trip/[slug]/page.tsx     # Reusable detailed tour page
│   ├── destinations/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── about/, contact/, journal/, events/, saved/
│   ├── sitemap.ts
│   └── robots.ts
├── components/                      # Reusable React/TypeScript components
│   ├── home-hero.tsx               # Six-image interactive homepage banner
│   ├── home-tours.tsx              # Homepage cards, filters and tour collections
│   ├── home-gallery.tsx            # Homepage photo mosaic and lightbox
│   ├── itinerary.tsx               # Numbered, always-visible daily stage cards
│   ├── tour-gallery.tsx            # Accessible photo gallery/lightbox
│   ├── tour-section-nav.tsx        # Sticky tour navigation
│   ├── premium-tour-card.tsx       # Shared tour card with metrics and two actions
│   ├── inclusion-tabs.tsx          # Side-by-side included / not included services
│   ├── stage-map-link.tsx          # Jump from an itinerary stage to its map
│   ├── route-overview.tsx          # Map and daily climbing tabs
│   ├── osm-route-map.tsx            # Live OpenStreetMap tiles and itinerary stops
│   ├── enquiry-form.tsx            # Email and WhatsApp preparation
│   └── ...
├── data/
│   ├── types.ts                     # Typed content models
│   ├── home.ts                      # Homepage slides, collection IDs, reviews and FAQs
│   ├── site.ts                      # Contact information, branding, categories
│   ├── catalog.ts                   # Server-side catalogue functions
│   ├── tour-photos.ts               # Three-photo gallery selection with source context
│   ├── tour-metrics.ts              # Metric extraction from daily itinerary text
│   ├── route-geography.json         # Identifiable itinerary locations and coastline
│   ├── tours.json                   # 132 unique tour records
│   ├── destinations.json
│   ├── journal.json
│   ├── events.json
│   ├── aliases.json                 # Legacy tour URL aliases
│   └── image-sizes.json
├── lib/seo.ts
├── public/assets/                   # Original company WebP photos and fonts
├── next.config.ts
├── tsconfig.json
├── package.json
└── package-lock.json
```

## Example pages

- `/cycling-trips/mtb`
- `/cycling-trips/e-mtb`
- `/cycling-trips/road`
- `/cycling-trips/gravel`
- `/cycling-trips/trip/anti-atlas-mountain-bike-tour-8-day`
- `/destinations/atlas-mountains`

## Homepage design (version 5)

The homepage keeps the company's photography, cycling styles, destinations, featured tours, local expertise, FAQ, trip-planning guides and rider review summaries. It now displays six catalogue tours in each of seven categories (MTB, E-MTB, gravel, road, luxury, private groups and family), in three-column desktop grids and swipeable mobile rails. The standalone “Morocco on two wheels” gallery section has been removed. Global page spacing has been tightened. Review summaries come from the original company site, not independently verified ratings. Update the homepage in app/page.tsx, app/home.css, app/refinement.css and data/home.ts.

## Tour page design

The version 7 tour template uses one large tour-specific hero photograph, an editorial title and description, cycling style, destination, booking and contact actions, and a six-fact trip summary directly beneath the photograph. The hero displays just one image; its View photos button opens a three-photo lightbox, with any supplemental collection imagery labelled. The sticky section navigation, ride highlights, overview and permanently visible numbered daily itinerary remain. Each mapped itinerary stage links to its corresponding day on the OpenStreetMap view. The route section keeps separate Maps and Elevation Gain tabs. The Included and Not included services are now always visible side by side on desktop and stacked on small screens. Missing inclusion or exclusion data is explicitly marked for confirmation. The enquiry panel follows the visitor on desktop, while phones retain the fixed Booking action. Published tour records, category cards and the homepage are unchanged. All tour lengths and riding figures are indicative; unknown figures are marked rather than invented.

### Incremental updates

To update the existing VS Code project, stop the running dev server, then run the version-specific updater from the project root. For example: `node ~/Downloads/mountain-bike-morocco-update-v7.cjs`. The updater checks the original file fingerprints, backs up affected files to `.mbm-updates/`, and refuses to overwrite locally modified files. Restart with `npm run dev`. There is no need to download the full ZIP again.

### Editing tours

All tour pages use `app/cycling-trips/trip/[slug]/page.tsx`; editing that template updates all tours. Tour-specific text and photographs are in `data/tours.json`. Each record has its own stable URL ID, style, trip facts, days, gallery and original source. Use `data/types.ts` to see supported fields.

Use the optional `routeMap` property to add an accurate route map image supplied by the company (place it in `public/assets/images`). The Maps tab uses live OpenStreetMap raster tiles and known itinerary stops (GeoNames CC BY 4.0), with zoom, pan, reset, and stop selection. Missing stop data uses an explicitly labelled destination-region view. Dashed connectors indicate itinerary sequence, not GPS tracks or navigable cycling routes. Natural Earth coastlines are an offline fallback if live tiles are unavailable. Maps load only upon viewing; the browser's HTTP cache and referrer are retained. Attribution links remain visible. For high-traffic production deployments, configure a suitable licensed OSM-derived tile service via NEXT_PUBLIC_OSM_TILE_URL; follow https://operations.osmfoundation.org/policies/tiles/ if using the public OSM server. The Elevation Gain tab displays the daily climbing estimates instead of inventing an altitude trace. GPX files are needed for exact cycling routes and profiles. A few original daily photo URLs were unavailable, so those stages use the published text without a substitute photo.

### Updating visual identity

The existing premium forest green, cream and gold palette is in the custom CSS variables in `app/globals.css`. This version uses custom CSS to preserve the established design (not Tailwind). All page and component code is TSX/TypeScript. Fonts are locally hosted with their original licence files. Edit company settings in `data/site.ts`.

### Before production launch

- Confirm all tour plans, accommodation, distances, prices, bike specifications and dates.
- The enquiry form prepares WhatsApp or email messages for the visitor to review and send. It doesn't submit or store reservations, confirm availability or take payment. A database and booking backend can be connected later.
- The English tour pages and destinations are rebuilt. Full journal posts, event details, legacy guide pages and translations still live on the previous website; migrate those pages or establish redirects before switching the live domain.
- The sitemap and canonical URLs default to the existing company domain. Change `NEXT_PUBLIC_SITE_URL` in a local environment file (see `.env.example`) if the final hostname differs.
- The old live website has not been changed or published over.

The ZIP excludes `node_modules` and the build output. Install dependencies once with `npm install`.
