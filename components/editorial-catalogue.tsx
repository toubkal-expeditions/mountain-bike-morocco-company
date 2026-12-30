"use client";
import {useMemo,useState} from "react";
import Link from "@/components/no-prefetch-link";
import type {Article} from "@/data/types";
import {contactUrl} from "@/data/site";
import {articlePath} from "@/data/content-links";
import {Photo,Arrow} from "./ui";
import {BrandIcon} from "./brand-editorial";
import {eventMetadata,type EventFormat} from "@/data/event-metadata";
import journalData from "@/data/journal-metadata.json";

export const articleSlug=(article:Article)=>article.source.replace(/\/$/,"").split("/").pop()||"";
const journalMetadata:Record<string,{topic:string;minutes:number}>=journalData;
export function JournalCard({article:a}:{article:Article}){
 const m=journalMetadata[articleSlug(a)];
 return <article className="editorial-journal-card">
  <Link href={articlePath(a)} className="editorial-card-image" aria-label={"Read "+a.name}><Photo src={a.image} alt="" sizes="(max-width:600px) 92vw, (max-width:1000px) 45vw, 32vw"/><span className="editorial-topic">{m?.topic||"Cycling guide"}</span></Link>
  <div className="editorial-card-body"><div className="editorial-card-meta"><BrandIcon name="clock"/>{m?m.minutes+" min read":"Cycling guide"}</div>
   <h3><Link href={articlePath(a)}>{a.name}</Link></h3><p>{a.description}</p>
   <Link className="editorial-card-link" href={articlePath(a)}>Read article <span className="editorial-circle-arrow"><Arrow/></span></Link>
  </div>
 </article>
}
export function EventCard({article:a}:{article:Article}){
 const e:EventFormat=eventMetadata[articleSlug(a)]||{kind:"Cycling event",duration:"By arrangement",region:"Morocco",group:"custom"};
 return <article className="editorial-event-card"><Link className="editorial-card-image" href={articlePath(a)} aria-label={"View "+a.name}><Photo src={a.image} alt="" sizes="(max-width:600px) 92vw, (max-width:1000px) 45vw, 32vw"/><span className="editorial-topic">{e.kind}</span></Link><div className="editorial-card-body"><span className="editorial-event-status"><span aria-hidden="true"/> Dates by arrangement</span><h3><Link href={articlePath(a)}>{a.name}</Link></h3><p>{a.description}</p><div className="event-format-facts"><span><BrandIcon name="calendar"/><strong>{e.duration}</strong></span><span><BrandIcon name="pin"/>{e.region}</span></div><div className="event-card-actions"><Link className="brand-button" href={contactUrl({tour:a.name,destination:e.region,...(e.type?{type:e.type}:{})})}>Enquire <Arrow/></Link><Link className="brand-text-link" href={articlePath(a)}>More details <Arrow/></Link></div></div></article>
}
const topics=["All articles","Trip planning","MTB","E-MTB","Gravel","Road","Destinations","Cycling holidays"];
const eventFilters=[{id:"all",label:"All events"},{id:"day",label:"Day rides"},{id:"multi",label:"Multi-day"},{id:"custom",label:"Custom groups"}];
export function EditorialCatalogue({articles,kind}:{articles:Article[];kind:"events"|"journal"}){
 const isEvent=kind==="events";
 const [query,setQuery]=useState(""),[filter,setFilter]=useState(isEvent?"all":"All articles"),[limit,setLimit]=useState(12);
 const filtered=useMemo(()=>articles.filter(a=>{
  const slug=articleSlug(a),topic=journalMetadata[slug]?.topic||"Trip planning",event=eventMetadata[slug];
  const matchesCategory=isEvent?filter==="all"||event?.group===filter:filter==="All articles"||topic===filter;
  return matchesCategory&&[a.name,a.description,topic,event?.kind,event?.region,event?.duration].filter(Boolean).join(" ").toLowerCase().includes(query.trim().toLowerCase());
 }),[articles,filter,query,isEvent]);
 const filters=isEvent?eventFilters:topics.map(t=>({id:t,label:t}));
 const reset=()=>{setQuery("");setFilter(isEvent?"all":"All articles");setLimit(12)};
 const count=isEvent?filtered.length:Math.min(limit,filtered.length);
 return <>
   <div className="editorial-filters">
    <div className="editorial-filter-pills" role="group" aria-label={isEvent?"Filter event formats":"Filter article topics"}>{filters.map(item=><button type="button" key={item.id} aria-pressed={filter===item.id} className={filter===item.id?"selected":""} onClick={()=>{setFilter(item.id);setLimit(12)}}>{item.label}</button>)}</div>
    <label className="editorial-search"><span>{isEvent?"Search events":"Search articles"}</span><input type="search" placeholder={isEvent?"Search by format or region":"Search by topic or destination"} value={query} onChange={e=>{setQuery(e.target.value);setLimit(12)}}/></label>
   </div>
   <div className="editorial-results"><span aria-live="polite">Showing {count} of {filtered.length} {isEvent?"event ideas":"articles"}</span><button type="button" onClick={reset}>Reset filters</button></div>
   {filtered.length?<div className="editorial-card-grid">{filtered.slice(0,isEvent?filtered.length:limit).map(a=>isEvent?<EventCard key={a.source} article={a}/>:<JournalCard key={a.source} article={a}/>)}</div>:<div className="editorial-empty"><h3>No matches found.</h3><p>Try a different search or clear the filters.</p><button type="button" className="brand-button" onClick={reset}>Show all {isEvent?"events":"articles"}</button></div>}
   {!isEvent&&filtered.length>limit&&<div className="brand-center editorial-load"><button className="brand-button" type="button" onClick={()=>setLimit(n=>n+12)}>Load more articles ↓</button><button className="brand-text-link" type="button" onClick={()=>setLimit(filtered.length)}>Show all {filtered.length} articles</button></div>}
 </>;
}
