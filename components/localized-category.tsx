import Link from "@/components/no-prefetch-link";
import {categoryCollection} from "@/data/category-collections";
import {categoryLocale,type LocalizedCatalogueCopy,type LocalizedCategoryId} from "@/data/category-locales";
import {categoryIds,locales,localePath,type TranslatedLocale} from "@/data/locales";
import {localTourCards,tourLocale} from "@/data/tour-locales";
import {localeCopy} from "@/data/locale-copy";
import {tourSummaries} from "@/data/catalog";
import {riderReviews,tripadvisorUrl} from "@/data/home";
import {categoryUrl,pic,whatsapp} from "@/data/site";
import {Photo,Arrow} from "./ui";
import {CollectionHero} from "./collection-hero";
import {TourCatalogue} from "./tour-catalogue";
import "@/app/(english)/cycling-trips/[category]/category-editorial.css";

function Icon({name}:{name:"compass"|"route"|"bike"|"check"}){
 return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{name==="compass"?<><circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2 5.2-5.2 2 2-5.2z"/></>:name==="route"?<><circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h9a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h9"/></>:name==="bike"?<><circle cx="5.5" cy="17" r="4"/><circle cx="18.5" cy="17" r="4"/><path d="m5.5 17 5-9 4 9h-9m9 0 3.5-12H15M9 8h4"/></>:<path d="m5 12 4 4 10-10"/>}</svg>;
}
export function catalogueCopy(locale:TranslatedLocale):LocalizedCatalogueCopy{
 const {ui,categories}=categoryLocale(locale);
 return {ui,tours:localTourCards(locale),styles:Object.fromEntries(categoryIds.map(id=>[id,categories[id].name])),overviewHref:localePath(locale,"/cycling-trips"),lang:locales.find(l=>l.id===locale)!.lang};
}
export function LocalizedCategoryLinks({locale,current}:{locale:TranslatedLocale;current?:LocalizedCategoryId}){
 const {ui,categories}=categoryLocale(locale);
 return <nav className="category-links" aria-label={ui.collections}>
  {categoryIds.map(id=><Link key={id} href={localePath(locale,categoryUrl(id))} aria-current={current===id?"page":undefined}>{categories[id].name}</Link>)}
 </nav>;
}
export function LocalizedCategoryCards({locale}:{locale:TranslatedLocale}){
 const {ui,categories}=categoryLocale(locale);
 return <div className="localized-discipline-grid">{categoryIds.map(id=>{
  const c=categories[id],model=categoryCollection(id);
  return <Link className="localized-photo-card" href={localePath(locale,categoryUrl(id))} key={id}><Photo src={model.image} alt={c.name} sizes="(max-width:700px) 48vw,32vw"/><div><h3>{c.name}</h3><p>{c.headline}</p><span className="localized-card-action">{ui.explore}<Arrow/></span></div></Link>;
 })}</div>;
}
function LocalizedCta({locale}:{locale:TranslatedLocale}){
 const {ui}=categoryLocale(locale),{home}=localeCopy(locale);
 return <section className="brand-section localized-cta"><div className="wrap"><div><h2>{home.ctaTitle}</h2><p>{home.ctaText}</p></div><Link href={localePath(locale,"/contact")} className="brand-button gold">{ui.plan}<Arrow/></Link></div></section>;
}
export function LocalizedCollectionOverview({locale}:{locale:TranslatedLocale}){
 const {ui,overview:o}=categoryLocale(locale),{nav,home}=localeCopy(locale);
 const contact=localePath(locale,"/contact"),homeCrumb={href:localePath(locale,"/"),label:nav.home};
 return <div className="brand-page local-edition category-editorial category-local-edition">
  <CollectionHero image={pic("mountain-bike-morocco-hero")} title={o.title} description={o.intro} eyebrow={ui.eyebrow} homeCrumb={homeCrumb} breadcrumbLabel={nav.breadcrumb} factsLabel={ui.atGlance} crumbs={[{label:nav.tours}]} facts={[{label:ui.collectionCount,value:ui.journeys.replace("{n}",String(tourSummaries.length))},{label:ui.style,value:"MTB · E-MTB · Gravel · "+categoryLocale(locale).categories.road.name},{label:ui.planning,value:ui.private}]} action={{href:"#collections",label:ui.exploreCollections}} secondary={{href:contact,label:ui.plan}}/>
  <section className="category-section category-intro"><div className="wrap category-intro-grid"><div className="category-intro-copy"><h2>{o.headline}</h2><p>{o.paragraph1}</p><p>{o.paragraph2}</p><Link href={contact} className="category-text-link">{ui.talk} <Arrow/></Link></div><div className="category-intro-photos"><div className="category-photo-primary"><Photo src={pic("atlas-valley-cycling-morocco")} alt={o.headline}/></div><div className="category-photo-secondary"><Photo src={pic("group-cycling-tour-morocco")} alt={home.teamTitle}/></div></div></div></section>
  <section id="collections" className="brand-section localized-collection"><div className="wrap"><div className="localized-heading"><h2>{ui.allCollections}</h2><p>{home.collectionsIntro}</p></div><LocalizedCategoryCards locale={locale}/></div></section>
  <section className="category-section category-collection" id="journeys"><div className="wrap"><div className="category-heading"><h2>{ui.collectionKicker}</h2><p className="localized-en-notice">{tourLocale(locale).ui.notice}</p></div></div><TourCatalogue tours={tourSummaries} collection collectionStyles copy={catalogueCopy(locale)}/></section>
  <LocalizedCta locale={locale}/>
 </div>;
}
export function LocalizedCategory({locale,id}:{locale:TranslatedLocale;id:LocalizedCategoryId}){
 const {ui,categories,reviews}=categoryLocale(locale),{nav,home}=localeCopy(locale),c=categories[id],m=categoryCollection(id);
 const enquiry=localePath(locale,"/contact"),overview=localePath(locale,"/cycling-trips"),review=riderReviews[m.content.review]||riderReviews[0],r=reviews[m.content.review]||reviews[0];
 const info=locales.find(l=>l.id===locale)!;
 const monthNames=["January","February","March","April","May","June","July","August","September","October","November","December"],[month,year]=review.date.split(" ");
 const date=new Intl.DateTimeFormat(info.lang,{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(Date.UTC(Number(year),Math.max(0,monthNames.indexOf(month)),1)));
 const wa=whatsapp("Hello Mountain Bike Morocco, I am interested in "+c.title+".");
 const steps=[{title:ui.step1Title,text:ui.step1Text,icon:"compass"},{title:ui.step2Title,text:ui.step2Text,icon:"route"},{title:ui.step3Title,text:ui.step3Text,icon:"bike"}] as const;
 return <div className="category-editorial local-edition brand-page category-local-edition">
  <CollectionHero image={m.cover} title={c.title} description={c.intro} eyebrow={ui.eyebrow} homeCrumb={{label:nav.home,href:localePath(locale,"/")}} breadcrumbLabel={nav.breadcrumb} factsLabel={ui.atGlance} crumbs={[{label:nav.tours,href:overview},{label:c.name}]} facts={[{label:ui.collectionCount,value:ui.journeys.replace("{n}",String(m.tours.length))},{label:ui.riding,value:c.highlights[0]},{label:ui.planning,value:c.highlights[2]}]} action={{href:"#journeys",label:ui.explore}} secondary={{href:enquiry,label:ui.plan}}/>
  <section className="category-section category-intro"><div className="wrap"><div className="category-intro-grid">
   <div className="category-intro-copy"><div className="category-kicker">{ui.experience}</div><h2>{c.headline}</h2><p>{c.intro}</p><ul className="category-checklist">{c.highlights.map(text=><li key={text}><Icon name="check"/>{text}</li>)}</ul><div className="category-actions"><a className="category-button" href="#journeys">{ui.explore} <span aria-hidden="true">↓</span></a><Link className="category-text-link" href={enquiry}>{ui.plan} <Arrow/></Link></div></div>
   <div className="category-intro-photos"><div className="category-photo-primary"><Photo src={m.introImage} alt={c.title} sizes="(max-width:760px) 90vw,45vw"/></div><div className="category-photo-secondary"><Photo src={pic(m.content.pair)} alt="" sizes="(max-width:760px) 43vw,25vw"/></div></div>
  </div></div></section>
  <section className="category-section category-experiences"><div className="wrap"><div className="category-heading"><span className="category-kicker">{ui.rhythm}</span><h2>{ui.starts}</h2><p>{ui.differences}</p></div><div className="category-experience-grid">{c.experiences.map((item,i)=><article className="category-experience" key={item.title}><Photo src={pic(m.content.experiences[i].image)} alt={item.title} sizes="(max-width:600px) 90vw,(max-width:1000px) 45vw,31vw"/><div className="category-experience-copy"><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></div></section>
  <section className="category-section category-collection" id="journeys"><div className="wrap"><div className="category-heading"><span className="category-kicker">{ui.collectionKicker}</span><h2>{c.collectionTitle}</h2><p>{c.collectionDescription}</p><p className="localized-en-notice">{tourLocale(locale).ui.notice}</p></div></div>
   <TourCatalogue tours={m.tours} collection collectionStyles={m.regional} copy={catalogueCopy(locale)}/>
   <div className="wrap"><aside className="category-bespoke"><div><h3>{ui.bespokeTitle}</h3><p>{ui.bespokeText}</p><div className="category-tags"><span>{ui.yourDates}</span><span>{ui.yourPace}</span><span>{ui.yourRoute}</span></div></div><Link href={enquiry} className="category-button">{ui.bespokeAction} <Arrow/></Link></aside></div>
  </section>
  <section className="category-section category-planning"><div className="wrap"><div className="category-planning-grid"><div><span className="category-kicker">{ui.designed}</span><h2>{ui.knowledge}<br/><em>{ui.personal}</em></h2><p>{c.planning}</p><Link href={enquiry} className="category-text-link">{ui.talk} <Arrow/></Link></div><div className="category-planning-photos"><Photo src={pic(m.content.planningImages[0])} alt={c.title} sizes="(max-width:760px) 55vw,28vw"/><Photo src={pic(m.content.planningImages[1])} alt="" sizes="(max-width:760px) 40vw,21vw"/></div></div><div className="category-process"><h3>{ui.processTitle}</h3><div className="category-process-grid">{steps.map(s=><article key={s.title}><span className="category-process-icon"><Icon name={s.icon}/></span><h4>{s.title}</h4><p>{s.text}</p></article>)}</div></div><div className="category-center-action"><Link className="category-button" href={enquiry}>{ui.startPlanning}<Arrow/></Link></div></div></section>
  <section className="category-section category-private"><div className="wrap category-private-grid"><div className="category-private-photos"><Photo src={pic("group-cycling-tour-morocco")} alt={home.teamTitle} sizes="(max-width:760px) 56vw,27vw"/><Photo src={pic("lunch-spot-cycling-morocco")} alt="" sizes="(max-width:760px) 38vw,20vw"/></div><div><span className="category-kicker">{ui.private}</span><h2>{ui.better}<br/><em>{ui.terms}</em></h2><p>{ui.privateText}</p><div className="category-tags">{[ui.friends,ui.couples,ui.families,ui.solo].map(t=><span key={t}>{t}</span>)}</div><Link href={wa} target="_blank" rel="noopener noreferrer" className="category-light-link">{ui.availability} <Arrow/></Link></div></div></section>
  <section className="category-section category-team"><div className="wrap category-team-grid"><div><span className="category-kicker">{ui.hosts}</span><h2>{ui.teamFirst}<br/><em>{ui.teamSecond}</em></h2><p>{ui.teamText}</p><Link className="category-text-link" href="/about" hrefLang="en">{ui.meet} <span className="mbm-en-tag">EN</span><Arrow/></Link><article className="category-review"><span className="category-review-source">{ui.reviewSource}</span><h3>{r.title}</h3><p>{r.summary}</p><div className="category-review-footer"><div><strong>{review.name}</strong><span>{ui.travelled} {date}</span></div><a href={tripadvisorUrl} target="_blank" rel="noopener noreferrer">{ui.readReviews} <Arrow/></a></div></article></div><Photo src={pic("morocco-group-cycling-adventure")} alt={home.teamTitle} className="category-team-photo" sizes="(max-width:760px) 90vw,40vw"/></div></section>
  <section className="category-section"><div className="wrap"><div className="category-heading"><h2>{ui.exploreCollections}</h2></div><LocalizedCategoryLinks locale={locale} current={id}/></div></section>
 </div>;
}
