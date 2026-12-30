import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/de/translation";
import Link from "@/components/no-prefetch-link";
import { Photo, Arrow } from "@/generated-i18n/de/components/ui";
type IntroLink = {
    label: string;
    href: string;
};
type Props = {
    id: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    imageCaption?: string;
    links?: IntroLink[];
    relatedLabel?: string;
};
/** A compact, useful introduction before the collection; the existing cards remain unchanged. */
export function CollectionIntroduction({ id, heading, lead, paragraphs, image, imageAlt, imageCaption, links, relatedLabel = "Explore related cycling collections" }: Props) {
    return <section className="collection-introduction" aria-labelledby={id}>
   <div className="wrap collection-introduction-grid">
     <div className="collection-introduction-copy">
       <h2 id={id}>{MBMT(heading)}</h2>
       <p className="collection-introduction-lead">{MBMT(lead)}</p>
       {MBMT(paragraphs.map((paragraph, i) => <p key={i}>{MBMT(paragraph)}</p>))}
       {MBMT(!!links?.length && <nav className="collection-introduction-links" aria-label={MBMT(relatedLabel)}>
         {MBMT(links.map(link => <Link key={link.href} href={MBMH(link.href)}>{MBMT(link.label)}<Arrow /></Link>))}
       </nav>)}
     </div>
     <figure className="collection-introduction-figure">
       <Photo src={image} alt={MBMT(imageAlt)} sizes="(max-width:760px) 92vw, 45vw"/>
       {MBMT(imageCaption && <figcaption>{MBMT(imageCaption)}</figcaption>)}
     </figure>
   </div>
 </section>;
}
