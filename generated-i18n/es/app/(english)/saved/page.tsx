import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/es/translation";
import type { Metadata } from "next";
import { TourCatalogue } from "@/generated-i18n/es/components/tour-catalogue";
import { CollectionHero } from "@/generated-i18n/es/components/collection-hero";
import { CtaBand } from "@/generated-i18n/es/components/ui";
import { tourSummaries } from "@/data/catalog";
import { pic } from "@/data/site";
export const metadata: Metadata = { title: "Saved Cycling Tours", robots: { index: false, follow: true } };
export default function Saved() { return <><CollectionHero image={pic("atlas-to-desert-biking-tour")} title={MBMT("Your saved journeys.")} description="Keep your favourite Morocco journeys in one place. Compare riding routes, explore the daily itineraries and enquire when you are ready to travel." eyebrow="Your collection" crumbs={[{ label: "Saved tours" }]} facts={[{ label: "Your shortlist", value: "Saved on this device" }, { label: "What to compare", value: "Duration, terrain & riding level" }, { label: "Next step", value: "Discuss your preferred dates" }]} action={{ href: "#results", label: "View saved tours" }} secondary={{ href: "/cycling-trips", label: "Browse all cycling tours" }}/><TourCatalogue tours={tourSummaries} onlySaved/><CtaBand /></>; }
