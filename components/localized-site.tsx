import { FooterAssociations } from "@/components/localized-associations";
import type {Metadata} from "next";
import type {ReactNode} from "react";
import Link from "@/components/no-prefetch-link";
import {notFound} from "next/navigation";
import {company,cyclingStyles,pic,whatsapp,categoryUrl} from "@/data/site";
import {localeCopy} from "@/data/locale-copy";
import {locales,localePath,translatedPaths,isTranslatedPath,languageAlternates,categoryIdForPath,categoryIds,tourIdForPath,destinationIdForPath,type TranslatedLocale} from "@/data/locales";
import {siteUrl} from "@/lib/seo";
import {Photo,Arrow} from "./ui";
import {SavedProvider} from "./saved-provider";
import {LocalizedHeader} from "./localized-header";
import {EnquiryForm} from "./enquiry-form";
import {FooterAtlasScene} from "./footer-atlas-scene";
import {BikePictogram} from "./bike-pictogram";
import {tourLocale} from "@/data/tour-locales";
import {destinationMetadata} from "@/data/destination-locales";
import {destinationHero} from "@/data/destination-editorial";
import {LocalizedDestinationIndex,LocalizedDestinationDetail} from "./localized-destinations";
import {destinationById,tourById} from "@/data/catalog";
import {guideLocale,localizedGuideAt} from "@/data/guide-locales";
import {LocalizedGuide} from "./localized-guide";
import {LocalizedTour} from "./localized-tour";
import {categoryLocale} from "@/data/category-locales";
import {categoryCollection} from "@/data/category-collections";
import {LocalizedCategory,LocalizedCategoryCards,LocalizedCollectionOverview} from "./localized-category";

const bikes=["mtb","e-mtb","gravel","road"] as const;
const regions=[{href:"/destinations/atlas-mountains",image:pic("atlas-mountains-bike-trip-from-marrakech")},{href:"/destinations/agafay-desert",image:pic("desert-agafay-morocco")},{href:"/destinations/atlantic-coast",image:pic("atlantic-coast-cycling-tour-morocco")}];
const openImage=pic("mountain-bike-morocco-hero");
const contactImage=pic("8-day-morocco-cycling-tour-atlas-mountains");
function LocalizedFooter({locale}:{locale:TranslatedLocale}){
 const {nav:c,home:h}=localeCopy(locale),cats=categoryLocale(locale).categories,contact=localePath(locale,"/contact");
 return <footer id="footer"><div className="footer-landscape"><FooterAtlasScene/><nav className="footer-ride-nav wrap" aria-label={c.tours}>{bikes.map((kind,i)=><Link className="footer-ride-link" href={localePath(locale,categoryUrl(kind))} key={kind}><BikePictogram kind={kind}/><span>{cats[kind].name}</span></Link>)}</nav></div>
  <div className="footer footer-premium"><div className="wrap"><div className="footer-grid localized-footer-grid">
   <div className="footer-brand-col"><Link className="brand" href={localePath(locale,"/")} aria-label={company.name}><Photo src={pic("logo-mountain-bike-morocco-footer")} alt={company.name}/></Link><h2>{c.footerTitle}</h2><p>{c.footerText}</p><Link href={contact} className="footer-plan-button">{c.contact}<Arrow/></Link></div>
   <nav className="footer-col" aria-label={c.tours}><h3>{c.tours}</h3><ul>{categoryIds.map(kind=><li key={kind}><Link href={localePath(locale,categoryUrl(kind))}>{cats[kind].name}</Link></li>)}<li><Link href={localePath(locale,"/cycling-trips")}>{c.browse}</Link></li></ul></nav>
   <nav className="footer-col" aria-label={c.destinations}><h3>{c.destinations}</h3><ul>{regions.map((r,i)=><li key={r.href}><Link href={localePath(locale,r.href)}>{h.regions[i][0]}</Link></li>)}<li><Link href={localePath(locale,"/destinations/imlil")}>{guideLocale(locale).ui.imlilGuide}</Link></li><li><Link href="/guides" hrefLang="en">{c.guides} <span className="mbm-en-tag">EN</span></Link></li><li><Link href="/journal" hrefLang="en">{c.journal} <span className="mbm-en-tag">EN</span></Link></li><li><Link href="/events" hrefLang="en">{c.events} <span className="mbm-en-tag">EN</span></Link></li></ul></nav>
   <div className="footer-col footer-contact-col"><h3>{c.contact}</h3><address className="footer-contact-details"><a href={"mailto:"+company.email}>{company.email}</a><a href={"tel:+"+company.whatsapp}>{company.phone}</a><a href={whatsapp()} target="_blank" rel="noopener noreferrer">{c.whatsapp} ↗</a><span>Centre Imlil, Asni 42152, Marrakech</span></address><Link className="footer-story-link" href="/about" hrefLang="en">{c.about} <span className="mbm-en-tag">EN</span></Link></div>
  </div><div className="copyright">© {new Date().getFullYear()} Mountain Bike Morocco. {c.rights}</div></div></div>
 </footer>;
}
export function LocalizedRootLayout({locale,children}:{locale:TranslatedLocale;children:ReactNode}){
 const info=locales.find(l=>l.id===locale)!,{nav}=localeCopy(locale);
 return <html lang={info.lang}><body><SavedProvider><a className="skip" href="#main">{nav.skip}</a><LocalizedHeader locale={locale} copy={nav}/><main id="main" tabIndex={-1}>{children}</main><FooterAssociations/><LocalizedFooter locale={locale}/></SavedProvider></body></html>;
}
export type LocalizedParams={params:Promise<{segments?:string[]}>};
export function localizedStaticParams(){return translatedPaths.map(path=>({segments:path.split("/").filter(Boolean)}))}
async function localizedPath({params}:LocalizedParams){
 const {segments=[]}=await params;const path="/"+segments.join("/");
 if(!isTranslatedPath(path))notFound();
 return path;
}
export async function localizedMetadata(locale:TranslatedLocale,props:LocalizedParams):Promise<Metadata>{
 const path=await localizedPath(props),tourId=tourIdForPath(path),copy=localeCopy(locale),collection=categoryLocale(locale),id=categoryIdForPath(path);
 const destinationId=destinationIdForPath(path),localDestination=path==="/destinations"||destinationId?destinationMetadata(locale,destinationId):undefined,originalDestination=destinationId?destinationById(destinationId):undefined;
 const localTour=tourId?tourLocale(locale).tours[tourId]:undefined;
 const sourceTour=tourId?tourById(tourId):undefined;
 const localGuide=localizedGuideAt(locale,path),guideUI=guideLocale(locale).ui;
 const c=(localGuide?{title:localGuide.title,seoTitle:guideUI.seoTitle,seoDescription:guideUI.seoDescription}:undefined)||localDestination|| (localTour?{title:localTour.title,seoDescription:localTour.intro}:path==="/" ? copy.home:path==="/contact"?copy.contact:id?collection.categories[id]:collection.overview);
 const heading="seoTitle" in c?c.seoTitle:c.title;
 const info=locales.find(l=>l.id===locale)!,url=siteUrl+localePath(locale,path),title=heading+" | Mountain Bike Morocco",image=siteUrl+(localGuide?localGuide.image.src:originalDestination?destinationHero(originalDestination):path==="/destinations"?pic("desert-agafay-morocco"):sourceTour?(sourceTour.hero||sourceTour.image):id?categoryCollection(id).cover:path==="/contact"?contactImage:openImage);
 return {metadataBase:new URL(siteUrl),title:{absolute:title},description:c.seoDescription,alternates:{canonical:url,languages:languageAlternates(path,siteUrl)},openGraph:{title,description:c.seoDescription,siteName:company.name,url,locale:info.og,alternateLocale:locales.filter(l=>l.id!==locale).map(l=>l.og),type:"website",images:[{url:image,alt:c.title}]},twitter:{card:"summary_large_image",title,description:c.seoDescription,images:[image]},icons:{icon:"/favicon.ico"}};
}
function LocalHero({locale,isContact=false}:{locale:TranslatedLocale;isContact?:boolean}){
 const {nav,home,contact}=localeCopy(locale),c=isContact?contact:home;
 return <section className="collection-cover localized-cover">
  <Photo className="collection-cover-photo" src={isContact?contactImage:openImage} alt="" priority sizes="100vw"/>
  <div className="wrap collection-cover-content"><nav className="collection-cover-crumbs" aria-label={nav.breadcrumb}><Link href={localePath(locale,"/")}>{nav.home}</Link>{isContact&&<><span aria-hidden="true">/</span><span aria-current="page">{nav.contact}</span></>}</nav>
   <div className="collection-cover-copy"><span className="collection-cover-kicker">{c.kicker}</span><h1>{c.title}</h1><p>{c.intro}</p><div className="collection-cover-actions"><Link className="collection-cover-button" href={isContact?"#enquiry":localePath(locale,"/contact")}>{nav.contact}<Arrow/></Link>{!isContact&&<a className="collection-cover-secondary" href="#collections">{nav.browse}<Arrow/></a>}</div></div>
  </div>
 </section>
}
function LocalHome({locale}:{locale:TranslatedLocale}){
 const {nav:c,home:h}=localeCopy(locale),contact=localePath(locale,"/contact");
 return <div className="brand-page local-edition">
  <LocalHero locale={locale}/>
  <section className="brand-section localized-collection" id="collections"><div className="wrap"><div className="localized-heading"><h2>{h.collectionsTitle}</h2><p>{h.collectionsIntro}</p><p className="localized-en-notice">{tourLocale(locale).ui.notice}</p></div>
   <LocalizedCategoryCards locale={locale}/>
  </div></section>
  <section className="brand-section localized-team"><div className="wrap brand-split"><Photo className="localized-team-photo" src={pic("group-cycling-tour-morocco")} alt={h.teamTitle} sizes="(max-width:760px) 100vw, 50vw"/><div><h2>{h.teamTitle}</h2><p>{h.teamText}</p><div className="localized-benefits">{h.benefits.map(([title,text])=><div key={title}><span aria-hidden="true">✓</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div><Link href={contact} className="brand-button gold">{c.contact}<Arrow/></Link></div></div></section>
  <section className="brand-section localized-destinations"><div className="wrap"><div className="localized-heading"><h2>{h.regionsTitle}</h2><p>{h.regionsIntro}</p></div><div className="localized-region-grid">{regions.map((r,i)=><Link className="localized-photo-card" key={r.href} href={localePath(locale,r.href)}><Photo src={r.image} alt={h.regions[i][0]}/><div><h3>{h.regions[i][0]}</h3><p>{h.regions[i][1]}</p><span className="localized-card-action">{c.browse}<Arrow/></span></div></Link>)}</div></div></section>
  <section className="brand-section localized-cta"><div className="wrap"><div><h2>{h.ctaTitle}</h2><p>{h.ctaText}</p></div><Link href={contact} className="brand-button gold">{c.contact}<Arrow/></Link></div></section>
 </div>
}
function LocalContact({locale}:{locale:TranslatedLocale}){
 const {nav:c,contact:d,form}=localeCopy(locale);
 return <div className="brand-page local-edition contact-editorial"><LocalHero locale={locale} isContact/>
  <section className="brand-section contact-main"><div className="wrap contact-editorial-grid">
   <div className="contact-information"><h2>{c.localTeam}</h2><p>{d.intro}</p><div className="localized-contact-details"><div><h3>{d.details[0]}</h3><a href={"tel:+"+company.whatsapp}>{company.phone}</a><a href={whatsapp()} target="_blank" rel="noopener noreferrer">{c.whatsapp} ↗</a></div><div><h3>{d.details[1]}</h3><a href={"mailto:"+company.email}>{company.email}</a></div><div><h3>{d.details[2]}</h3><address>Centre Imlil, Asni 42152, Marrakech</address></div></div><Photo className="localized-team-photo" src={pic("group-cycling-tour-morocco")} alt={c.localTeam}/></div>
   <div className="contact-form-panel" id="enquiry"><h2>{d.heading}</h2><p>{d.explanation}</p><EnquiryForm copy={form}/></div>
  </div></section>
  <section className="brand-section contact-next"><div className="wrap"><div className="localized-heading"><h2>{d.stepsTitle}</h2></div><div className="contact-next-grid">{d.steps.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  <section className="brand-section contact-questions"><div className="wrap brand-split"><div><h2>{d.questionsTitle}</h2><Link className="brand-text-link" href={localePath(locale,"/cycling-trips")}>{d.cta}<Arrow/></Link></div><div className="brand-faq">{d.questions.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
 </div>;
}
export async function LocalizedPage({locale,params}:{locale:TranslatedLocale;params:LocalizedParams["params"]}){
 const path=await localizedPath({params});
 if(path==="/")return <LocalHome locale={locale}/>;
 if(path==="/contact")return <LocalContact locale={locale}/>;
 if(path==="/destinations")return <LocalizedDestinationIndex locale={locale}/>;
 const localGuide=localizedGuideAt(locale,path);if(localGuide)return <LocalizedGuide locale={locale} record={localGuide}/>;
 const destinationId=destinationIdForPath(path);if(destinationId)return <LocalizedDestinationDetail locale={locale} id={destinationId}/>;
 if(path==="/cycling-trips")return <LocalizedCollectionOverview locale={locale}/>;
 const tourId=tourIdForPath(path);if(tourId)return <LocalizedTour locale={locale} id={tourId}/>;
 const id=categoryIdForPath(path);if(!id)notFound();
 return <LocalizedCategory locale={locale} id={id}/>;
}
