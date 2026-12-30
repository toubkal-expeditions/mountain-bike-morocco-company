import {GuideChapterLayout} from "@/components/guide-chapter-layout";
import {guideCardDescription} from "@/data/guide-editorial-copy";
import Link from "@/components/no-prefetch-link";
import type {ReactNode} from "react";
import {Photo,Arrow} from "./ui";
import {CollectionHero} from "./collection-hero";
import {PremiumTourCard} from "./premium-tour-card";
import {catalogueCopy} from "./localized-category";
import {tourSummaries} from "@/data/catalog";
import {contactUrl,pic,whatsapp} from "@/data/site";
import {guideRecords,type Block,type ContentSection,type GuideRecord,type Picture,type Inline} from "@/data/english-content";
import {guideLocale,localizedGuideAt} from "@/data/guide-locales";
import {localeCopy} from "@/data/locale-copy";
import {localePath,isTranslatedPath,type TranslatedLocale} from "@/data/locales";
import "@/app/migrated-content.css";

function resolveLink(locale:TranslatedLocale,href:string){
 const split=href.match(/^([^?#]*)(.*)$/);
 const pathname=split?.[1]||"",suffix=split?.[2]||"";
 const translated=isTranslatedPath(pathname);
 return {url:translated?localePath(locale,pathname)+suffix:href,english:pathname.startsWith("/")&&!translated};
}
function GuideLink({locale,href,children,className}:{locale:TranslatedLocale;href:string;children:ReactNode;className?:string}){
 const {url,english}=resolveLink(locale,href),{nav}=localeCopy(locale);
 if(url.startsWith("/")||url.startsWith("#"))return <Link href={url} className={className} hrefLang={english?"en":undefined}>{children}{english&&<> <span className="mbm-en-tag" title={nav.englishNotice}>EN</span></>}</Link>;
 return <a href={url} className={className} {...(url.startsWith("https://")?{target:"_blank",rel:"noopener noreferrer"}:{})}>{children}</a>;
}
function InlineText({parts,locale}:{parts:Inline[];locale:TranslatedLocale}){
 return <>{parts.map((p,i)=>typeof p==="string"?p:<GuideLink locale={locale} href={p.href} key={i}>{p.text}</GuideLink>)}</>;
}
function GuidePicture({picture,caption}:{picture:Picture;caption?:string}){
 return <figure className="migration-picture"><Photo src={picture.src} alt={picture.alt} sizes="(max-width:760px) 92vw, 70vw"/>{caption&&<figcaption>{caption}</figcaption>}</figure>;
}
function BlockView({block:b,locale}:{block:Block;locale:TranslatedLocale}){
 const {ui}=guideLocale(locale);
 switch(b.kind){
 case "p":return <p><InlineText parts={b.parts} locale={locale}/></p>;
 case "heading":return b.level>=4?<h4>{b.text}</h4>:<h3>{b.text}</h3>;
 case "list":{const Tag=b.ordered?"ol":"ul";return <Tag className="migration-list">{b.items.map((parts,i)=><li key={i}><InlineText parts={parts} locale={locale}/></li>)}</Tag>}
 case "facts":return <dl className="migration-facts">{b.items.map((f,i)=><div key={i}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>;
 case "table":return <div className="migration-table-scroll" tabIndex={0} role="region" aria-label={ui.table}><table>{b.header&&<thead><tr>{b.rows[0].map((v,i)=><th key={i} scope="col">{v}</th>)}</tr></thead>}<tbody>{b.rows.slice(b.header?1:0).map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div>;
 case "faq":return <details className="migration-faq"><summary>{b.question}<span aria-hidden="true">+</span></summary><div className="migration-faq-answer"><ContentBlocks blocks={b.content} locale={locale}/></div></details>;
 case "image":return <GuidePicture picture={b} caption={b.caption}/>;
 case "quote":return <blockquote>{b.text}</blockquote>;
 case "link":return <GuideLink locale={locale} href={b.href} className="brand-text-link">{b.text} <Arrow/></GuideLink>;
 case "card":return <article className={"migration-feature-card"+(!b.image?" no-image":"")}>{b.image&&<div className="migration-feature-photo"><Photo src={b.image.src} alt={b.image.alt} sizes="(max-width:580px) 92vw, (max-width:1000px) 45vw, 32vw"/></div>}<div className="migration-feature-body"><h3>{b.href?<GuideLink locale={locale} href={b.href}>{b.title}</GuideLink>:b.title}</h3>{b.description&&<p>{b.description}</p>}{!!b.items?.length&&<ul>{b.items.map((item,i)=><li key={i}>{item}</li>)}</ul>}{b.href&&<GuideLink locale={locale} href={b.href} className="brand-text-link">{b.href.startsWith("/contact")?ui.enquire:ui.more} <Arrow/></GuideLink>}</div></article>;
 case "tour":{const t=tourSummaries.find(x=>x.id===b.id);return t?<PremiumTourCard tour={t} copy={catalogueCopy(locale)}/>:null}
 }
}
function ContentBlocks({blocks,locale}:{blocks:Block[];locale:TranslatedLocale}){
 const groupable=new Set<Block["kind"]>(["card","tour","image","link","faq"]);
 const groups:{kind:Block["kind"];items:Block[]}[]=[];
 for(const b of blocks){const last=groups.at(-1),kind=b.kind==="tour"?"card":b.kind;if(last&&last.kind===kind&&groupable.has(kind))last.items.push(b);else groups.push({kind,items:[b]})}
 return <div className="migration-prose">{groups.map(({kind,items},i)=>{
  const groupClass=kind==="card"?(items.some(x=>x.kind==="tour")?"tour-grid":"migration-feature-grid"):kind==="image"&&items.length>1?"migration-photo-grid":kind==="link"?"migration-link-row":kind==="faq"?"migration-faq-list":"";
  return groupClass?<div className={groupClass} key={i}>{items.map((b,j)=><BlockView key={j} block={b} locale={locale}/>)}</div>:<BlockView key={i} block={items[0]} locale={locale}/>;
 })}</div>;
}
function GuideSection({section:s,index,locale}:{section:ContentSection;index:number;locale:TranslatedLocale}){
 const pictures=s.blocks.filter(b=>b.kind==="image"),split=pictures.length===1&&!s.blocks.some(b=>b.kind==="card"||b.kind==="tour"||b.kind==="faq");
 const title=<h2>{s.title}</h2>,content=<ContentBlocks locale={locale} blocks={split?s.blocks.filter(b=>b.kind!=="image"):s.blocks}/>;
 return <section id={s.id} className={"brand-section migration-guide-section"+(s.tone==="dark"?" migration-band":index%2===1?" migration-sand":"")}><div className="wrap">{split?<div className={"migration-split"+(index%2?" reverse":"")}><div>{title}{content}</div><GuidePicture picture={pictures[0] as Picture}/></div>:<><div className="migration-guide-heading">{title}</div>{content}</>}</div></section>;
}
export function LocalizedGuide({locale,record:r}:{locale:TranslatedLocale;record:GuideRecord}){
 const {ui}=guideLocale(locale),{nav}=localeCopy(locale),destination=r.path.startsWith("/destinations/"),enquiry=resolveLink(locale,contactUrl({tour:r.title})).url;
 const original=guideRecords.find(x=>x.path===r.path)!;
 const related=[...guideRecords.filter(x=>x.path!==r.path&&x.topic===original.topic),...guideRecords.filter(x=>x.path!==r.path)].filter((x,i,a)=>a.findIndex(y=>y.path===x.path)===i).slice(0,3);
 return <div className="brand-page migrated-page migration-guide localized-guide">
  <CollectionHero image={r.image.src} title={r.title} description={r.description} facts={[{label:ui.focus,value:r.topic},{label:ui.inGuide,value:r.sections.slice(1).find(s=>s.title.length<=76&&s.title.length>8)?.title||r.sections[0]?.title||r.title},{label:ui.planning,value:ui.privateRides}]} factsLabel={ui.inGuide} eyebrow={"Mountain Bike Morocco · "+ui.expertise} homeCrumb={{label:nav.home,href:localePath(locale,"/")}} breadcrumbLabel={nav.breadcrumb} crumbs={[{label:destination?nav.destinations:nav.guides,href:resolveLink(locale,destination?"/destinations":"/guides").url},{label:r.title}]} action={{href:"#"+r.sections[0].id,label:ui.explore}} secondary={{href:enquiry,label:ui.plan}}/>
  <GuideChapterLayout locale={locale} chapters={r.sections.map(s=>({id:s.id,title:s.title}))}>{r.sections.map((s,i)=><GuideSection key={s.id} section={s} index={i} locale={locale}/>)}</GuideChapterLayout>
  <section className="brand-section migration-related"><div className="wrap"><div className="migration-section-head"><div><span className="brand-kicker">{ui.moreKnowledge}</span><h2>{ui.moreWays}</h2></div><GuideLink locale={locale} href="/guides" className="brand-text-link">{ui.allGuides} <Arrow/></GuideLink></div><div className="migration-guide-grid">{related.map((x,i)=>{
   const local=localizedGuideAt(locale,x.path),[title,description,topic]=local?[local.title,local.description,local.topic]:ui.related[i];
   return <article className="migration-guide-card" key={x.path}><Link href={resolveLink(locale,x.path).url} hrefLang={local?undefined:"en"} className="migration-guide-card-image"><Photo src={x.image.src} alt="" sizes="(max-width:580px) 92vw, (max-width:1000px) 45vw, 32vw"/><span>{topic}{!local?" · EN":""}</span></Link><div><h3><GuideLink locale={locale} href={x.path}>{title}</GuideLink></h3><p>{guideCardDescription(locale,x.path,description)}</p><GuideLink locale={locale} href={x.path} className="brand-text-link">{ui.readGuide} <Arrow/></GuideLink></div></article>;
  })}</div></div></section>
  <section className="brand-section brand-closing"><div className="brand-closing-image"><Photo src={pic("mountain-bike-morocco-hero")} alt="" sizes="100vw"/></div><div className="wrap brand-closing-inner"><div><span className="brand-kicker">{ui.closingKicker}</span><h2>{ui.closingTitle}</h2><p>{ui.closingDescription}</p></div><div className="brand-closing-actions"><Link href={enquiry} className="brand-button gold">{ui.plan} <Arrow/></Link><a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="brand-light-link">{nav.whatsapp} <Arrow/></a></div></div></section>
 </div>;
}
