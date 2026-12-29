import Link from "next/link";
import {notFound} from "next/navigation";
import {tours,tourById,summarize} from "@/data/catalog";
import {type TranslatedLocale,localePath} from "@/data/locales";
import {tourLocale,type LocalizedTourId} from "@/data/tour-locales";
import {localeCopy} from "@/data/locale-copy";
import {categoryLocale,type LocalizedCategoryId} from "@/data/category-locales";
import {tourMetrics,stageMetrics,formatRange,formatNumber,difficultyLabel} from "@/data/tour-metrics";
import {company,categoryUrl,whatsapp} from "@/data/site";
import {ridePhotos} from "@/data/tour-photos";
import {Photo,Arrow} from "./ui";
import {TourBikeIdentity,bikeKindForTour} from "./bike-pictogram";
import {TourSectionNav} from "./tour-section-nav";
import {RouteOverview} from "./route-overview";
import {StageMapLink} from "./stage-map-link";
import {TourGallery} from "./tour-gallery";
import {InclusionPanels} from "./inclusion-tabs";
import {EnquiryForm} from "./enquiry-form";
import {SaveButton} from "./saved-provider";
import {PremiumTourCard} from "./premium-tour-card";
import {catalogueCopy} from "./localized-category";
import geography from "@/data/route-geography.json";

export function LocalizedTour({locale,id}:{locale:TranslatedLocale;id:LocalizedTourId}){
 const t=tourById(id);if(!t)notFound();
 const {ui:u,tours:translated}=tourLocale(locale),c=translated[id],{nav,form}=localeCopy(locale);
 const {ui:labels,categories}=categoryLocale(locale),kind=t.categories[0] as LocalizedCategoryId,type=categories[kind].name;
 const level=difficultyLabel(t.difficulty),difficulty=({"Intermediate–advanced":labels.difficultyInterAdvanced,"Easy–moderate":labels.difficultyEasyModerate,"Moderate–hard":labels.difficultyModerateHard,Challenging:labels.difficultyChallenging} as Record<string,string>)[level]||labels.difficultyUnknown;
 const terrain=({mtb:labels.terrainMtb,"e-mtb":labels.terrainEmtb,gravel:labels.terrainGravel,road:labels.terrainRoad} as Record<string,string>)[kind];
 const originalDays=t.days||[],days=originalDays.map((d,i)=>({...d,day:u.day+" "+(i+1),title:c.days[i].title,description:c.days[i].description,activities:[]}));
 const metrics=tourMetrics(t),photos=ridePhotos(t,tours),duration=days.length+" "+labels.days.toLocaleLowerCase()+(c.nights?" / "+c.nights:"");
 const mapped=(geography.routes as Record<string,{stage:number;ids:string[]}[]>)[id]||[];
 const wa=whatsapp(c.title),categoryHref=localePath(locale,categoryUrl(kind)),contactHref=localePath(locale,"/contact");
 const sections=[{id:"overview",name:u.overview},{id:"itinerary",name:u.itinerary},{id:"route",name:u.route},{id:"inclusions",name:u.services},{id:"good-to-know",name:u.level},{id:"faq",name:u.faq},{id:"book",name:u.booking}];
 const facts=[{label:u.duration,value:duration},{label:labels.distance,value:formatRange(metrics.distance,"km")},{label:u.elevation,value:formatRange(metrics.ascent,"m","+")},{label:u.level,value:difficulty},{label:labels.high,value:metrics.highPoint!==undefined?formatNumber(metrics.highPoint)+" m":"—"},{label:u.ridingDays,value:String(originalDays.filter(d=>(stageMetrics(d).distance?.max||0)>0).length)}];
 const included=t.included?.length?[u.planning,u.guide,u.accommodation+(c.nights?" · "+c.nights:""),u.meals,u.rental,...(kind==="e-mtb"?[u.battery]:[]),u.support,...(kind!=="e-mtb"?[u.luggage]:[]),u.assistance]:[];
 const excluded=kind==="road"?[u.flights,u.insurance,u.excludeRental,u.food]:[u.flights,u.insurance,u.excludeRental,u.food,u.personal,u.extras];
 const related=tours.filter(x=>x.id!==id&&x.categories.includes(kind)).slice(0,3);
 return <div className="tour-page tour-v4 tour-v5 tour-v6 tour-v7 tour-v8 local-edition localized-tour-page">
  <section className="expedition-hero"><div className="expedition-cover-art"><Photo src={photos[0]?.src||t.hero||t.image} alt={c.title} priority sizes="100vw"/></div><div className="wrap expedition-hero-content">
   <div className="expedition-breadcrumb"><Link href={localePath(locale,"/")}>{nav.home}</Link><span aria-hidden="true">/</span><Link href={localePath(locale,"/cycling-trips")}>{nav.tours}</Link><span aria-hidden="true">/</span><Link href={categoryHref}>{type}</Link></div>
   <div className="expedition-cover"><div className="expedition-title-block"><TourBikeIdentity tour={{...t,destination:u.destination}} type={type}/><h1 className="tour-hero-title">{c.title}</h1><p>{c.intro}</p><p className="expedition-ride-note">{terrain} · {u.private}</p><div className="expedition-cover-actions"><a href="#book" className="btn btn-gold">{u.booking}<Arrow/></a><a href={wa} className="expedition-cover-contact" target="_blank" rel="noopener noreferrer">{nav.localTeam}<Arrow/></a></div></div></div>
   <dl className="expedition-facts" aria-label={u.overview}>{facts.map(f=><div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl></div></section>
  <TourSectionNav sections={sections} label={u.overview} booking={u.booking}/>
  <div className="wrap detail-layout tour-detail-layout ride-detail-layout"><div className="detail-content tour-main-column">
   <section id="overview" className="tour-section expedition-overview"><h2>{u.overview}</h2><div className="expedition-story"><p>{c.intro}</p><p>{c.level}</p></div><div className="expedition-region"><span className="expedition-region-pin" aria-hidden="true">⌖</span><div><strong>{u.destination}</strong></div><a href="#route">{u.route}<Arrow/></a></div><p className="ride-muted">{u.indicative}</p></section>
   <section id="itinerary" className="tour-section"><h2>{u.itinerary}</h2><p className="ride-muted">{u.indicative}</p><ol className="stage-timeline" aria-label={u.itinerary}>{days.map((d,i)=>{const m=stageMetrics(originalDays[i]);return <li className="timeline-stage" key={i}><span className="timeline-stage-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><article className="timeline-stage-card"><span className="timeline-stage-kicker">{d.day}</span><h3>{d.title}</h3><div className="timeline-stage-metrics"><span>{m.distance?.max===0?u.noRide:formatRange(m.distance,"km")}</span>{m.ascent&&m.ascent.max>0&&<span>{formatRange(m.ascent,"m","+")}</span>}{m.highPoint!==undefined&&<span>{labels.high}: {formatNumber(m.highPoint)} m</span>}</div><p className="timeline-stage-description">{d.description}</p>{mapped.some(s=>s.stage===i&&s.ids.length>0)&&<StageMapLink stage={i} title={d.title} label={u.stageMap}/>}</article></li>})}</ol></section>
   <section id="route" className="tour-section"><p className="ride-muted">{u.mapEnglish}</p><RouteOverview tourId={t.id} name={c.title} destination={t.destination} days={days} metrics={metrics} routeMap={t.routeMap} copy={u}/></section>
   <section id="photos" className="tour-section ride-photos-section"><h2>{u.photos}</h2><TourGallery photos={photos} title={c.title} copy={u}/></section>
   <section id="inclusions" className="tour-section"><h2>{u.services}</h2><InclusionPanels included={included} excluded={excluded} copy={u}/><p className="ride-muted inclusion-confirmation">{u.confirmation}</p></section>
   <section id="good-to-know" className="tour-section"><h2>{u.level}</h2><div className="expedition-difficulty"><div className="expedition-difficulty-level"><small>{u.level}</small><strong>{difficulty}</strong><span>{type}</span></div><div><p>{c.level}</p><p>{terrain}</p><p>{u.a2}</p></div></div></section>
   <section id="faq" className="tour-section"><h2>{u.faq}</h2><div className="faq ride-faq">{[[u.q1,u.a1],[u.q2,u.a2]].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
   <section className="tour-section expedition-booking-prompt"><div><h2>{u.private}</h2><p>{u.bookingIntro}</p></div><a className="btn btn-gold" href="#book">{u.booking}<Arrow/></a></section>
  </div><aside id="book" className="tour-aside ride-booking-aside"><div className="ride-booking-card"><div className="ride-booking-heading"><span className="ride-section-label"><span/>{u.private}</span><h2>{u.booking}</h2><p>{u.bookingIntro}</p></div><div className="ride-booking-tour"><Photo src={t.image} alt={c.title}/><div><strong>{c.title}</strong><span>{duration} · {type}</span></div></div><EnquiryForm compact copy={form} defaults={{tour:t.name,style:bikeKindForTour(t),destination:u.destination}}/><div className="ride-booking-save"><SaveButton id={id} name={c.title} detail labels={{save:labels.save,remove:labels.remove}}/></div></div><div className="ride-booking-help"><div><strong>{nav.localTeam}</strong></div><a href={wa} target="_blank" rel="noopener noreferrer">{company.phone} <Arrow/></a></div></aside></div>
  <section className="journeys ride-related section"><div className="wrap"><div className="section-head"><div><h2>{u.related}</h2><p className="ride-muted">{u.notice}</p></div><Link href={categoryHref}>{u.more}<Arrow/></Link></div><div className="tour-grid">{related.map(x=><PremiumTourCard key={x.id} tour={summarize(x)} copy={catalogueCopy(locale)}/>)}</div></div></section>
  <section className="expedition-end"><div className="wrap"><div><h2>{u.private}</h2><p>{u.bookingIntro}</p></div><div className="expedition-end-actions"><a className="btn btn-gold" href="#book">{u.booking}</a><Link className="btn btn-outline" href={contactHref}>{nav.contact}</Link></div></div></section>
  <div className="mobile-tour-bar"><div><small>{u.private}</small><strong>{duration}</strong></div><a className="btn" href="#book">{u.booking} ↗</a></div>
 </div>;
}
