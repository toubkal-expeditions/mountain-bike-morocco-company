import {TourBookingAside} from "@/components/tour-booking-aside";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/es/translation";
import Link from "@/components/no-prefetch-link";
import { notFound, permanentRedirect } from "next/navigation";
import { tours, aliases, tourById, summarize } from "@/data/catalog";
import { company, contactUrl, styleName, tourUrl, whatsapp, categoryUrl } from "@/data/site";
import { tourMetrics, stageMetrics, formatRange, formatNumber, difficultyLabel, terrainLabel } from "@/data/tour-metrics";
import { Photo, ButtonLink, TextLink, Arrow } from "@/generated-i18n/es/components/ui";
import { TourCard } from "@/generated-i18n/es/components/cards";
import { SaveButton } from "@/generated-i18n/es/components/saved-provider";
import { EnquiryForm } from "@/generated-i18n/es/components/enquiry-form";
import { Itinerary } from "@/generated-i18n/es/components/itinerary";
import { TourBikeIdentity, bikeKindForTour } from "@/generated-i18n/es/components/bike-pictogram";
import { tourIntro } from "@/data/tour-intros";
import { tourHeroTitle } from "@/data/tour-hero-title";
import { TourSectionNav, type TourSection } from "@/generated-i18n/es/components/tour-section-nav";
import { RouteOverview } from "@/generated-i18n/es/components/route-overview";
import { InclusionPanels } from "@/generated-i18n/es/components/inclusion-tabs";
import { pageMetadata } from "@/lib/seo";
import { ridePhotos } from "@/data/tour-photos";
import geography from "@/data/route-geography.json";
type Props = {
    params: Promise<{
        slug: string;
    }>;
};
export function generateStaticParams() { return [...tours.map(t => ({ slug: t.id })), ...Object.keys(aliases).map(slug => ({ slug }))]; }
export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const t = tourById(slug);
    if (!t)
        notFound();
    return pageMetadata(t.name, t.lead || t.description, tourUrl(t.id), t.hero || t.image);
}
const mappedRoutes: Record<string, {
    stage: number;
    ids: string[];
}[]> = geography.routes;
export default async function TourPage({ params }: Props) {
    const { slug } = await params;
    if (aliases[slug])
        permanentRedirect(tourUrl(aliases[slug]));
    const t = tourById(slug);
    if (!t)
        notFound();
    const photos = ridePhotos(t, tours), days = t.days || [];
    const type = styleName(t.categories[0]), wa = whatsapp("Hello Mountain Bike Morocco, I am interested in " + t.name + ". Could you share availability and trip details?");
    const metrics = tourMetrics(t), difficulty = difficultyLabel(t.difficulty);
    const dayRides=days.map(d=>{const r=stageMetrics(d).distance;return r?{min:r.min>0,max:r.max>0}:d.stats.includes("Planned cycling")?{min:true,max:true}:undefined});
 const knownDays=dayRides.length>0&&dayRides.every(Boolean);
 const rideMin=dayRides.filter(r=>r?.min).length,rideMax=dayRides.filter(r=>r?.max).length;
    const ridingDays = knownDays ? (rideMin === rideMax ? String(rideMin) : rideMin + "–" + rideMax) : "To confirm";
    const sections: TourSection[] = [{ id: "overview", name: "Overview" }, { id: "itinerary", name: "Itinerary" }, { id: "route", name: "Route & climbing" }, { id: "inclusions", name: "Included" }, { id: "good-to-know", name: "Riding level" }, ...(t.faq?.length ? [{ id: "faq", name: "FAQs" }] : []), { id: "book", name: "Booking" }];
    const related = tours.filter(x => x.id !== t.id && x.categories.includes(t.categories[0])).slice(0, 3);
    const facts = [
        { label: "Duration", value: t.duration, note: "Planned trip length" },
        { label: "Total distance", value: formatRange(metrics.distance, "km"), note: metrics.distance ? "Indicative cycling distance" : "To be confirmed" },
        { label: "Elevation gain", value: formatRange(metrics.ascent, "m", "+"), note: metrics.ascent ? "Indicative climbing total" : "To be confirmed" },
        { label: "Riding level", value: difficulty, note: "Adapted to the final route" },
        { label: "Highest listed point", value: metrics.highPoint !== undefined ? formatNumber(metrics.highPoint) + " m" : "—", note: metrics.highPoint !== undefined ? "From itinerary data" : "Not specified" },
        { label: "Cycling days", value: ridingDays, note: knownDays ? "Planned riding stages" : "Exact itinerary to confirm" }
    ];
    return <div className="tour-page tour-v4 tour-v5 tour-v6 tour-v7 tour-v8">
   <section className="expedition-hero">
     <div className="expedition-cover-art"><Photo src={photos[0]?.src || t.hero || t.image} alt={MBMT(t.name)} priority sizes="100vw"/></div>
     <div className="wrap expedition-hero-content">
      <div className="expedition-breadcrumb"><Link href={MBMH("/")}>{MBMT("Home")}</Link><span aria-hidden="true">/</span><Link href={MBMH("/cycling-trips")}>{MBMT("Cycling tours")}</Link><span aria-hidden="true">/</span><Link href={MBMH(categoryUrl(t.categories[0]))}>{MBMT(type)}</Link></div>
      <div className="expedition-cover">
       <div className="expedition-title-block">
        
        <h1 className="tour-hero-title">{MBMT(tourHeroTitle(t))}</h1>
        <p>{MBMT(tourIntro(t))}</p>
        <p className="expedition-ride-note">{MBMT(terrainLabel(bikeKindForTour(t) === "mixed" ? t.categories : [bikeKindForTour(t)]))} <span aria-hidden="true">·</span>{MBMT(" Private dates by enquiry")}</p>
        <div className="expedition-cover-actions"><Link href={MBMH("#book")} className="btn btn-gold">{MBMT("Booking enquiry ")}<Arrow /></Link><a href={MBMH(wa)} className="expedition-cover-contact" target="_blank" rel="noopener noreferrer">{MBMT("Ask our local team ")}<Arrow /></a></div>
       </div>
      </div>
      <div className="expedition-bike-position"><TourBikeIdentity tour={t} type={type}/></div>
      <dl className="expedition-facts" aria-label={MBMT("Tour statistics")}>{MBMT(facts.map(f => <div key={f.label}><dt>{MBMT(f.label)}</dt><dd>{MBMT(f.value)}<small>{MBMT(f.note)}</small></dd></div>))}</dl>
     </div>
   </section>
   <TourSectionNav sections={sections}/>
   <div className="wrap detail-layout tour-detail-layout ride-detail-layout">
     <div className="detail-content tour-main-column">
       <section id="overview" className="tour-section expedition-overview">
        <div className="ride-section-label"><span />{MBMT(" The experience")}</div><h2>{MBMT("Discover the journey")}</h2>
        {MBMT(!!t.highlights?.length && <div className="ride-highlight-list">{MBMT(t.highlights.map((h, i) => { const [title, ...rest] = h.split(" — "); return <div key={i} className="ride-highlight"><span aria-hidden="true" className="ride-highlight-mark">✓</span><div><strong>{MBMT(title)}</strong>{MBMT(rest.length > 0 && <p>{MBMT(rest.join(" — "))}</p>)}</div></div>; }))}</div>)}
        <div className="expedition-region"><span className="expedition-region-pin" aria-hidden="true">⌖</span><div><small>{MBMT("Explore Morocco")}</small><strong>{MBMT(t.destination)}</strong></div><a href={MBMH("#route")}>{MBMT("See the route ")}<Arrow /></a></div>
        <div className="expedition-story"><h3>{MBMT("About this tour")}</h3>{MBMT((t.overview?.length ? t.overview : [t.description]).map((p, i) => <p key={i}>{MBMT(p)}</p>))}</div>
       </section>
       <section id="itinerary" className="tour-section"><div className="ride-section-label"><span />{MBMT(" Your itinerary")}</div><h2>{MBMT("Day by day")}</h2>{days.length ? MBMT(<><p className="ride-muted">{MBMT("Explore every stage at your own pace. Distances, climbing and daily arrangements are indicative and confirmed with your guide.")}</p><Itinerary days={days} mappedStages={(mappedRoutes[t.id] || []).filter(s => s.ids.length).map(s => s.stage)}/></>) : MBMT(<><p>{MBMT("Tell us about your dates and preferred terrain. We\u2019ll prepare a daily itinerary that suits your group.")}</p><TextLink href={MBMH(contactUrl({ tour: t.name, type: t.categories[0], destination: t.destination }))}>{MBMT("Plan your itinerary")}</TextLink></>)}</section>
       <section id="route" className="tour-section"><RouteOverview tourId={t.id} name={t.name} destination={t.destination} days={days} metrics={metrics} routeMap={t.routeMap}/></section>
       
       <section id="inclusions" className="tour-section"><div className="ride-section-label"><span />{MBMT(" Your arrangements")}</div><h2>{MBMT("What\u2019s included")}</h2><InclusionPanels included={t.included} excluded={t.excluded}/><p className="ride-muted inclusion-confirmation">{MBMT("Final services and arrangements are confirmed in your personalised booking proposal.")}</p></section>
       <section className="tour-section" id="good-to-know"><div className="ride-section-label"><span />{MBMT(" Before you ride")}</div><h2>{MBMT("Is this the right ride for you?")}</h2><div className="expedition-difficulty"><div className="expedition-difficulty-level"><small>{MBMT("Riding level")}</small><strong>{MBMT(difficulty)}</strong><span>{MBMT(type)}</span></div><div><h3>{MBMT("Match the route to your riding experience")}</h3><p>{MBMT(t.difficulty || "We tailor the ride to your group’s experience.")}</p><p>{MBMT(terrainLabel(t.categories))}{MBMT(". The final surfaces and trail choices depend on your agreed itinerary.")}</p></div></div><div className="ride-know-grid"><div><h3>{MBMT("Dates & departure")}</h3><p>{MBMT("Choose your preferred dates, pace and group size. The team confirms availability and arrangements.")}</p></div><div><h3>{MBMT("Equipment & support")}</h3><p>{MBMT("Discuss bike hire, equipment, guiding and support requirements before your itinerary is confirmed.")}</p></div></div></section>
       <section className="tour-section expedition-booking-prompt"><div><h2>{MBMT("Choose your departure")}</h2><p>{MBMT("Tell us your preferred dates, number of riders and questions. We\u2019ll discuss availability and a personalised quote.")}</p></div><a className="btn btn-gold" href={MBMH("#book")}>{MBMT("Make an enquiry ")}<Arrow /></a></section>
       {MBMT(!!t.faq?.length && <section id="faq" className="tour-section"><div className="ride-section-label"><span />{MBMT(" Planning your trip")}</div><h2>{MBMT("Questions before you ride")}</h2><div className="faq ride-faq">{MBMT(t.faq.map((f, i) => <details key={i}><summary>{MBMT(f.question)}</summary><p>{MBMT(f.answer)}</p></details>))}</div></section>)}
       <section className="tour-section ride-guides"><h2>{MBMT("Read before you go")}</h2><div><Link href={MBMH("/destinations/atlas-mountains")}>{MBMT("Explore the Atlas Mountains ")}<Arrow /></Link><Link href={MBMH("/cycling-trips/from-marrakech")}>{MBMT("Cycling tours from Marrakech ")}<Arrow /></Link><Link href={MBMH("/journal")}>{MBMT("Travel guides & cycling inspiration ")}<Arrow /></Link></div></section>
     </div>
     <TourBookingAside>
      <div className="ride-booking-card"><div className="ride-booking-heading"><span className="ride-section-label"><span />{MBMT(" Your private departure")}</span><h2>{MBMT("Booking enquiry")}</h2><p>{MBMT("Tell us your dates and group size for a personalised quote.")}</p></div><div className="ride-booking-tour"><Photo src={t.image} alt={MBMT(t.name)}/><div><strong>{MBMT(t.name)}</strong><span>{MBMT(t.duration)} · {MBMT(type)}</span></div></div><EnquiryForm compact defaults={{ tour: t.name, style: bikeKindForTour(t), destination: t.destination }}/><div className="ride-booking-save"><SaveButton id={t.id} name={t.name} detail/></div></div>
      <div className="ride-booking-help"><div><strong>{MBMT("Speak with a local expert")}</strong><p>{MBMT("Questions about routes, bikes or travel plans?")}</p></div><a href={MBMH(wa)} target="_blank" rel="noopener noreferrer">{MBMT(company.phone)} <Arrow /></a></div>
     </TourBookingAside>
   </div>
   <section className="journeys ride-related section"><div className="wrap"><div className="section-head"><div><span className="eyebrow">{MBMT("Discover more")}</span><h2>{MBMT("Other cycling tours")}</h2></div><TextLink href={MBMH(categoryUrl(t.categories[0]))}>{MBMT("View all ")}{MBMT(type)}{MBMT(" tours")}</TextLink></div><div className="tour-grid">{MBMT(related.map(x => <TourCard key={x.id} tour={summarize(x)}/>))}</div></div></section>
   <section className="expedition-end"><div className="wrap"><div><span className="ride-section-label"><span />{MBMT(" Made for your group")}</span><h2>{MBMT("Morocco awaits.")}</h2><p>{MBMT("Book this tour or let us design a private cycling adventure around your riding ambitions.")}</p></div><div className="expedition-end-actions"><ButtonLink href={MBMH("#book")} variant="btn-gold">{MBMT("Book this tour")}</ButtonLink><ButtonLink href={MBMH(contactUrl({ type: t.categories[0], destination: t.destination }))} variant="btn-outline">{MBMT("Create a custom journey")}</ButtonLink></div></div></section>
   <div className="mobile-tour-bar"><div><small>{MBMT("Private cycling adventure")}</small><strong>{MBMT(t.duration)}</strong></div><a className="btn" href={MBMH("#book")}>{MBMT("Booking \u2197")}</a></div>
 </div>;
}
