import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/it/translation";
import Link from "@/components/no-prefetch-link";
import { Photo, Arrow } from "@/generated-i18n/it/components/ui";
import { CollectionHero } from "@/generated-i18n/it/components/collection-hero";
import { TourCatalogue } from "@/generated-i18n/it/components/tour-catalogue";
import { contactUrl, pic, whatsapp, cyclingStyles } from "@/data/site";
import { riderReviews, tripadvisorUrl } from "@/data/home";
import type { CategoryEditorial as Content } from "@/data/category-editorial";
import type { TourSummary } from "@/data/types";
type Props = {
    id: string;
    name: string;
    title: string;
    description: string;
    image: string;
    content: Content;
    tours: TourSummary[];
};
const steps = [
    { title: "Tell us about your ride", text: "Share your dates, riding style, group size and the places you want to explore.", icon: "compass" },
    { title: "Shape your itinerary", text: "Discuss suitable routes, daily stages, bike arrangements and the support you need.", icon: "route" },
    { title: "Ride with confidence", text: "Confirm the details with our local team before setting out on your journey.", icon: "bike" },
] as const;
function Icon({ name }: {
    name: "compass" | "route" | "bike" | "check";
}) {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{name === "compass" ? MBMT(<><circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2 5.2-5.2 2 2-5.2z"/></>) : name === "route" ? MBMT(<><circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h9a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h9"/></>) : name === "bike" ? MBMT(<><circle cx="5.5" cy="17" r="4"/><circle cx="18.5" cy="17" r="4"/><path d="m5.5 17 5-9 4 9h-9m9 0 3.5-12H15M9 8h4"/></>) : MBMT(<path d="m5 12 4 4 10-10"/>)}</svg>;
}
const coverImages: Record<string, string> = {
    mtb: "atlas-to-desert-biking-tour", "e-mtb": "e-mtb-tour-holiday-morocco", gravel: "gravel-adventure-cycling-morocco", road: "road-cycling-holiday-morocco", luxury: "luxury-cycling-holiday-trip-morocco",
    "private-groups": "group-cycling-morocco", "family-mtb": "group-adventure-cycling-morocco", "from-marrakech": "mountain-bike-morocco-hero", "high-atlas": "atlas-mtb-tour-morocco"
};
const introImages: Record<string, string> = { road: "road-bike-tour-morocco", luxury: "morocco-luxury-bike-tour", "family-mtb": "atlas-valley-cycling-morocco" };
export function CategoryEditorial({ id, name, title, description, image, content: c, tours }: Props) {
    const style = cyclingStyles.some(s => s.id === id) ? id : undefined;
    const enquiry = contactUrl(style ? { type: style } : undefined);
    const wa = whatsapp("Hello Mountain Bike Morocco, I am interested in " + title + ". Could we discuss dates and a private cycling itinerary?");
    const review = riderReviews[c.review] || riderReviews[0];
    return <div className="category-editorial">
    <CollectionHero image={coverImages[id] ? pic(coverImages[id]) : image} title={MBMT(title)} description={c.intro} facts={[{ label: "Tour collection", value: tours.length + " cycling journeys" }, { label: "Riding experience", value: c.highlights[0] }, { label: "Planning", value: c.highlights[2] }]} eyebrow="Private cycling journeys · Morocco" crumbs={[{ label: "Cycling trips", href: "/cycling-trips" }, { label: name }]} action={{ href: "#journeys", label: "Explore the tours" }} secondary={{ href: enquiry, label: "Plan a private trip" }}/>
    <section className="category-section category-intro">
      <div className="wrap">
        <div className="category-intro-grid">
          <div className="category-intro-copy">
            <div className="category-kicker">{MBMT("The experience")}</div>
            <h2>{MBMT(c.headline)}</h2>
            <p>{MBMT(c.intro)}</p>
            <ul className="category-checklist">{MBMT(c.highlights.map(text => <li key={text}><Icon name="check"/>{MBMT(text)}</li>))}</ul>
            <div className="category-actions"><a className="category-button" href={MBMH("#journeys")}>{MBMT("Explore the tours ")}<span aria-hidden="true">↓</span></a><Link className="category-text-link" href={MBMH(enquiry)}>{MBMT("Plan a private trip ")}<Arrow /></Link></div>
          </div>
          <div className="category-intro-photos">
            <div className="category-photo-primary"><Photo src={introImages[id] ? pic(introImages[id]) : image} alt={MBMT(name + " in Morocco")} sizes="(max-width:760px) 90vw, 45vw"/></div>
            <div className="category-photo-secondary"><Photo src={pic(c.pair)} alt={MBMT("A view from the cycling collection")} sizes="(max-width:760px) 43vw, 25vw"/></div>
          </div>
        </div>
      </div>
    </section>

    <section className="category-section category-experiences">
      <div className="wrap">
        <div className="category-heading"><span className="category-kicker">{MBMT("Find your riding rhythm")}</span><h2>{MBMT("We start from ")}<em>{MBMT("where you are.")}</em></h2><p>{MBMT("Different riders, different ambitions. Find the experience that feels right for you.")}</p></div>
        <div className="category-experience-grid">
          {MBMT(c.experiences.map(item => <article className="category-experience" key={item.title}><Photo src={pic(item.image)} alt={MBMT(item.title + " cycling in Morocco")} sizes="(max-width:600px) 90vw, (max-width:1000px) 45vw, 31vw"/><div className="category-experience-copy"><h3>{MBMT(item.title)}</h3><p>{MBMT(item.description)}</p></div></article>))}
        </div>
      </div>
    </section>

    <section className="category-section category-collection" id="journeys">
      <div className="wrap"><div className="category-heading"><span className="category-kicker">{MBMT("The journey collection")}</span><h2>{MBMT(c.collectionTitle)}</h2><p>{MBMT(c.collectionDescription)}</p></div></div>
      <TourCatalogue key={id} tours={tours} collection collectionStyles={!style}/>
      <div className="wrap">
        <aside className="category-bespoke"><div><h3>{MBMT("Not quite your perfect itinerary?")}</h3><p>{MBMT("Let\u2019s create a private cycling journey around your dates, abilities and ambitions.")}</p><div className="category-tags"><span>{MBMT("Your dates")}</span><span>{MBMT("Your pace")}</span><span>{MBMT("Your route")}</span></div></div><Link href={MBMH(enquiry)} className="category-button">{MBMT("Create my own trip ")}<Arrow /></Link></aside>
      </div>
    </section>

    <section className="category-section category-planning">
      <div className="wrap">
        <div className="category-planning-grid">
          <div><span className="category-kicker">{MBMT("Designed around you")}</span><h2>{MBMT("Local knowledge.")}<br /><em>{MBMT("A personal journey.")}</em></h2><p>{MBMT(c.planning)}</p><Link href={MBMH(enquiry)} className="category-text-link">{MBMT("Talk through your plans ")}<Arrow /></Link></div>
          <div className="category-planning-photos"><Photo src={pic(c.planningImages[0])} alt={MBMF("Scenes from [[V0]] in Morocco", [name.toLowerCase()])} sizes="(max-width:760px) 55vw, 28vw"/><Photo src={pic(c.planningImages[1])} alt={MBMT("Landscapes and experiences along the ride")} sizes="(max-width:760px) 40vw, 21vw"/></div>
        </div>
        <div className="category-process"><h3>{MBMT("From the first conversation to the ride")}</h3><div className="category-process-grid">{MBMT(steps.map(s => <article key={s.title}><span className="category-process-icon"><Icon name={s.icon}/></span><h4>{MBMT(s.title)}</h4><p>{MBMT(s.text)}</p></article>))}</div></div>
        <div className="category-center-action"><Link href={MBMH(enquiry)} className="category-button">{MBMT("Start planning your journey ")}<Arrow /></Link></div>
      </div>
    </section>

    <section className="category-section category-private">
      <div className="wrap category-private-grid">
        <div className="category-private-photos"><Photo src={pic("group-cycling-tour-morocco")} alt={MBMT("Cycling group gathered with their bikes")} sizes="(max-width:760px) 56vw, 27vw"/><Photo src={pic("lunch-spot-cycling-morocco")} alt={MBMT("Sharing a meal during a cycling journey")} sizes="(max-width:760px) 38vw, 20vw"/></div>
        <div><span className="category-kicker">{MBMT("Private & tailor-made")}</span><h2>{MBMT("Better together.")}<br /><em>{MBMT("On your own terms.")}</em></h2><p>{MBMT("Travel with the people you love riding with. We\u2019ll discuss the terrain, timing and logistics to make your private journey feel right for your group.")}</p><div className="category-tags"><span>{MBMT("Friends & clubs")}</span><span>{MBMT("Couples")}</span><span>{MBMT("Family groups")}</span><span>{MBMT("Solo enquiries")}</span></div><Link href={MBMH(wa)} target="_blank" rel="noopener noreferrer" className="category-light-link">{MBMT("Check availability on WhatsApp ")}<Arrow /></Link></div>
      </div>
    </section>

    <section className="category-section category-team">
      <div className="wrap category-team-grid">
        <div><span className="category-kicker">{MBMT("Meet your hosts")}</span><h2>{MBMT("A team that lives")}<br /><em>{MBMT("and rides in Morocco.")}</em></h2><p>{MBMT("Based in Imlil in the High Atlas, Mountain Bike Morocco brings together local guides, cycling experience and a love for the places we ride through.")}</p><Link className="category-text-link" href={MBMH("/about")}>{MBMT("Meet our local team ")}<Arrow /></Link>
          <article className="category-review"><span className="category-review-source">{MBMT("Tripadvisor \u00B7 Guest review summary")}</span><h3>{MBMT(review.title)}</h3><p>{MBMT(review.summary)}</p><div className="category-review-footer"><div><strong>{MBMT(review.name)}</strong><span>{MBMT("Travelled ")}{MBMT(review.date)}</span></div><a href={MBMH(tripadvisorUrl)} target="_blank" rel="noopener noreferrer">{MBMT("Read reviews ")}<Arrow /></a></div></article>
        </div>
        <Photo src={pic("morocco-group-cycling-adventure")} alt={MBMT("A cycling group enjoying Moroccan hospitality")} className="category-team-photo" sizes="(max-width:760px) 90vw, 40vw"/>
      </div>
    </section>
  </div>;
}
