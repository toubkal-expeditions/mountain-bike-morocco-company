import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/de/translation";
import { TourCatalogue } from "@/generated-i18n/de/components/tour-catalogue";
import { CollectionHero } from "@/generated-i18n/de/components/collection-hero";
import { CollectionIntroduction } from "@/generated-i18n/de/components/collection-introduction";
import { CtaBand } from "@/generated-i18n/de/components/ui";
import { tourSummaries } from "@/data/catalog";
import { pic, cyclingStyles, categoryUrl } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Cycling Tours in Morocco", "Find a private mountain bike, E-MTB, gravel, road or tailor-made cycling holiday in Morocco.", "/cycling-trips", pic("mountain-bike-morocco-hero"));
export default function CyclingTrips() {
    return <><CollectionHero image={pic("mountain-bike-morocco-hero")} title={MBMT("Cycling tours in Morocco.")} description="Discover Morocco on a private guided cycling holiday, from High Atlas singletrack and mountain passes to desert pistes, remote villages and Atlantic coastal roads." eyebrow="Private cycling holidays" crumbs={[{ label: "Cycling trips" }]} facts={[{ label: "Tour collection", value: tourSummaries.length + " cycling journeys" }, { label: "Ride styles", value: "MTB, E-MTB, road & gravel" }, { label: "Trip formats", value: "Day rides, multi-day & bespoke" }]} action={{ href: "#results", label: "Explore the tours" }} secondary={{ href: "/contact", label: "Plan a private trip" }}/><CollectionIntroduction id="cycling-in-morocco" heading="A country made for cycling." lead="Few journeys bring together such different landscapes: high mountain trails, terraced valleys, rocky desert tracks and quiet roads reaching the Atlantic." paragraphs={[
            "Mountain bike riders can explore natural singletrack and ancient village trails. E-MTB journeys combine the pleasure of mountain riding with electric assistance, while gravel tours connect remote tracks and quieter paved roads. Road cyclists can discover dramatic mountain passes and open countryside.",
            "Choose a day ride from Marrakech, a short mountain escape or a longer expedition. Our local team discusses your fitness, technical experience, dates and preferred terrain to help plan the right trip, with guiding, accommodation and support arrangements confirmed for the itinerary you choose."
        ]} image={pic("atlas-valley-cycling-morocco")} imageAlt="Cyclists riding a trail through the Moroccan Atlas foothills" imageCaption="Village trails and changing landscapes in the Atlas" links={cyclingStyles.slice(0, 4).map(s => ({ label: s.name, href: categoryUrl(s.id) }))}/><TourCatalogue tours={tourSummaries}/><CtaBand /></>;
}
