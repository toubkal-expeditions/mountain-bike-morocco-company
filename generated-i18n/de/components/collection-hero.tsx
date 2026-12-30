import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/de/translation";
import Link from "@/components/no-prefetch-link";
import { HeroFacts, type HeroFact } from "@/generated-i18n/de/components/hero-facts";
import { Photo, Arrow } from "@/generated-i18n/de/components/ui";
type Crumb = {
    label: string;
    href?: string;
};
type Props = {
    image: string;
    title: string;
    description: string;
    eyebrow: string;
    crumbs: Crumb[];
    action: {
        href: string;
        label: string;
    };
    secondary?: {
        href: string;
        label: string;
    };
    facts?: readonly HeroFact[];
    homeCrumb?: Crumb;
    breadcrumbLabel?: string;
    factsLabel?: string;
};
export function CollectionHero({ image, title, description, eyebrow, crumbs, action, secondary, facts, homeCrumb = { label: "Home", href: "/" }, breadcrumbLabel = "Breadcrumb", factsLabel }: Props) {
    return <section className="collection-cover">
    <Photo src={image} alt={MBMT("")} className="collection-cover-photo" priority sizes="100vw"/>
    <div className="collection-cover-content wrap">
      <nav className="collection-cover-crumbs" aria-label={MBMT(breadcrumbLabel)}>{MBMT([homeCrumb, ...crumbs].map((c, i) => <span key={i}>{MBMT(i > 0 && <span aria-hidden="true" className="collection-cover-slash">/</span>)}{c.href ? MBMT(<Link href={MBMH(c.href)}>{MBMT(c.label)}</Link>) : MBMT(<span aria-current="page">{MBMT(c.label)}</span>)}</span>))}</nav>
      <div className="collection-cover-copy">
        <div className="collection-cover-kicker">{MBMT(eyebrow)}</div>
        <h1>{MBMT(title)}</h1><p>{MBMT(description)}</p>
        {MBMT(facts && <HeroFacts facts={facts} label={factsLabel}/>)}
        <div className="collection-cover-actions"><Link className="collection-cover-button" href={MBMH(action.href)}>{MBMT(action.label)}<span aria-hidden="true">↓</span></Link>{MBMT(secondary && <Link className="collection-cover-secondary" href={MBMH(secondary.href)}>{MBMT(secondary.label)}<Arrow /></Link>)}</div>
      </div>
    </div>
  </section>;
}
