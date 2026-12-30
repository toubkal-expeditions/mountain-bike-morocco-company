import Link from "@/components/no-prefetch-link";
import type {ReactNode} from "react";
import {Photo,Arrow} from "@/components/ui";
import {HomeHero} from "@/components/home-hero";
import {HomeJourneyCard,HomePopular,HomeRail} from "@/components/home-tours";
import {destinations,tourSummaries} from "@/data/catalog";
import {company,cyclingStyles,categoryUrl,destinationUrl,pic,whatsapp} from "@/data/site";
import {collections,homeFeatures,homeFaq,planningGuides,popularIds,riderReviews,tripadvisorUrl} from "@/data/home";
import {pageMetadata} from "@/lib/seo";
import "@/app/home.css";

export const metadata=pageMetadata("Private Cycling Adventures in Morocco","Discover Morocco by mountain bike, E-MTB, gravel and road. Private guided cycling journeys through the High Atlas, desert and Atlantic coast with local experts.","/",company.heroImage);

const pickTours=(ids:string[])=>ids.flatMap(id=>{const tour=tourSummaries.find(t=>t.id===id);return tour?[tour]:[]});
const HomeAction=({href,children,variant="dark"}:{href:string;children:ReactNode;variant?:string})=><Link href={href} className={"home-action "+variant}>{children}<Arrow/></Link>;
const Head=({label,title,description,action}:{label:string;title:ReactNode;description?:string;action?:ReactNode})=><div className="home-section-head"><div className="home-heading"><span className="home-kicker">{label}</span><h2>{title}</h2>{description&&<p>{description}</p>}</div>{action&&<div className="home-head-action">{action}</div>}</div>;
const InlineLink=({href,children}:{href:string;children:ReactNode})=><Link className="home-inline-link" href={href}>{children}<Arrow/></Link>;

function FeatureIcon({kind}:{kind:string}){
 const shapes:Record<string,ReactNode>={
  mountain:<><path d="M2 24 12 6l6 10 5-8 10 16H2Z"/><path d="m8 13 4 4 3-3m5 0 3 4 3-4"/></>,
  compass:<><circle cx="17" cy="17" r="13"/><path d="m23 10-4 10-9 4 4-10 9-4Z"/></>,
  bike:<><circle cx="7" cy="23" r="6"/><circle cx="27" cy="23" r="6"/><path d="m7 23 8-14 7 14H7l6-10h8l6 10m-13-15h5m5 0h4"/></>,
  shield:<><path d="M17 3 30 8v9c0 7-6 11-13 15C10 28 4 24 4 17V8l13-5Z"/><path d="m11 17 4 4 8-9"/></>,
 };
 return <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[kind]}</svg>
}

export default function Home(){
 const collectionGroups=collections.map(c=>{
  const preferred=pickTours(c.ids).filter(t=>t.categories.includes(c.id));
  const more=tourSummaries.filter(t=>t.categories.includes(c.id)&&!preferred.some(p=>p.id===t.id));
  return {id:c.id,label:cyclingStyles.find(s=>s.id===c.id)?.name||c.label,tours:[...new Map([...preferred,...more].map(t=>[t.id,t])).values()].slice(0,6)};
 });
 return <div className="home-page">
  <HomeHero/>

  <section className="home-section home-intro" id="intro">
   <div className="wrap">
    <div className="home-intro-grid luxury-local-grid">
     <div className="luxury-local-visual"><Photo src={pic("8-day-morocco-cycling-tour-atlas-mountains")} alt="Cyclists overlooking the Atlas Mountains" className="luxury-local-image" sizes="(max-width: 800px) 100vw, 55vw"/><div className="luxury-local-caption"><span>Our home, the High Atlas</span><span>Based in Imlil · Morocco</span></div></div>
     <div className="home-intro-copy luxury-local-copy"><span className="home-kicker">A local perspective</span><h2>Morocco, through<br/><em>local eyes.</em></h2><p className="home-lead">The High Atlas is more than our playground. It’s our home.</p><p>Based in Imlil, our local cycling team knows the mountain trails, quiet gravel roads and villages of Morocco. We design private journeys around your riding style, with thoughtful preparation and the genuine warmth of Moroccan hospitality.</p><Link href="/about" className="home-action dark">Meet our local team <Arrow/></Link></div>
    </div>
    <div className="home-feature-grid">{homeFeatures.map(f=><article className="home-feature" key={f.icon}><FeatureIcon kind={f.icon}/><h3>{f.title}</h3><p>{f.text}</p></article>)}</div>
   </div>
  </section>

  <section className="home-section ride-collection" id="ride-styles">
   <div className="wrap">
    <Head label="The Morocco collection" title={<>Choose the way<br className="desktop-break"/> <em>you want to ride.</em></>} description="Four distinctive cycling disciplines. Endless possibilities to explore Morocco." action={<InlineLink href="/cycling-trips">View all cycling tours</InlineLink>}/>
    <div className="home-style-grid">{cyclingStyles.slice(0,4).map((s,i)=><Link className="home-style-tile" href={categoryUrl(s.id)} key={s.id}><Photo src={s.image} alt={s.name+" adventure in Morocco"}/><div className="home-style-shade"/><div className="home-style-content"><div><h3>{s.name}</h3><p>{s.desc}</p></div><span className="round-link" aria-hidden="true">↗</span></div></Link>)}</div>
    <div className="special-style-grid">{cyclingStyles.slice(4).map(s=><Link key={s.id} href={categoryUrl(s.id)} className="special-style"><div className="special-style-photo"><Photo src={s.image} alt={s.name+" experience in Morocco"}/></div><div><h3>{s.name}</h3><p>{s.desc}</p><span>Discover <Arrow/></span></div></Link>)}</div>
   </div>
  </section>

  <section className="home-section home-destinations" id="destinations">
   <div className="wrap">
    <Head label="A country of contrasts" title={<>Discover <em>Morocco.</em></>} description="Choose your next riding destination." action={<InlineLink href="/destinations">All destinations</InlineLink>}/>
    <div className="luxury-destination-grid">{destinations.map(d=><Link key={d.id} href={destinationUrl(d.id)} className="luxury-destination"><span className="luxury-destination-photo"><Photo src={d.image} alt="" sizes="(max-width: 500px) 25vw, (max-width: 1050px) 22vw, 12vw"/></span><h3>{d.name}</h3><span className="luxury-destination-arrow" aria-hidden="true">↗</span></Link>)}</div>
   </div>
  </section>

  <section className="home-section home-popular" id="popular-cycling-tours"><div className="wrap">
   <Head label="Signature journeys" title={<>Find your next <em>adventure.</em></>} description="A selection of our guided cycling itineraries, from short mountain escapes to longer expeditions. Choose a journey, then tailor it around your group." action={<InlineLink href="/cycling-trips">Browse the full catalogue</InlineLink>}/>
   <HomePopular tours={pickTours(popularIds)} groups={collectionGroups}/>
  </div></section>

  {collections.map(c=><section className={"home-section home-collection collection-"+c.id} id={c.anchor} key={c.id}><div className="wrap">
    <div className="category-collection-heading"><div><h2>{cyclingStyles.find(s=>s.id===c.id)?.name||c.label} <em>tours.</em></h2><p>{c.description}</p></div><InlineLink href={categoryUrl(c.id)}>{c.cta}</InlineLink></div>
    <HomeRail label={c.label+" tours"} className="home-category-rail">{collectionGroups.find(g=>g.id===c.id)?.tours.map(t=><HomeJourneyCard key={t.id} tour={t}/>)}</HomeRail>
  </div></section>)}

  <section className="home-about" id="about-mountain-bike-morocco">
    <div className="home-about-image"><Photo src={pic("mountain-bike-morocco-team")} alt="Mountain Bike Morocco riders in an open desert landscape"/></div>
    <div className="home-about-copy"><span className="home-kicker on-dark">About Mountain Bike Morocco</span><h2>Local knowledge.<br/>Thoughtful planning.<br/><em>Meaningful rides.</em></h2><p>Travel with people who know these landscapes. Our approach is shaped by the terrain, your riding ambitions and the local communities along the way.</p><div className="about-points"><div><h3>Rides for your level</h3><p>Scenic routes, technical trails or longer stages — we discuss the right level for your group.</p></div><div><h3>Thoughtful support</h3><p>Prepare for the route, weather, equipment and daily practical details with local guidance.</p></div><div><h3>A closer look at Morocco</h3><p>Experience local food, traditional villages and the places beyond the main roads.</p></div><div><h3>Your own journey</h3><p>Personalise the dates, accommodation and daily distances around your group.</p></div></div><HomeAction href="/about" variant="gold">Meet our local team</HomeAction></div>
  </section>

  <section className="home-section home-luxury" id="luxury-cycling"><div className="wrap home-luxury-grid">
    <div className="luxury-collage"><Photo src={pic("luxury-cycling-holiday-trip-morocco")} alt="A boutique Moroccan courtyard and candlelit pool" className="luxury-main-photo"/><div className="luxury-inset"><Photo src={pic("group-cycling-tour-morocco")} alt="A private group enjoying a cycling adventure in Morocco"/></div></div>
    <div className="home-luxury-copy"><span className="home-kicker">Luxury &amp; tailor-made cycling</span><h2>Ride beautifully.<br/><em>Stay exceptionally.</em></h2><p>Balance adventurous days in the saddle with carefully considered accommodation, private transfers and the pleasures of Moroccan hospitality. Plan a journey around your idea of comfort.</p><div className="home-luxury-actions"><HomeAction href="/cycling-trips/luxury">Luxury cycling</HomeAction><InlineLink href="/cycling-trips/private-groups">Private groups</InlineLink></div></div>
  </div></section>

  <section className="home-section home-planning" id="trip-planning"><div className="wrap">
    <Head label="Plan your cycling holiday" title={<>Know the land.<br/><em>Enjoy the journey.</em></>} description="Explore our destinations, local experiences and trip-planning advice before choosing your next adventure." action={<InlineLink href="/journal">More inspiration</InlineLink>}/>
    <div className="home-guide-grid">{planningGuides.map(g=><article key={g.href} className="home-guide-card"><Link href={g.href} className="guide-image"><Photo src={g.image} alt={g.title}/></Link><div className="guide-card-copy"><span className="home-kicker">{g.label}</span><h3><Link href={g.href}>{g.title}</Link></h3><p>{g.description}</p><InlineLink href={g.href}>Read more</InlineLink></div></article>)}</div>
    <div className="home-events-callout"><div><h3>Looking to ride together?</h3><p>Discover cycling gatherings, group adventures and training weekends.</p></div><HomeAction href="/events" variant="outline">Explore cycling events</HomeAction></div>
  </div></section>

  <section className="home-section home-reviews" id="rider-reviews"><div className="wrap">
    <Head label="Rider experiences · Tripadvisor" title={<>Memories made <em>in Morocco.</em></>} description="Six stories from riders who have travelled with us. Selected summaries of published Tripadvisor feedback." action={<a className="home-action gold" href={tripadvisorUrl} target="_blank" rel="noopener noreferrer">Read all Tripadvisor reviews <Arrow/></a>}/>
    <div className="luxury-review-grid">{riderReviews.slice(0,6).map(r=><article className="home-review-card luxury-review-card" key={r.name}><div className="review-source"><span className="review-source-dot" aria-hidden="true"/> Tripadvisor · Review summary</div><h3>{r.title}</h3><p>{r.summary}</p><div className="review-person"><span className="review-initial" aria-hidden="true">{r.name[0].toUpperCase()}</span><div><strong>{r.name}</strong><small>Travelled {r.date}</small></div></div></article>)}</div>
  </div></section>

  <section className="home-section home-faq" id="faqs"><div className="wrap home-faq-layout">
    <div className="home-heading"><span className="home-kicker">Before you travel</span><h2>Frequently asked<br/><em>questions.</em></h2><p>Find answers to common questions about cycling in Morocco. If you have something more specific in mind, our local team can help.</p><HomeAction href="/contact" variant="outline">Ask us a question</HomeAction></div>
    <div className="home-faq-list">{homeFaq.map((f,i)=><details key={f.question} open={i===0}><summary>{f.question}<span aria-hidden="true"/></summary><p>{f.answer}</p></details>)}</div>
  </div></section>

  <section className="home-final-cta"><Photo src={pic("mountain-bike-morocco-hero")} alt="A cycling group exploring open Moroccan desert trails with vehicle support" className="home-cta-photo"/><div className="home-cta-shade"/><div className="wrap home-cta-content"><span className="home-kicker on-dark">Your next adventure starts here</span><h2>Ready to discover<br/><em>Morocco by bike?</em></h2><p>Share your preferred dates, group size and riding experience. We'll discuss a cycling journey that's right for you.</p><div className="home-hero-actions"><HomeAction href="/contact" variant="gold">Plan your cycling trip</HomeAction><HomeAction href="/cycling-trips" variant="outline-light">View all tours</HomeAction></div><a className="home-cta-contact" href={whatsapp()} target="_blank" rel="noopener noreferrer">Prefer to chat? WhatsApp our local team ↗</a></div></section>
 </div>
}
