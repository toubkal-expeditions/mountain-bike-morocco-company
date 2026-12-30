import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/es/translation";
import Link from "@/components/no-prefetch-link";
import { Photo, Arrow } from "@/generated-i18n/es/components/ui";
import { CollectionHero } from "@/generated-i18n/es/components/collection-hero";
import { CollectionIntroduction } from "@/generated-i18n/es/components/collection-introduction";
import { TourCard } from "@/generated-i18n/es/components/cards";
import { cyclingStyles, contactUrl, destinationUrl, categoryUrl, pic, whatsapp } from "@/data/site";
import { destinationEditorial, destinationHero, destinationTours } from "@/data/destination-editorial";
import type { Destination, TourSummary } from "@/data/types";
function DestinationTile({ d }: {
    d: Destination;
}) {
    const e = destinationEditorial(d);
    return <Link href={MBMH(destinationUrl(d.id))} className="destination-tile">
   <div className="destination-tile-photo"><Photo src={destinationHero(d)} alt={MBMT("")} sizes="(max-width:600px) 92vw, (max-width:1000px) 45vw, 32vw"/></div>
   <div className="destination-tile-copy"><span className="destination-kicker">{MBMT(d.tag)}</span><h3>{MBMT(d.name)}</h3><p>{MBMT(e.short)}</p><span className="destination-text-link">{MBMT("Explore destination ")}<Arrow /></span></div>
 </Link>;
}
function DestinationHeading({ kicker, title, description }: {
    kicker: string;
    title: string;
    description?: string;
}) {
    return <div className="destination-heading"><span className="destination-kicker">{MBMT(kicker)}</span><h2>{MBMT(title)}</h2>{MBMT(description && <p>{MBMT(description)}</p>)}</div>;
}
function DestinationEnd({ destination }: {
    destination?: Destination;
}) {
    const enquiry = contactUrl(destination ? { destination: destination.name } : undefined);
    return <section className="destination-section destination-end"><div className="wrap destination-end-grid">
   <div><span className="destination-kicker">{MBMT("Designed for your group")}</span><h2>{MBMT("Morocco, ")}<em>{MBMT("your way.")}</em></h2><p>{MBMT("Share your dates, riding style and the landscapes you dream of exploring. Our local team will help you plan a private cycling holiday ")}{destination ? MBMT("in " + destination.name) : MBMT("in Morocco")}.</p></div>
   <div className="destination-end-actions"><Link href={MBMH(enquiry)} className="destination-button gold">{MBMT("Plan a private journey ")}<Arrow /></Link><a className="destination-light-link" href={MBMH(whatsapp("Hello Mountain Bike Morocco, I would like to discuss a cycling trip " + (destination ? "in " + destination.name : "in Morocco") + "."))} target="_blank" rel="noopener noreferrer">{MBMT("Ask us on WhatsApp ")}<Arrow /></a></div>
 </div></section>;
}
export function DestinationIndex({ destinations }: {
    destinations: Destination[];
}) {
    return <div className="destination-editorial">
  <CollectionHero image={pic("desert-agafay-morocco")} title={MBMT("Cycling destinations in Morocco.")} description="Explore the mountain valleys of the High Atlas, the rugged Anti-Atlas, the desert landscapes of the south and the quiet roads of Morocco’s Atlantic coast." facts={[{ label: "Regions", value: destinations.length + " distinct destinations" }, { label: "Landscapes", value: "Atlas mountains, desert & coast" }, { label: "Ride options", value: "MTB, E-MTB, gravel & road" }]} eyebrow="Private cycling adventures" crumbs={[{ label: "Destinations" }]} action={{ href: "#regions", label: "Explore destinations" }} secondary={{ href: "/contact", label: "Plan your journey" }}/>
  <CollectionIntroduction id="where-to-cycle-in-morocco" heading="One country. Many ways to explore." lead="The landscapes change dramatically as you travel from the High Atlas to southern Morocco and the Atlantic. Each region offers a different character, terrain and rhythm of riding." paragraphs={[
            "Around Marrakech, the foothills and Agafay offer accessible starting points for shorter cycling journeys. Imlil and the Toubkal region reveal high mountain valleys, traditional Amazigh villages and more demanding trail options. Farther south, the Anti-Atlas and Sahara region offer remote tracks, dry valleys and striking rocky landscapes.",
            "For a different perspective, the Atlantic coast links coastal communities and rural roads. Choose your destination according to the kind of cycling you enjoy, the distances you want to ride and the time you have available. Our local team can help combine regions into a private itinerary."
        ]} image={pic("toubkal-imlil-enduro-mtb-expedition")} imageAlt="Cyclists travelling through a rugged High Atlas valley" imageCaption="The mountains and valleys around Imlil and Toubkal" links={[{ href: "/cycling-trips/from-marrakech", label: "Rides from Marrakech" }, { href: "/cycling-trips/high-atlas", label: "High Atlas tours" }, { href: "/guides", label: "Cycling guides" }]}/>
  <section className="destination-section destination-regions" id="regions"><div className="wrap"><DestinationHeading kicker="A country of contrasts" title={MBMT("Eight extraordinary places to ride.")} description="Choose a landscape, then discover the cycling journeys and local experiences that make it special."/><div className="destination-grid">{MBMT(destinations.map(d => <DestinationTile key={d.id} d={d}/>))}</div></div></section>
  <section className="destination-section destination-approach"><div className="wrap destination-split"><div><span className="destination-kicker">{MBMT("Explore with local knowledge")}</span><h2>{MBMT("Choose the right region ")}<em>{MBMT("for your ride.")}</em></h2><p>{MBMT("Season, altitude, surface and transfer times all shape a cycling trip. Discuss your dates, preferred daily distances and technical confidence with our team before choosing a route. We can help compare destinations, plan realistic riding stages and decide which accommodation and support arrangements work for your group.")}</p><Link className="destination-text-link" href={MBMH("/cycling-trips")}>{MBMT("Discover all our cycling tours ")}<Arrow /></Link></div><div className="destination-split-photo"><Photo src={pic("8-day-morocco-cycling-tour-atlas-mountains")} alt={MBMT("Cyclists overlooking the Atlas Mountains")} sizes="(max-width:760px) 92vw, 45vw"/></div></div></section>
  <DestinationEnd />
 </div>;
}
export function DestinationDetail({ destination: d, destinations, tours }: {
    destination: Destination;
    destinations: Destination[];
    tours: TourSummary[];
}) {
    const e = destinationEditorial(d), overview = (d.overview || []).filter(p => p !== p.toUpperCase() || p.length > 100), related = destinationTours(d, tours).slice(0, 6), other = destinations.filter(x => x.id !== d.id);
    const enquiry = contactUrl({ destination: d.name });
    return <div className="destination-editorial">
  <CollectionHero image={destinationHero(d)} title={MBMT(d.name)} description={e.short} facts={e.features.map((value, i) => ({ label: ["Landscape", "Riding experience", "Regional focus"][i], value }))} eyebrow={"Cycling in Morocco · " + d.tag.toLowerCase()} crumbs={[{ label: "Destinations", href: "/destinations" }, { label: d.name }]} action={{ href: related.length ? "#regional-tours" : "#riding-styles", label: related.length ? "Explore the journeys" : "Choose your ride" }} secondary={{ href: enquiry, label: "Plan a private trip" }}/>
  <section className="destination-section destination-introduction"><div className="wrap">
   <div className="destination-split"><div className="destination-split-photo"><Photo src={d.image === destinationHero(d) ? pic(e.photo) : d.image} alt={MBMF("Cycling landscapes in [[V0]]", [d.name])} sizes="(max-width:760px) 92vw, 45vw"/></div><div><span className="destination-kicker">{MBMT(d.tag)}</span><h2>{MBMT(e.headline)}</h2><p>{MBMT(d.description)}</p>{MBMT(overview[0] && <p>{MBMT(overview[0])}</p>)}<Link className="destination-text-link" href={MBMH(enquiry)}>{MBMT("Plan a ride in this region ")}<Arrow /></Link></div></div>
   <ul className="destination-features">{MBMT(e.features.map(f => <li key={f}><span aria-hidden="true">✓</span>{MBMT(f)}</li>))}</ul>
  </div></section>
  {MBMT(!!related.length && <section className="destination-section destination-journeys" id="regional-tours"><div className="wrap"><DestinationHeading kicker="Your next adventure" title={MBMF("Journeys in [[V0]]", [d.name])} description="A selection of existing tours that start in or include this region. The exact route and arrangements are confirmed with your guide."/><div className="tour-grid">{MBMT(related.map(t => <TourCard key={t.id} tour={t}/>))}</div><div className="destination-center"><Link href={MBMH(enquiry)} className="destination-button">{MBMT("Create a custom itinerary ")}<Arrow /></Link></div></div></section>)}
  <section className="destination-section destination-rides" id="riding-styles"><div className="wrap"><DestinationHeading kicker="Choose your riding style" title={MBMT("Find a ride that suits you.")} description="Explore our cycling disciplines, or enquire about a ride tailored to this destination."/><div className="destination-style-grid">{MBMT(cyclingStyles.slice(0, 4).map(s => <article key={s.id} className="destination-style"><Link href={MBMH(categoryUrl(s.id))} className="destination-style-image"><Photo src={s.image} alt={MBMT("")} sizes="(max-width:600px) 45vw, 24vw"/><h3>{MBMT(s.name)}</h3></Link><div><p>{MBMT(s.desc)}</p><Link className="destination-text-link" href={MBMH(contactUrl({ type: s.id, destination: d.name }))}>{MBMT("Enquire about ")}{MBMT(s.name)} <Arrow /></Link></div></article>))}</div></div></section>
  <section className="destination-section destination-planning"><div className="wrap destination-split"><div><span className="destination-kicker">{MBMT("Good to know")}</span><h2>{MBMT("Thoughtful planning. ")}<em>{MBMT("A better ride.")}</em></h2>{MBMT(overview.slice(1).map((p, i) => <p key={i}>{MBMT(p)}</p>))}<Link href={MBMH(enquiry)} className="destination-button">{MBMT("Discuss your route ")}<Arrow /></Link></div><div className="destination-split-photo"><Photo src={d.id === "imlil-toubkal" ? pic("toubkal-adventure-cycling") : d.id === "sahara-desert" ? pic("desert-cycling-expeditions") : pic(e.photo)} alt={MBMF("Scenes from cycling journeys around [[V0]]", [d.name])} sizes="(max-width:760px) 92vw, 45vw"/></div></div></section>
  <section className="destination-section destination-more"><div className="wrap"><div className="destination-more-heading"><DestinationHeading kicker="See more of Morocco" title={MBMT("Explore other destinations.")}/><Link href={MBMH("/destinations")} className="destination-text-link">{MBMT("All destinations ")}<Arrow /></Link></div><div className="destination-mini-grid">{MBMT(other.map(x => <Link href={MBMH(destinationUrl(x.id))} key={x.id} className="destination-mini"><Photo src={x.image} alt={MBMT("")} sizes="(max-width:600px) 22vw, 12vw"/><h3>{MBMT(x.name)}</h3></Link>))}</div></div></section>
  <DestinationEnd destination={d}/>
 </div>;
}
