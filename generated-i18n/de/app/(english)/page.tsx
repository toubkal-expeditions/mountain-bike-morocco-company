import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/de/translation";
import Link from "@/components/no-prefetch-link";
import type { ReactNode } from "react";
import { Photo, Arrow } from "@/generated-i18n/de/components/ui";
import { HomeHero } from "@/generated-i18n/de/components/home-hero";
import { HomeJourneyCard, HomePopular, HomeRail } from "@/generated-i18n/de/components/home-tours";
import { destinations, tourSummaries } from "@/data/catalog";
import { company, cyclingStyles, categoryUrl, destinationUrl, pic, whatsapp } from "@/data/site";
import { collections, homeFeatures, homeFaq, planningGuides, popularIds, riderReviews, tripadvisorUrl } from "@/data/home";
import { pageMetadata } from "@/lib/seo";
import "@/app/home.css";
export const metadata = pageMetadata("Private Cycling Adventures in Morocco", "Discover Morocco by mountain bike, E-MTB, gravel and road. Private guided cycling journeys through the High Atlas, desert and Atlantic coast with local experts.", "/", company.heroImage);
const pickTours = (ids: string[]) => ids.flatMap(id => { const tour = tourSummaries.find(t => t.id === id); return tour ? [tour] : []; });
const HomeAction = ({ href, children, variant = "dark" }: {
    href: string;
    children: ReactNode;
    variant?: string;
}) => <Link href={MBMH(href)} className={"home-action " + variant}>{MBMT(children)}<Arrow /></Link>;
const Head = ({ label, title, description, action }: {
    label: string;
    title: ReactNode;
    description?: string;
    action?: ReactNode;
}) => <div className="home-section-head"><div className="home-heading"><span className="home-kicker">{MBMT(label)}</span><h2>{MBMT(title)}</h2>{MBMT(description && <p>{MBMT(description)}</p>)}</div>{MBMT(action && <div className="home-head-action">{MBMT(action)}</div>)}</div>;
const InlineLink = ({ href, children }: {
    href: string;
    children: ReactNode;
}) => <Link className="home-inline-link" href={MBMH(href)}>{MBMT(children)}<Arrow /></Link>;
function FeatureIcon({ kind }: {
    kind: string;
}) {
    const shapes: Record<string, ReactNode> = {
        mountain: <><path d="M2 24 12 6l6 10 5-8 10 16H2Z"/><path d="m8 13 4 4 3-3m5 0 3 4 3-4"/></>,
        compass: <><circle cx="17" cy="17" r="13"/><path d="m23 10-4 10-9 4 4-10 9-4Z"/></>,
        bike: <><circle cx="7" cy="23" r="6"/><circle cx="27" cy="23" r="6"/><path d="m7 23 8-14 7 14H7l6-10h8l6 10m-13-15h5m5 0h4"/></>,
        shield: <><path d="M17 3 30 8v9c0 7-6 11-13 15C10 28 4 24 4 17V8l13-5Z"/><path d="m11 17 4 4 8-9"/></>,
    };
    return <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{MBMT(shapes[kind])}</svg>;
}
export default function Home() {
    const collectionGroups = collections.map(c => {
        const preferred = pickTours(c.ids).filter(t => t.categories.includes(c.id));
        const more = tourSummaries.filter(t => t.categories.includes(c.id) && !preferred.some(p => p.id === t.id));
        return { id: c.id, label: cyclingStyles.find(s => s.id === c.id)?.name || c.label, tours: [...new Map([...preferred, ...more].map(t => [t.id, t])).values()].slice(0, 6) };
    });
    return <div className="home-page">
  <HomeHero />

  <section className="home-section home-intro" id="intro">
   <div className="wrap">
    <div className="home-intro-grid luxury-local-grid">
     <div className="luxury-local-visual"><Photo src={pic("8-day-morocco-cycling-tour-atlas-mountains")} alt={MBMT("Cyclists overlooking the Atlas Mountains")} className="luxury-local-image" sizes="(max-width: 800px) 100vw, 55vw"/><div className="luxury-local-caption"><span>{MBMT("Our home, the High Atlas")}</span><span>{MBMT("Based in Imlil \u00B7 Morocco")}</span></div></div>
     <div className="home-intro-copy luxury-local-copy"><span className="home-kicker">{MBMT("A local perspective")}</span><h2>{MBMT("Morocco, through")}<br /><em>{MBMT("local eyes.")}</em></h2><p className="home-lead">{MBMT("The High Atlas is more than our playground. It\u2019s our home.")}</p><p>{MBMT("Based in Imlil, our local cycling team knows the mountain trails, quiet gravel roads and villages of Morocco. We design private journeys around your riding style, with thoughtful preparation and the genuine warmth of Moroccan hospitality.")}</p><Link href={MBMH("/about")} className="home-action dark">{MBMT("Meet our local team ")}<Arrow /></Link></div>
    </div>
    <div className="home-feature-grid">{MBMT(homeFeatures.map(f => <article className="home-feature" key={f.icon}><FeatureIcon kind={f.icon}/><h3>{MBMT(f.title)}</h3><p>{MBMT(f.text)}</p></article>))}</div>
   </div>
  </section>

  <section className="home-section ride-collection" id="ride-styles">
   <div className="wrap">
    <Head label="The Morocco collection" title={MBMT(<>{MBMT("Choose the way")}<br className="desktop-break"/> <em>{MBMT("you want to ride.")}</em></>)} description="Four distinctive cycling disciplines. Endless possibilities to explore Morocco." action={<InlineLink href={MBMH("/cycling-trips")}>{MBMT("View all cycling tours")}</InlineLink>}/>
    <div className="home-style-grid">{MBMT(cyclingStyles.slice(0, 4).map((s, i) => <Link className="home-style-tile" href={MBMH(categoryUrl(s.id))} key={s.id}><Photo src={s.image} alt={MBMT(s.name + " adventure in Morocco")}/><div className="home-style-shade"/><div className="home-style-content"><div><h3>{MBMT(s.name)}</h3><p>{MBMT(s.desc)}</p></div><span className="round-link" aria-hidden="true">↗</span></div></Link>))}</div>
    <div className="special-style-grid">{MBMT(cyclingStyles.slice(4).map(s => <Link key={s.id} href={MBMH(categoryUrl(s.id))} className="special-style"><div className="special-style-photo"><Photo src={s.image} alt={MBMT(s.name + " experience in Morocco")}/></div><div><h3>{MBMT(s.name)}</h3><p>{MBMT(s.desc)}</p><span>{MBMT("Discover ")}<Arrow /></span></div></Link>))}</div>
   </div>
  </section>

  <section className="home-section home-destinations" id="destinations">
   <div className="wrap">
    <Head label="A country of contrasts" title={MBMT(<>{MBMT("Discover ")}<em>{MBMT("Morocco.")}</em></>)} description="Choose your next riding destination." action={<InlineLink href={MBMH("/destinations")}>{MBMT("All destinations")}</InlineLink>}/>
    <div className="luxury-destination-grid">{MBMT(destinations.map(d => <Link key={d.id} href={MBMH(destinationUrl(d.id))} className="luxury-destination"><span className="luxury-destination-photo"><Photo src={d.image} alt={MBMT("")} sizes="(max-width: 500px) 25vw, (max-width: 1050px) 22vw, 12vw"/></span><h3>{MBMT(d.name)}</h3><span className="luxury-destination-arrow" aria-hidden="true">↗</span></Link>))}</div>
   </div>
  </section>

  <section className="home-section home-popular" id="popular-cycling-tours"><div className="wrap">
   <Head label="Signature journeys" title={MBMT(<>{MBMT("Find your next ")}<em>{MBMT("adventure.")}</em></>)} description="A selection of our guided cycling itineraries, from short mountain escapes to longer expeditions. Choose a journey, then tailor it around your group." action={<InlineLink href={MBMH("/cycling-trips")}>{MBMT("Browse the full catalogue")}</InlineLink>}/>
   <HomePopular tours={pickTours(popularIds)} groups={collectionGroups}/>
  </div></section>

  {MBMT(collections.map(c => <section className={"home-section home-collection collection-" + c.id} id={c.anchor} key={c.id}><div className="wrap">
    <div className="category-collection-heading"><div><h2>{MBMT(cyclingStyles.find(s => s.id === c.id)?.name || c.label)} <em>{MBMT("tours.")}</em></h2><p>{MBMT(c.description)}</p></div><InlineLink href={MBMH(categoryUrl(c.id))}>{MBMT(c.cta)}</InlineLink></div>
    <HomeRail label={c.label + " tours"} className="home-category-rail">{MBMT(collectionGroups.find(g => g.id === c.id)?.tours.map(t => <HomeJourneyCard key={t.id} tour={t}/>))}</HomeRail>
  </div></section>))}

  <section className="home-about" id="about-mountain-bike-morocco">
    <div className="home-about-image"><Photo src={pic("mountain-bike-morocco-team")} alt={MBMT("Mountain Bike Morocco riders in an open desert landscape")}/></div>
    <div className="home-about-copy"><span className="home-kicker on-dark">{MBMT("About Mountain Bike Morocco")}</span><h2>{MBMT("Local knowledge.")}<br />{MBMT("Thoughtful planning.")}<br /><em>{MBMT("Meaningful rides.")}</em></h2><p>{MBMT("Travel with people who know these landscapes. Our approach is shaped by the terrain, your riding ambitions and the local communities along the way.")}</p><div className="about-points"><div><h3>{MBMT("Rides for your level")}</h3><p>{MBMT("Scenic routes, technical trails or longer stages \u2014 we discuss the right level for your group.")}</p></div><div><h3>{MBMT("Thoughtful support")}</h3><p>{MBMT("Prepare for the route, weather, equipment and daily practical details with local guidance.")}</p></div><div><h3>{MBMT("A closer look at Morocco")}</h3><p>{MBMT("Experience local food, traditional villages and the places beyond the main roads.")}</p></div><div><h3>{MBMT("Your own journey")}</h3><p>{MBMT("Personalise the dates, accommodation and daily distances around your group.")}</p></div></div><HomeAction href={MBMH("/about")} variant="gold">{MBMT("Meet our local team")}</HomeAction></div>
  </section>

  <section className="home-section home-luxury" id="luxury-cycling"><div className="wrap home-luxury-grid">
    <div className="luxury-collage"><Photo src={pic("luxury-cycling-holiday-trip-morocco")} alt={MBMT("A boutique Moroccan courtyard and candlelit pool")} className="luxury-main-photo"/><div className="luxury-inset"><Photo src={pic("group-cycling-tour-morocco")} alt={MBMT("A private group enjoying a cycling adventure in Morocco")}/></div></div>
    <div className="home-luxury-copy"><span className="home-kicker">{MBMT("Luxury & tailor-made cycling")}</span><h2>{MBMT("Ride beautifully.")}<br /><em>{MBMT("Stay exceptionally.")}</em></h2><p>{MBMT("Balance adventurous days in the saddle with carefully considered accommodation, private transfers and the pleasures of Moroccan hospitality. Plan a journey around your idea of comfort.")}</p><div className="home-luxury-actions"><HomeAction href={MBMH("/cycling-trips/luxury")}>{MBMT("Luxury cycling")}</HomeAction><InlineLink href={MBMH("/cycling-trips/private-groups")}>{MBMT("Private groups")}</InlineLink></div></div>
  </div></section>

  <section className="home-section home-planning" id="trip-planning"><div className="wrap">
    <Head label="Plan your cycling holiday" title={MBMT(<>{MBMT("Know the land.")}<br /><em>{MBMT("Enjoy the journey.")}</em></>)} description="Explore our destinations, local experiences and trip-planning advice before choosing your next adventure." action={<InlineLink href={MBMH("/journal")}>{MBMT("More inspiration")}</InlineLink>}/>
    <div className="home-guide-grid">{MBMT(planningGuides.map(g => <article key={g.href} className="home-guide-card"><Link href={MBMH(g.href)} className="guide-image"><Photo src={g.image} alt={MBMT(g.title)}/></Link><div className="guide-card-copy"><span className="home-kicker">{MBMT(g.label)}</span><h3><Link href={MBMH(g.href)}>{MBMT(g.title)}</Link></h3><p>{MBMT(g.description)}</p><InlineLink href={MBMH(g.href)}>{MBMT("Read more")}</InlineLink></div></article>))}</div>
    <div className="home-events-callout"><div><h3>{MBMT("Looking to ride together?")}</h3><p>{MBMT("Discover cycling gatherings, group adventures and training weekends.")}</p></div><HomeAction href={MBMH("/events")} variant="outline">{MBMT("Explore cycling events")}</HomeAction></div>
  </div></section>

  <section className="home-section home-reviews" id="rider-reviews"><div className="wrap">
    <Head label="Rider experiences · Tripadvisor" title={MBMT(<>{MBMT("Memories made ")}<em>{MBMT("in Morocco.")}</em></>)} description="Six stories from riders who have travelled with us. Selected summaries of published Tripadvisor feedback." action={<a className="home-action gold" href={MBMH(tripadvisorUrl)} target="_blank" rel="noopener noreferrer">{MBMT("Read all Tripadvisor reviews ")}<Arrow /></a>}/>
    <div className="luxury-review-grid">{MBMT(riderReviews.slice(0, 6).map(r => <article className="home-review-card luxury-review-card" key={r.name}><div className="review-source"><span className="review-source-dot" aria-hidden="true"/>{MBMT(" Tripadvisor \u00B7 Review summary")}</div><h3>{MBMT(r.title)}</h3><p>{MBMT(r.summary)}</p><div className="review-person"><span className="review-initial" aria-hidden="true">{MBMT(r.name[0].toUpperCase())}</span><div><strong>{MBMT(r.name)}</strong><small>{MBMT("Travelled ")}{MBMT(r.date)}</small></div></div></article>))}</div>
  </div></section>

  <section className="home-section home-faq" id="faqs"><div className="wrap home-faq-layout">
    <div className="home-heading"><span className="home-kicker">{MBMT("Before you travel")}</span><h2>{MBMT("Frequently asked")}<br /><em>{MBMT("questions.")}</em></h2><p>{MBMT("Find answers to common questions about cycling in Morocco. If you have something more specific in mind, our local team can help.")}</p><HomeAction href={MBMH("/contact")} variant="outline">{MBMT("Ask us a question")}</HomeAction></div>
    <div className="home-faq-list">{MBMT(homeFaq.map((f, i) => <details key={f.question} open={i === 0}><summary>{MBMT(f.question)}<span aria-hidden="true"/></summary><p>{MBMT(f.answer)}</p></details>))}</div>
  </div></section>

  <section className="home-final-cta"><Photo src={pic("mountain-bike-morocco-hero")} alt={MBMT("A cycling group exploring open Moroccan desert trails with vehicle support")} className="home-cta-photo"/><div className="home-cta-shade"/><div className="wrap home-cta-content"><span className="home-kicker on-dark">{MBMT("Your next adventure starts here")}</span><h2>{MBMT("Ready to discover")}<br /><em>{MBMT("Morocco by bike?")}</em></h2><p>{MBMT("Share your preferred dates, group size and riding experience. We'll discuss a cycling journey that's right for you.")}</p><div className="home-hero-actions"><HomeAction href={MBMH("/contact")} variant="gold">{MBMT("Plan your cycling trip")}</HomeAction><HomeAction href={MBMH("/cycling-trips")} variant="outline-light">{MBMT("View all tours")}</HomeAction></div><a className="home-cta-contact" href={MBMH(whatsapp())} target="_blank" rel="noopener noreferrer">{MBMT("Prefer to chat? WhatsApp our local team \u2197")}</a></div></section>
 </div>;
}
