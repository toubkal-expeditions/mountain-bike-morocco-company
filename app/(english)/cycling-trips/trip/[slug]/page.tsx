import Link from "next/link";
import {notFound,permanentRedirect} from "next/navigation";
import {tours,aliases,tourById,summarize} from "@/data/catalog";
import {company,contactUrl,styleName,tourUrl,whatsapp,categoryUrl} from "@/data/site";
import {tourMetrics,stageMetrics,formatRange,formatNumber,difficultyLabel,terrainLabel} from "@/data/tour-metrics";
import {Photo,ButtonLink,TextLink,Arrow} from "@/components/ui";
import {TourCard} from "@/components/cards";
import {SaveButton} from "@/components/saved-provider";
import {EnquiryForm} from "@/components/enquiry-form";
import {Itinerary} from "@/components/itinerary";
import {TourBikeIdentity,bikeKindForTour} from "@/components/bike-pictogram";
import {tourIntro} from "@/data/tour-intros";
import {tourHeroTitle} from "@/data/tour-hero-title";
import {TourGallery} from "@/components/tour-gallery";
import {TourSectionNav,type TourSection} from "@/components/tour-section-nav";
import {RouteOverview} from "@/components/route-overview";
import {InclusionPanels} from "@/components/inclusion-tabs";
import {pageMetadata} from "@/lib/seo";
import {ridePhotos} from "@/data/tour-photos";
import geography from "@/data/route-geography.json";

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return [...tours.map(t=>({slug:t.id})),...Object.keys(aliases).map(slug=>({slug}))]}
export async function generateMetadata({params}:Props){
 const {slug}=await params;const t=tourById(slug);if(!t)notFound();
 return pageMetadata(t.name,t.lead||t.description,tourUrl(t.id),t.hero||t.image);
}
const mappedRoutes:Record<string,{stage:number;ids:string[]}[]>=geography.routes;

export default async function TourPage({params}:Props){
 const {slug}=await params;
 if(aliases[slug])permanentRedirect(tourUrl(aliases[slug]));
 const t=tourById(slug);if(!t)notFound();
 const photos=ridePhotos(t,tours),days=t.days||[];
 const type=styleName(t.categories[0]),wa=whatsapp("Hello Mountain Bike Morocco, I am interested in "+t.name+". Could you share availability and trip details?");
 const metrics=tourMetrics(t),difficulty=difficultyLabel(t.difficulty);
 const dayDistances=days.map(d=>stageMetrics(d).distance),knownDays=dayDistances.length>0&&dayDistances.every(Boolean);
 const rideMin=dayDistances.filter(r=>r&&r.min>0).length,rideMax=dayDistances.filter(r=>r&&r.max>0).length;
 const ridingDays=knownDays?(rideMin===rideMax?String(rideMin):rideMin+"–"+rideMax):"To confirm";
 const sections:TourSection[]=[{id:"overview",name:"Overview"},{id:"itinerary",name:"Itinerary"},{id:"route",name:"Route & climbing"},{id:"inclusions",name:"Included"},{id:"good-to-know",name:"Riding level"},...(t.faq?.length?[{id:"faq",name:"FAQs"}]:[]),{id:"book",name:"Booking"}];
 const related=tours.filter(x=>x.id!==t.id&&x.categories.includes(t.categories[0])).slice(0,3);
 const facts=[
  {label:"Duration",value:t.duration,note:"Planned trip length"},
  {label:"Total distance",value:formatRange(metrics.distance,"km"),note:metrics.distance?"Indicative cycling distance":"To be confirmed"},
  {label:"Elevation gain",value:formatRange(metrics.ascent,"m","+"),note:metrics.ascent?"Indicative climbing total":"To be confirmed"},
  {label:"Riding level",value:difficulty,note:"Adapted to the final route"},
  {label:"Highest listed point",value:metrics.highPoint!==undefined?formatNumber(metrics.highPoint)+" m":"—",note:metrics.highPoint!==undefined?"From itinerary data":"Not specified"},
  {label:"Cycling days",value:ridingDays,note:knownDays?"Planned riding stages":"Exact itinerary to confirm"}
 ];
 return <div className="tour-page tour-v4 tour-v5 tour-v6 tour-v7 tour-v8">
   <section className="expedition-hero">
     <div className="expedition-cover-art"><Photo src={photos[0]?.src||t.hero||t.image} alt={t.name} priority sizes="100vw"/></div>
     <div className="wrap expedition-hero-content">
      <div className="expedition-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/cycling-trips">Cycling tours</Link><span aria-hidden="true">/</span><Link href={categoryUrl(t.categories[0])}>{type}</Link></div>
      <div className="expedition-cover">
       <div className="expedition-title-block">
        <TourBikeIdentity tour={t} type={type}/>
        <h1 className="tour-hero-title">{tourHeroTitle(t)}</h1>
        <p>{tourIntro(t)}</p>
        <p className="expedition-ride-note">{terrainLabel(bikeKindForTour(t)==="mixed"?t.categories:[bikeKindForTour(t)])} <span aria-hidden="true">·</span> Private dates by enquiry</p>
        <div className="expedition-cover-actions"><Link href="#book" className="btn btn-gold">Booking enquiry <Arrow/></Link><a href={wa} className="expedition-cover-contact" target="_blank" rel="noopener noreferrer">Ask our local team <Arrow/></a></div>
       </div>
      </div>
      <dl className="expedition-facts" aria-label="Tour statistics">{facts.map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.value}<small>{f.note}</small></dd></div>)}</dl>
     </div>
   </section>
   <TourSectionNav sections={sections}/>
   <div className="wrap detail-layout tour-detail-layout ride-detail-layout">
     <div className="detail-content tour-main-column">
       <section id="overview" className="tour-section expedition-overview">
        <div className="ride-section-label"><span/> The experience</div><h2>Discover the journey</h2>
        {!!t.highlights?.length&&<div className="ride-highlight-list">{t.highlights.map((h,i)=>{const [title,...rest]=h.split(" — ");return <div key={i} className="ride-highlight"><span aria-hidden="true" className="ride-highlight-mark">✓</span><div><strong>{title}</strong>{rest.length>0&&<p>{rest.join(" — ")}</p>}</div></div>})}</div>}
        <div className="expedition-region"><span className="expedition-region-pin" aria-hidden="true">⌖</span><div><small>Explore Morocco</small><strong>{t.destination}</strong></div><a href="#route">See the route <Arrow/></a></div>
        <div className="expedition-story"><h3>About this tour</h3>{(t.overview?.length?t.overview:[t.description]).map((p,i)=><p key={i}>{p}</p>)}</div>
       </section>
       <section id="itinerary" className="tour-section"><div className="ride-section-label"><span/> Your itinerary</div><h2>Day by day</h2>{days.length?<><p className="ride-muted">Explore every stage at your own pace. Distances, climbing and daily arrangements are indicative and confirmed with your guide.</p><Itinerary days={days} mappedStages={(mappedRoutes[t.id]||[]).filter(s=>s.ids.length).map(s=>s.stage)}/></>:<><p>Tell us about your dates and preferred terrain. We’ll prepare a daily itinerary that suits your group.</p><TextLink href={contactUrl({tour:t.name,type:t.categories[0],destination:t.destination})}>Plan your itinerary</TextLink></>}</section>
       <section id="route" className="tour-section"><RouteOverview tourId={t.id} name={t.name} destination={t.destination} days={days} metrics={metrics} routeMap={t.routeMap}/></section>
       <section id="photos" className="tour-section ride-photos-section"><div className="ride-section-label"><span/> In pictures</div><h2>Photos from the ride</h2><TourGallery photos={photos} title={t.name}/></section>
       <section id="inclusions" className="tour-section"><div className="ride-section-label"><span/> Your arrangements</div><h2>What’s included</h2><InclusionPanels included={t.included} excluded={t.excluded}/><p className="ride-muted inclusion-confirmation">Final services and arrangements are confirmed in your personalised booking proposal.</p></section>
       <section className="tour-section" id="good-to-know"><div className="ride-section-label"><span/> Before you ride</div><h2>Is this the right ride for you?</h2><div className="expedition-difficulty"><div className="expedition-difficulty-level"><small>Riding level</small><strong>{difficulty}</strong><span>{type}</span></div><div><h3>Match the route to your riding experience</h3><p>{t.difficulty||"We tailor the ride to your group’s experience."}</p><p>{terrainLabel(t.categories)}. The final surfaces and trail choices depend on your agreed itinerary.</p></div></div><div className="ride-know-grid"><div><h3>Dates &amp; departure</h3><p>Choose your preferred dates, pace and group size. The team confirms availability and arrangements.</p></div><div><h3>Equipment &amp; support</h3><p>Discuss bike hire, equipment, guiding and support requirements before your itinerary is confirmed.</p></div></div></section>
       <section className="tour-section expedition-booking-prompt"><div><h2>Choose your departure</h2><p>Tell us your preferred dates, number of riders and questions. We’ll discuss availability and a personalised quote.</p></div><a className="btn btn-gold" href="#book">Make an enquiry <Arrow/></a></section>
       {!!t.faq?.length&&<section id="faq" className="tour-section"><div className="ride-section-label"><span/> Planning your trip</div><h2>Questions before you ride</h2><div className="faq ride-faq">{t.faq.map((f,i)=><details key={i}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div></section>}
       <section className="tour-section ride-guides"><h2>Read before you go</h2><div><Link href="/destinations/atlas-mountains">Explore the Atlas Mountains <Arrow/></Link><Link href="/cycling-trips/from-marrakech">Cycling tours from Marrakech <Arrow/></Link><Link href="/journal">Travel guides &amp; cycling inspiration <Arrow/></Link></div></section>
     </div>
     <aside className="tour-aside ride-booking-aside" id="book">
      <div className="ride-booking-card"><div className="ride-booking-heading"><span className="ride-section-label"><span/> Your private departure</span><h2>Booking enquiry</h2><p>Tell us your dates and group size for a personalised quote.</p></div><div className="ride-booking-tour"><Photo src={t.image} alt={t.name}/><div><strong>{t.name}</strong><span>{t.duration} · {type}</span></div></div><EnquiryForm compact defaults={{tour:t.name,style:bikeKindForTour(t),destination:t.destination}}/><div className="ride-booking-save"><SaveButton id={t.id} name={t.name} detail/></div></div>
      <div className="ride-booking-help"><div><strong>Speak with a local expert</strong><p>Questions about routes, bikes or travel plans?</p></div><a href={wa} target="_blank" rel="noopener noreferrer">{company.phone} <Arrow/></a></div>
     </aside>
   </div>
   <section className="journeys ride-related section"><div className="wrap"><div className="section-head"><div><span className="eyebrow">Discover more</span><h2>Other cycling tours</h2></div><TextLink href={categoryUrl(t.categories[0])}>View all {type} tours</TextLink></div><div className="tour-grid">{related.map(x=><TourCard key={x.id} tour={summarize(x)}/>)}</div></div></section>
   <section className="expedition-end"><div className="wrap"><div><span className="ride-section-label"><span/> Made for your group</span><h2>Morocco awaits.</h2><p>Book this tour or let us design a private cycling adventure around your riding ambitions.</p></div><div className="expedition-end-actions"><ButtonLink href="#book" variant="btn-gold">Book this tour</ButtonLink><ButtonLink href={contactUrl({type:t.categories[0],destination:t.destination})} variant="btn-outline">Create a custom journey</ButtonLink></div></div></section>
   <div className="mobile-tour-bar"><div><small>Private cycling adventure</small><strong>{t.duration}</strong></div><a className="btn" href="#book">Booking ↗</a></div>
 </div>
}
