import Link from "@/components/no-prefetch-link";
import {journal} from "@/data/catalog";
import {articlePath} from "@/data/content-links";
import {EditorialCatalogue} from "@/components/editorial-catalogue";
import {CollectionHero} from "@/components/collection-hero";
import {BrandHeading,BrandButton,BrandClosing,BrandIcon} from "@/components/brand-editorial";
import {Photo,Arrow} from "@/components/ui";
import {pic,cyclingStyles,categoryUrl} from "@/data/site";
import {pageMetadata} from "@/lib/seo";
import journalMetadata from "@/data/journal-metadata.json";
import "@/app/brand-editorial.css";
export const metadata=pageMetadata("Cycling Journal | Guides & Riding Inspiration","Discover guides, practical cycling advice, inspiring destinations and travel planning articles for mountain bike, E-MTB, gravel and road cycling in Morocco.","/journal",pic("gravel-bike-adventure-morocco-tour"));
export default function Journal(){
 const featured=journal.find(a=>a.source.endsWith("/complete-high-atlas-mountains-cycling-guide"))||journal[0];
 const info=(journalMetadata as Record<string,{topic:string;minutes:number}>)[featured.source.split("/").pop()||""];
 return <div className="brand-page journal-editorial">
  <CollectionHero image={pic("gravel-bike-adventure-morocco-tour")} title="Stories from the saddle." description="Cycling inspiration, practical advice and local knowledge for your next journey through Morocco." facts={[{label:"The collection",value:journal.length+" articles and guides"},{label:"Topics",value:"Routes, equipment & travel planning"},{label:"Perspective",value:"Local cycling knowledge"}]} eyebrow="The Mountain Bike Morocco Journal" crumbs={[{label:"Journal"}]} action={{href:"#all-articles",label:"Explore the journal"}} secondary={{href:"/cycling-trips",label:"Browse cycling tours"}}/>
  <section className="brand-section journal-feature"><div className="wrap"><BrandHeading kicker="From the field" title={<>Good rides begin <em>with a little knowledge.</em></>} description="Explore our guides on cycling disciplines, spectacular destinations and the practical details of planning a trip." center/><div className="journal-feature-card"><Link className="journal-feature-image" href={articlePath(featured)} aria-label={"Read "+featured.name}><Photo src={featured.image} alt="" sizes="(max-width:760px) 92vw, 55vw"/></Link><div><span className="brand-kicker">Featured guide</span><span className="journal-feature-meta">{info?.topic||"Cycling guide"}{info&&<> <span aria-hidden="true">·</span> <BrandIcon name="clock"/> {info.minutes} min read</>}</span><h2>{featured.name}</h2><p>{featured.description}</p><Link className="brand-button" href={articlePath(featured)}>Read the guide <Arrow/></Link></div></div></div></section>
  <section className="brand-section journal-collection" id="all-articles"><div className="wrap"><BrandHeading kicker="The editorial collection" title={<>All cycling stories <em>and guides.</em></>} description={"Explore all "+journal.length+" articles. Choose a topic or search the collection. Read the full guides here."} center/><EditorialCatalogue articles={journal} kind="journal"/></div></section>
  <section className="brand-section journal-rides"><div className="wrap"><BrandHeading kicker="Find your riding style" title={<>Put inspiration <em>into motion.</em></>} description="When you’re ready to ride, find the cycling collection that suits you." center/><div className="brand-experience-grid">{cyclingStyles.slice(0,4).map(s=><Link className="brand-experience" href={categoryUrl(s.id)} key={s.id}><Photo src={s.image} alt="" sizes="(max-width:600px) 46vw, 24vw"/><div><h3>{s.name}</h3><p>{s.desc}</p><span>Explore tours <Arrow/></span></div></Link>)}</div></div></section>
  <BrandClosing title={<>The next story <em>could be yours.</em></>} description="Speak to our local team and turn your ideas into a private cycling journey through Morocco."/>
 </div>
}
