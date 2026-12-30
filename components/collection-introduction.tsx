import Link from "@/components/no-prefetch-link";
import {Photo,Arrow} from "./ui";

type IntroLink={label:string;href:string};
type Props={
 id:string;heading:string;lead:string;paragraphs:string[];
 image:string;imageAlt:string;imageCaption?:string;links?:IntroLink[];relatedLabel?:string;
};

/** A compact, useful introduction before the collection; the existing cards remain unchanged. */
export function CollectionIntroduction({id,heading,lead,paragraphs,image,imageAlt,imageCaption,links,relatedLabel="Explore related cycling collections"}:Props){
 return <section className="collection-introduction" aria-labelledby={id}>
   <div className="wrap collection-introduction-grid">
     <div className="collection-introduction-copy">
       <h2 id={id}>{heading}</h2>
       <p className="collection-introduction-lead">{lead}</p>
       {paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}
       {!!links?.length&&<nav className="collection-introduction-links" aria-label={relatedLabel}>
         {links.map(link=><Link key={link.href} href={link.href}>{link.label}<Arrow/></Link>)}
       </nav>}
     </div>
     <figure className="collection-introduction-figure">
       <Photo src={image} alt={imageAlt} sizes="(max-width:760px) 92vw, 45vw"/>
       {imageCaption&&<figcaption>{imageCaption}</figcaption>}
     </figure>
   </div>
 </section>
}
