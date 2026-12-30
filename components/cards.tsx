import Link from "@/components/no-prefetch-link";
import type {TourSummary,Destination,CyclingStyle,Article} from "@/data/types";
import {categoryUrl,destinationUrl,durationShort,styleName,tourUrl} from "@/data/site";
import {Arrow,Photo,TextLink} from "./ui";
import {articlePath} from "@/data/content-links";
import {PremiumTourCard} from "./premium-tour-card";
import type {LocalizedCatalogueCopy} from "@/data/category-locales";
export function TourCard({tour,copy}:{tour:TourSummary;copy?:LocalizedCatalogueCopy}){return <PremiumTourCard tour={tour} copy={copy}/>}
export function StyleCard({style:s}:{style:CyclingStyle}){return <Link className="style-card" href={categoryUrl(s.id)}><Photo src={s.image} alt={s.name}/><div className="style-card-inner"><h3>{s.name}</h3><p>{s.desc}</p><div className="card-end">Explore tours <span className="circle-arrow">↗</span></div></div></Link>}
export function DestinationCard({destination:d}:{destination:Destination}){return <Link className="dest-card" href={destinationUrl(d.id)}><div className="dest-photo"><Photo src={d.image} alt={d.name}/></div><div className="dest-sub">{d.tag}</div><h3>{d.name}</h3><p>{d.description.split(/(?<=\.)\s/)[0]}</p><span className="text-link">Discover destination <Arrow/></span></Link>}
export function ArticleCard({article:a}:{article:Article}){return <article className="journal-card"><Link href={articlePath(a)}><Photo src={a.image} alt={a.name}/><h3>{a.name}</h3></Link><p>{a.description}</p><TextLink href={articlePath(a)}>Explore more</TextLink></article>}
