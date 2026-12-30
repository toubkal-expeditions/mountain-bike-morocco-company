"use client";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/fr/translation";
import { useMemo, useState } from "react";
import Link from "@/components/no-prefetch-link";
import type { Article } from "@/data/types";
import { contactUrl } from "@/data/site";
import { articlePath } from "@/data/content-links";
import { Photo, Arrow } from "@/generated-i18n/fr/components/ui";
import { BrandIcon } from "@/generated-i18n/fr/components/brand-editorial";
import { eventMetadata, type EventFormat } from "@/data/event-metadata";
import journalData from "@/data/journal-metadata.json";
export const articleSlug = (article: Article) => article.source.replace(/\/$/, "").split("/").pop() || "";
const journalMetadata: Record<string, {
    topic: string;
    minutes: number;
}> = journalData;
export function JournalCard({ article: a }: {
    article: Article;
}) {
    const m = journalMetadata[articleSlug(a)];
    return <article className="editorial-journal-card">
  <Link href={MBMH(articlePath(a))} className="editorial-card-image" aria-label={MBMF("Read [[V0]]", [a.name])}><Photo src={a.image} alt={MBMT("")} sizes="(max-width:600px) 92vw, (max-width:1000px) 45vw, 32vw"/><span className="editorial-topic">{MBMT(m?.topic || "Cycling guide")}</span></Link>
  <div className="editorial-card-body"><div className="editorial-card-meta"><BrandIcon name="clock"/>{m ? MBMT(m.minutes + " min read") : MBMT("Cycling guide")}</div>
   <h3><Link href={MBMH(articlePath(a))}>{MBMT(a.name)}</Link></h3><p>{MBMT(a.description)}</p>
   <Link className="editorial-card-link" href={MBMH(articlePath(a))}>{MBMT("Read article ")}<span className="editorial-circle-arrow"><Arrow /></span></Link>
  </div>
 </article>;
}
export function EventCard({ article: a }: {
    article: Article;
}) {
    const e: EventFormat = eventMetadata[articleSlug(a)] || { kind: "Cycling event", duration: "By arrangement", region: "Morocco", group: "custom" };
    return <article className="editorial-event-card"><Link className="editorial-card-image" href={MBMH(articlePath(a))} aria-label={MBMF("View [[V0]]", [a.name])}><Photo src={a.image} alt={MBMT("")} sizes="(max-width:600px) 92vw, (max-width:1000px) 45vw, 32vw"/><span className="editorial-topic">{MBMT(e.kind)}</span></Link><div className="editorial-card-body"><span className="editorial-event-status"><span aria-hidden="true"/>{MBMT(" Dates by arrangement")}</span><h3><Link href={MBMH(articlePath(a))}>{MBMT(a.name)}</Link></h3><p>{MBMT(a.description)}</p><div className="event-format-facts"><span><BrandIcon name="calendar"/><strong>{MBMT(e.duration)}</strong></span><span><BrandIcon name="pin"/>{MBMT(e.region)}</span></div><div className="event-card-actions"><Link className="brand-button" href={MBMH(contactUrl({ tour: a.name, destination: e.region, ...(e.type ? { type: e.type } : {}) }))}>{MBMT("Enquire ")}<Arrow /></Link><Link className="brand-text-link" href={MBMH(articlePath(a))}>{MBMT("More details ")}<Arrow /></Link></div></div></article>;
}
const topics = ["All articles", "Trip planning", "MTB", "E-MTB", "Gravel", "Road", "Destinations", "Cycling holidays"];
const eventFilters = [{ id: "all", label: "All events" }, { id: "day", label: "Day rides" }, { id: "multi", label: "Multi-day" }, { id: "custom", label: "Custom groups" }];
export function EditorialCatalogue({ articles, kind }: {
    articles: Article[];
    kind: "events" | "journal";
}) {
    const isEvent = kind === "events";
    const [query, setQuery] = useState(""), [filter, setFilter] = useState(isEvent ? "all" : "All articles"), [limit, setLimit] = useState(12);
    const filtered = useMemo(() => articles.filter(a => {
        const slug = articleSlug(a), topic = journalMetadata[slug]?.topic || "Trip planning", event = eventMetadata[slug];
        const matchesCategory = isEvent ? filter === "all" || event?.group === filter : filter === "All articles" || topic === filter;
        return matchesCategory && [a.name,a.description,topic,event?.kind,event?.region,event?.duration,MBMT(a.name),MBMT(a.description),MBMT(topic),MBMT(event?.kind),MBMT(event?.region),MBMT(event?.duration)].filter(Boolean).join(" ").toLowerCase().includes(query.trim().toLowerCase());
    }), [articles, filter, query, isEvent]);
    const filters = isEvent ? eventFilters : topics.map(t => ({ id: t, label: t }));
    const reset = () => { setQuery(""); setFilter(isEvent ? "all" : "All articles"); setLimit(12); };
    const count = isEvent ? filtered.length : Math.min(limit, filtered.length);
    return <>
   <div className="editorial-filters">
    <div className="editorial-filter-pills" role="group" aria-label={isEvent ? MBMT("Filter event formats") : MBMT("Filter article topics")}>{MBMT(filters.map(item => <button type="button" key={item.id} aria-pressed={filter === item.id} className={filter === item.id ? "selected" : ""} onClick={() => { setFilter(item.id); setLimit(12); }}>{MBMT(item.label)}</button>))}</div>
    <label className="editorial-search"><span>{isEvent ? MBMT("Search events") : MBMT("Search articles")}</span><input type="search" placeholder={isEvent ? MBMT("Search by format or region") : MBMT("Search by topic or destination")} value={query} onChange={e => { setQuery(e.target.value); setLimit(12); }}/></label>
   </div>
   <div className="editorial-results"><span aria-live="polite">{MBMT("Showing ")}{MBMT(count)}{MBMT(" of ")}{MBMT(filtered.length)} {isEvent ? MBMT("event ideas") : MBMT("articles")}</span><button type="button" onClick={reset}>{MBMT("Reset filters")}</button></div>
   {filtered.length ? MBMT(<div className="editorial-card-grid">{MBMT(filtered.slice(0, isEvent ? filtered.length : limit).map(a => isEvent ? <EventCard key={a.source} article={a}/> : <JournalCard key={a.source} article={a}/>))}</div>) : MBMT(<div className="editorial-empty"><h3>{MBMT("No matches found.")}</h3><p>{MBMT("Try a different search or clear the filters.")}</p><button type="button" className="brand-button" onClick={reset}>{MBMT("Show all ")}{isEvent ? MBMT("events") : MBMT("articles")}</button></div>)}
   {MBMT(!isEvent && filtered.length > limit && <div className="brand-center editorial-load"><button className="brand-button" type="button" onClick={() => setLimit(n => n + 12)}>{MBMT("Load more articles \u2193")}</button><button className="brand-text-link" type="button" onClick={() => setLimit(filtered.length)}>{MBMT("Show all ")}{MBMT(filtered.length)}{MBMT(" articles")}</button></div>)}
 </>;
}
