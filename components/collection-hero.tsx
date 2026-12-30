import Link from "@/components/no-prefetch-link";
import {HeroFacts,type HeroFact} from "./hero-facts";
import {Photo,Arrow} from "./ui";

type Crumb={label:string;href?:string};
type Props={image:string;title:string;description:string;eyebrow:string;crumbs:Crumb[];action:{href:string;label:string};secondary?:{href:string;label:string};facts?:readonly HeroFact[];homeCrumb?:Crumb;breadcrumbLabel?:string;factsLabel?:string};
export function CollectionHero({image,title,description,eyebrow,crumbs,action,secondary,facts,homeCrumb={label:"Home",href:"/"},breadcrumbLabel="Breadcrumb",factsLabel}:Props){
 return <section className="collection-cover">
    <Photo src={image} alt="" className="collection-cover-photo" priority sizes="100vw"/>
    <div className="collection-cover-content wrap">
      <nav className="collection-cover-crumbs" aria-label={breadcrumbLabel}>{[homeCrumb,...crumbs].map((c,i)=><span key={i}>{i>0&&<span aria-hidden="true" className="collection-cover-slash">/</span>}{c.href?<Link href={c.href}>{c.label}</Link>:<span aria-current="page">{c.label}</span>}</span>)}</nav>
      <div className="collection-cover-copy">
        <div className="collection-cover-kicker">{eyebrow}</div>
        <h1>{title}</h1><p>{description}</p>
        {facts&&<HeroFacts facts={facts} label={factsLabel}/>}
        <div className="collection-cover-actions"><Link className="collection-cover-button" href={action.href}>{action.label}<span aria-hidden="true">↓</span></Link>{secondary&&<Link className="collection-cover-secondary" href={secondary.href}>{secondary.label}<Arrow/></Link>}</div>
      </div>
    </div>
  </section>
}
