import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/es/translation";
import Link from "@/components/no-prefetch-link";
import type { TourSummary, Destination, CyclingStyle, Article } from "@/data/types";
import { categoryUrl, destinationUrl, durationShort, styleName, tourUrl } from "@/data/site";
import { Arrow, Photo, TextLink } from "@/generated-i18n/es/components/ui";
import { articlePath } from "@/data/content-links";
import { PremiumTourCard } from "@/generated-i18n/es/components/premium-tour-card";
import type { LocalizedCatalogueCopy } from "@/data/category-locales";
export function TourCard({ tour, copy }: {
    tour: TourSummary;
    copy?: LocalizedCatalogueCopy;
}) { return <PremiumTourCard tour={tour} copy={copy}/>; }
export function StyleCard({ style: s }: {
    style: CyclingStyle;
}) { return <Link className="style-card" href={MBMH(categoryUrl(s.id))}><Photo src={s.image} alt={MBMT(s.name)}/><div className="style-card-inner"><h3>{MBMT(s.name)}</h3><p>{MBMT(s.desc)}</p><div className="card-end">{MBMT("Explore tours ")}<span className="circle-arrow">↗</span></div></div></Link>; }
export function DestinationCard({ destination: d }: {
    destination: Destination;
}) { return <Link className="dest-card" href={MBMH(destinationUrl(d.id))}><div className="dest-photo"><Photo src={d.image} alt={MBMT(d.name)}/></div><div className="dest-sub">{MBMT(d.tag)}</div><h3>{MBMT(d.name)}</h3><p>{MBMT(d.description.split(/(?<=\.)\s/)[0])}</p><span className="text-link">{MBMT("Discover destination ")}<Arrow /></span></Link>; }
export function ArticleCard({ article: a }: {
    article: Article;
}) { return <article className="journal-card"><Link href={MBMH(articlePath(a))}><Photo src={a.image} alt={MBMT(a.name)}/><h3>{MBMT(a.name)}</h3></Link><p>{MBMT(a.description)}</p><TextLink href={MBMH(articlePath(a))}>{MBMT("Explore more")}</TextLink></article>; }
