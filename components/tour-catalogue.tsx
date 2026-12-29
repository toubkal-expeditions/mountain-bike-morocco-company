"use client";
import {useMemo,useState} from "react";
import {cyclingStyles,durationDays,featureIds} from "@/data/site";
import type {TourSummary} from "@/data/types";
import {TourCard} from "./cards";
import {TextLink} from "./ui";
import {useSaved} from "./saved-provider";
import type {LocalizedCatalogueCopy} from "@/data/category-locales";
export function FeaturedTours({tours}:{tours:TourSummary[]}){
  const [type,setType]=useState("all");
  const selected=type==="all"?featureIds.flatMap(id=>tours.find(t=>t.id===id)||[]):tours.filter(t=>t.categories.includes(type));
  return <><div className="tabs">{[{id:"all",name:"Featured"},...cyclingStyles.slice(0,4)].map(s=><button key={s.id} type="button" className={`tab ${s.id===type?"active":""}`} aria-pressed={s.id===type} onClick={()=>setType(s.id)}>{s.name}</button>)}</div><div className="tour-grid">{selected.slice(0,3).map(t=><TourCard key={t.id} tour={t}/>)}</div></>
}
// For the editorial collections, a duration range may belong to more than one tab.
const collectionDurations=[{id:"all",name:"All tours"},{id:"day",name:"Day rides"},{id:"short",name:"2–4 days"},{id:"long",name:"5+ days"},{id:"flex",name:"Flexible"}];
function collectionRange(duration:string):[number,number]|null{
  const text=duration.split("/")[0].trim();
  if(/flexible|custom|ask us|contact/i.test(text))return null;
  if(/^one (?:full )?day/i.test(text))return [1,1];
  const match=text.match(/(\d+)\s*(?:to|or|–|—|-)\s*(\d+)\s*days?/i);
  if(match)return [Number(match[1]),Number(match[2])];
  const d=durationDays(text);return d===null?null:[d,d];
}
function matchesCollectionDuration(t:TourSummary,duration:string){
  if(duration==="all")return true;
  const range=collectionRange(t.duration);
  if(!range)return duration==="flex";
  const [min,max]=range;
  return (duration==="day"&&min<=1&&max>=1)||(duration==="short"&&min<=4&&max>=2)||(duration==="long"&&max>=5);
}
export function TourCatalogue({tours,initialType="all",initialSearch="",onlySaved=false,collection=false,collectionStyles=false,copy}:{tours:TourSummary[];initialType?:string;initialSearch?:string;onlySaved?:boolean;collection?:boolean;collectionStyles?:boolean;copy?:LocalizedCatalogueCopy}){
  const {ids,ready}=useSaved();
  const u=copy?.ui, durationLabels=u?{all:u.all,day:u.day,short:u.short,long:u.long,flex:u.flex}:undefined;
  const [query,setQuery]=useState(initialSearch),[type,setType]=useState(initialType),[duration,setDuration]=useState("all"),[sort,setSort]=useState("featured"),[limit,setLimit]=useState(12);
  const rows=useMemo(()=>{
    let out=tours.filter(t=>(!onlySaved||ids.includes(t.id))&&(type==="all"||t.categories.includes(type))&&(!query.trim()||[t.name,t.destination,t.description,copy?.tours?.[t.id]?.name,copy?.tours?.[t.id]?.intro,...t.categories].join(" ").toLowerCase().includes(query.toLowerCase().trim())));
    out=out.filter(t=>{if(collection)return matchesCollectionDuration(t,duration);const d=durationDays(t.duration);return duration==="all"||(duration==="flex"&&d===null)||(duration==="day"&&d===1)||(duration==="short"&&d!==null&&d>=2&&d<=4)||(duration==="long"&&d!==null&&d>=5)});
    const rank=(t:TourSummary)=>featureIds.includes(t.id)?featureIds.indexOf(t.id):999;
    const length=(t:TourSummary)=>collection?(collectionRange(t.duration)?.[0]??null):durationDays(t.duration);
    return out.sort((a,b)=>sort==="name"?a.name.localeCompare(b.name):sort==="short"?(length(a)??Infinity)-(length(b)??Infinity):sort==="long"?(length(b)??-1)-(length(a)??-1):rank(a)-rank(b));
  },[tours,onlySaved,ids,query,type,duration,sort,collection,copy]);
  const changed=(setter:(v:string)=>void,value:string)=>{setter(value);setLimit(12)};
  return <section className={"listing"+(collection?" category-listing":"")} aria-label={u?.catalogue||"Tour catalogue"}><div className="wrap">{collection?<div className="category-filters">
    <div className="category-duration-tabs" role="group" aria-label={u?.durationFilter||"Filter by trip duration"}>{collectionDurations.filter(d=>d.id==="all"||tours.some(t=>matchesCollectionDuration(t,d.id))).map(d=><button key={d.id} type="button" aria-pressed={duration===d.id} className={duration===d.id?"selected":""} onClick={()=>changed(setDuration,d.id)}>{durationLabels?.[d.id as keyof typeof durationLabels]||d.name}</button>)}</div>
    <div className={"category-search-row"+(collectionStyles?" with-styles":"")}>
      <label className="control">{u?.search||"Search this collection"}<input type="search" value={query} onChange={e=>changed(setQuery,e.target.value)} placeholder={u?.searchPlaceholder||"Search a tour or destination"}/></label>
      {collectionStyles&&<label className="control">{u?.style||"Cycling style"}<select value={type} onChange={e=>changed(setType,e.target.value)}><option value="all">{u?.allStyles||"All styles"}</option>{cyclingStyles.filter(s=>tours.some(t=>t.categories.includes(s.id))).map(s=><option key={s.id} value={s.id}>{copy?.styles[s.id]||s.name}</option>)}</select></label>}
      <label className="control">{u?.sort||"Sort by"}<select value={sort} onChange={e=>changed(setSort,e.target.value)}><option value="featured">{u?.recommended||"Recommended"}</option><option value="short">{u?.shortest||"Shortest first"}</option><option value="long">{u?.longest||"Longest first"}</option><option value="name">{u?.alphabetical||"Name A–Z"}</option></select></label>
    </div>
    </div>:<div className="filter-panel">
    <label className="control">Search tours<input type="search" value={query} onChange={e=>changed(setQuery,e.target.value)} placeholder="Try Atlas, Imlil or gravel"/></label>
    <label className="control">{u?.style||"Cycling style"}<select value={type} onChange={e=>changed(setType,e.target.value)}><option value="all">{u?.allStyles||"All styles"}</option>{cyclingStyles.map(s=><option key={s.id} value={s.id}>{copy?.styles[s.id]||s.name}</option>)}</select></label>
    <label className="control">Duration<select value={duration} onChange={e=>changed(setDuration,e.target.value)}><option value="all">Any duration</option><option value="day">Day trips</option><option value="short">2–4 days</option><option value="long">5+ days</option><option value="flex">Flexible</option></select></label>
    <label className="control">{u?.sort||"Sort by"}<select value={sort} onChange={e=>changed(setSort,e.target.value)}><option value="featured">{u?.recommended||"Recommended"}</option><option value="short">{u?.shortest||"Shortest first"}</option><option value="long">{u?.longest||"Longest first"}</option><option value="name">{u?.alphabetical||"Name A–Z"}</option></select></label>
    </div>}<div className="results-meta"><span aria-live="polite">{onlySaved&&!ready?"Loading saved journeys…":u?u.results.replace("{shown}",String(Math.min(limit,rows.length))).replace("{total}",String(rows.length)):`Showing ${Math.min(limit,rows.length)} of ${rows.length} ${rows.length===1?"journey":"journeys"}`}</span><button type="button" className="plain-btn" onClick={()=>{setQuery("");setType("all");setDuration("all");setSort("featured");setLimit(12)}}>{u?.reset||"Reset filters"}</button></div>
    <div className="tour-grid" id="results">{rows.length?rows.slice(0,limit).map(t=><TourCard key={t.id} tour={t} copy={copy}/>):onlySaved&&!ready?null:<div className="empty"><h3>{onlySaved?"No saved journeys found" :(u?.noResults||"No rides match your search")}</h3><p>{u?.emptyText||"Explore another cycling style or adjust your filters."}</p><TextLink href={copy?.overviewHref||"/cycling-trips"}>{u?.browseAll||"Browse all tours"}</TextLink></div>}</div>
    {rows.length>limit&&<div className="center-action"><button type="button" className="btn" onClick={()=>setLimit(n=>n+12)}>{u?.more||"Load more tours"} ↓</button></div>}</div></section>
}
