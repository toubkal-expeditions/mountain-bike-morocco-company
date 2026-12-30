import Link from "@/components/no-prefetch-link";
import {Photo,Arrow} from "./ui";
import {CollectionHero} from "./collection-hero";
import {CollectionIntroduction} from "./collection-introduction";
import {PremiumTourCard} from "./premium-tour-card";
import {catalogueCopy} from "./localized-category";
import {cyclingStyles,contactUrl,destinationUrl,categoryUrl,pic,whatsapp} from "@/data/site";
import {destinationEditorial,destinationHero,destinationTours} from "@/data/destination-editorial";
import {destinations,tourSummaries} from "@/data/catalog";
import {categoryLocale,type LocalizedCategoryId} from "@/data/category-locales";
import {localeCopy} from "@/data/locale-copy";
import {guideLocale} from "@/data/guide-locales";
import {destinationLocale,type DestinationId} from "@/data/destination-locales";
import {isTranslatedPath,localePath,type TranslatedLocale} from "@/data/locales";
import type {Destination} from "@/data/types";

function localLink(locale:TranslatedLocale,href:string){const [path,...query]=href.split("?");return (isTranslatedPath(path)?localePath(locale,path):path)+(query.length?"?"+query.join("?"):"")}
function Tile({locale,d}:{locale:TranslatedLocale;d:Destination}){
 const {ui,destinations:copy}=destinationLocale(locale),c=copy[d.id as DestinationId];
 return <Link href={localePath(locale,destinationUrl(d.id))} className="destination-tile"><div className="destination-tile-photo"><Photo src={destinationHero(d)} alt="" sizes="(max-width:600px) 92vw, (max-width:1000px) 45vw, 32vw"/></div><div className="destination-tile-copy"><span className="destination-kicker">{c.tag}</span><h3>{c.name}</h3><p>{c.short}</p><span className="destination-text-link">{ui.exploreDestination} <Arrow/></span></div></Link>;
}
function Heading({kicker,title,description}:{kicker:string;title:string;description?:string}){return <div className="destination-heading"><span className="destination-kicker">{kicker}</span><h2>{title}</h2>{description&&<p>{description}</p>}</div>}
function End({locale,destination}:{locale:TranslatedLocale;destination?:string}){
 const {ui}=destinationLocale(locale),url=localLink(locale,contactUrl(destination?{destination}:undefined));
 return <section className="destination-section destination-end"><div className="wrap destination-end-grid"><div><span className="destination-kicker">{ui.designed}</span><h2>{ui.endTitle}</h2><p>{destination?ui.endRegionText.replace("{name}",destination):ui.endText}</p></div><div className="destination-end-actions"><Link href={url} className="destination-button gold">{ui.privateJourney} <Arrow/></Link><a className="destination-light-link" href={whatsapp(destination||"")} target="_blank" rel="noopener noreferrer">{ui.whatsapp} <Arrow/></a></div></div></section>;
}
export function LocalizedDestinationIndex({locale}:{locale:TranslatedLocale}){
 const {ui}=destinationLocale(locale),{nav}=localeCopy(locale),homeCrumb={label:nav.home,href:localePath(locale,"/")};
 return <div className="destination-editorial local-edition localized-destination-index">
  <CollectionHero homeCrumb={homeCrumb} breadcrumbLabel={nav.breadcrumb} factsLabel={ui.regions} image={pic("desert-agafay-morocco")} title={ui.indexTitle} description={ui.indexDescription} facts={[{label:ui.regions,value:ui.regionCount.replace("{n}",String(destinations.length))},{label:ui.landscapes,value:ui.landscapeValue},{label:ui.rideOptions,value:ui.rideValue}]} eyebrow={ui.eyebrow} crumbs={[{label:nav.destinations}]} action={{href:"#regions",label:ui.explore}} secondary={{href:localePath(locale,"/contact"),label:ui.plan}}/>
  <CollectionIntroduction id="where-to-cycle-in-morocco" heading={ui.indexHeading} lead={ui.indexLead} paragraphs={[ui.indexP1,ui.indexP2]} image={pic("toubkal-imlil-enduro-mtb-expedition")} imageAlt={ui.indexImageAlt} imageCaption={ui.indexCaption} relatedLabel={ui.relatedCollections} links={[{href:localePath(locale,"/cycling-trips/from-marrakech"),label:ui.marrakechLink},{href:localePath(locale,"/cycling-trips/high-atlas"),label:ui.atlasLink},{href:localePath(locale,"/destinations/imlil"),label:guideLocale(locale).ui.imlilGuide},{href:localLink(locale,"/guides"),label:nav.guides+(isTranslatedPath("/guides")?"":" (EN)")} ]}/>
  <section className="destination-section destination-regions" id="regions"><div className="wrap"><Heading kicker={ui.contrasts} title={ui.eight} description={ui.indexGridDescription}/><div className="destination-grid">{destinations.map(d=><Tile key={d.id} locale={locale} d={d}/>)}</div></div></section>
  <section className="destination-section destination-approach"><div className="wrap destination-split"><div><span className="destination-kicker">{ui.localKnowledge}</span><h2>{ui.approachHeading}</h2><p>{ui.approachText}</p><Link className="destination-text-link" href={localePath(locale,"/cycling-trips")}>{ui.allTours} <Arrow/></Link></div><div className="destination-split-photo"><Photo src={pic("8-day-morocco-cycling-tour-atlas-mountains")} alt={ui.approachImageAlt} sizes="(max-width:760px) 92vw, 45vw"/></div></div></section>
  <End locale={locale}/>
 </div>;
}
export function LocalizedDestinationDetail({locale,id}:{locale:TranslatedLocale;id:DestinationId}){
 const d=destinations.find(x=>x.id===id)!;
 const {ui,destinations:copy}=destinationLocale(locale),c=copy[id],{nav}=localeCopy(locale),e=destinationEditorial(d);
 const regional=destinationTours(d,tourSummaries).slice(0,6),other=destinations.filter(x=>x.id!==id),styleCopy=categoryLocale(locale).categories;
 const enquiry=localLink(locale,contactUrl({destination:c.name})),catCopy=catalogueCopy(locale);
 return <div className="destination-editorial local-edition localized-destination-detail">
  <CollectionHero homeCrumb={{label:nav.home,href:localePath(locale,"/")}} breadcrumbLabel={nav.breadcrumb} factsLabel={ui.regionalFocus} image={destinationHero(d)} title={c.name} description={c.short} facts={c.features.map((value,i)=>({label:[ui.landscape,ui.ridingExperience,ui.regionalFocus][i],value}))} eyebrow={ui.cyclingMorocco+" · "+c.tag.toLocaleLowerCase()} crumbs={[{label:nav.destinations,href:localePath(locale,"/destinations")},{label:c.name}]} action={{href:regional.length?"#regional-tours":"#riding-styles",label:regional.length?ui.journeys:ui.chooseRide}} secondary={{href:enquiry,label:ui.privateJourney}}/>
  <section className="destination-section destination-introduction"><div className="wrap"><div className="destination-split"><div className="destination-split-photo"><Photo src={d.image===destinationHero(d)?pic(e.photo):d.image} alt={ui.regionImageAlt+" — "+c.name} sizes="(max-width:760px) 92vw, 45vw"/></div><div><span className="destination-kicker">{c.tag}</span><h2>{c.headline}</h2><p>{c.description}</p><p>{c.overview[1]}</p><Link className="destination-text-link" href={enquiry}>{ui.planRegion} <Arrow/></Link>{id==="imlil-toubkal"&&<p><Link className="destination-text-link" href={localePath(locale,"/destinations/imlil")}>{guideLocale(locale).ui.imlilGuide} <Arrow/></Link></p>}</div></div><ul className="destination-features">{c.features.map(f=><li key={f}><span aria-hidden="true">✓</span>{f}</li>)}</ul></div></section>
  {!!regional.length&&<section className="destination-section destination-journeys" id="regional-tours"><div className="wrap"><Heading kicker={ui.nextAdventure} title={ui.regionJourneys.replace("{name}",c.name)} description={ui.regionJourneysDescription}/><div className="tour-grid">{regional.map(t=><PremiumTourCard key={t.id} tour={t} copy={catCopy}/>)}</div><div className="destination-center"><Link href={enquiry} className="destination-button">{ui.custom} <Arrow/></Link></div></div></section>}
  <section className="destination-section destination-rides" id="riding-styles"><div className="wrap"><Heading kicker={ui.chooseStyle} title={ui.findRide} description={ui.stylesIntro}/><div className="destination-style-grid">{cyclingStyles.slice(0,4).map((s,i)=>{const name=styleCopy[s.id as LocalizedCategoryId].name;return <article key={s.id} className="destination-style"><Link href={localePath(locale,categoryUrl(s.id))} className="destination-style-image"><Photo src={s.image} alt="" sizes="(max-width:600px) 45vw, 24vw"/><h3>{name}</h3></Link><div><p>{[ui.mtbDescription,ui.emtbDescription,ui.gravelDescription,ui.roadDescription][i]}</p><Link className="destination-text-link" href={localLink(locale,contactUrl({type:s.id,destination:c.name}))}>{ui.inquire.replace("{style}",name)} <Arrow/></Link></div></article>})}</div></div></section>
  <section className="destination-section destination-planning"><div className="wrap destination-split"><div><span className="destination-kicker">{ui.goodToKnow}</span><h2>{ui.planningTitle}</h2>{c.overview.slice(2).map((p,i)=><p key={i}>{p}</p>)}<Link href={enquiry} className="destination-button">{ui.discussRoute} <Arrow/></Link></div><div className="destination-split-photo"><Photo src={d.id==="imlil-toubkal"?pic("toubkal-adventure-cycling"):d.id==="sahara-desert"?pic("desert-cycling-expeditions"):pic(e.photo)} alt={ui.planningImageAlt+" — "+c.name} sizes="(max-width:760px) 92vw, 45vw"/></div></div></section>
  <section className="destination-section destination-more"><div className="wrap"><div className="destination-more-heading"><Heading kicker={ui.moreMorocco} title={ui.moreDestinations}/><Link href={localePath(locale,"/destinations")} className="destination-text-link">{ui.allDestinations} <Arrow/></Link></div><div className="destination-mini-grid">{other.map(x=><Link href={localePath(locale,destinationUrl(x.id))} key={x.id} className="destination-mini"><Photo src={x.image} alt="" sizes="(max-width:600px) 22vw, 12vw"/><h3>{copy[x.id as DestinationId].name}</h3></Link>)}</div></div></section>
  <End locale={locale} destination={c.name}/>
 </div>;
}
