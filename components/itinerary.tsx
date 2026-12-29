import {StageMapLink} from "./stage-map-link";
import type {TourDay} from "@/data/types";
import {stageMetrics,formatRange,formatNumber} from "@/data/tour-metrics";

function StageIcon({kind}:{kind:"stay"|"meals"|"route"|"gain"}){
 const paths={stay:<><path d="M3 18v-9m18 9v-5H3m2 0V7h6v6m0-4h8a2 2 0 0 1 2 2v2M3 18v2m18-2v2"/></>,meals:<><path d="M5 3v8c0 2 5 2 5 0V3M7.5 3v5m0 5v8M17 3v18m0-18c-3 2-4 6-4 9h4"/></>,route:<><circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h10a4 4 0 0 1 0 8H7a3 3 0 0 0 0 6h10"/></>,gain:<><path d="m2 20 7-12 4 6 4-9 5 15H2Z"/><path d="m7 12 2 2 2-2"/></>};
 return <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>
}
function stageDetails(d:TourDay){
 const meals:string[]=[],stays:string[]=[],activities:string[]=[];
 for(const activity of d.activities){
  const parts=activity.split(" · ");
  for(const part of parts){
   const v=part.trim();
   // Surface only explicit meal and accommodation facts. Never infer a booked hotel or meal plan.
   if(/^(?:(?:welcome |farewell |final |packed )?(?:breakfast|lunch|dinner))(?:\s*(?:,|and|&|included|in\s|$))/i.test(v) && !/arrangements|depend|confirm|review/i.test(v))meals.push(v);
   else if(/^(?:overnight\b|accommodation\b|g[îi]te\b|riad\b|hotel\b|guesthouse\b|(?:mountain |boutique |kasbah )?(?:lodge|guesthouse|hotel)\b|(?:sahara )?desert camp\b)/i.test(v)&&!/depend|confirm|review/i.test(v))stays.push(v.replace(/^overnight\s+(?:in |at )?/i,""));
   else activities.push(v);
  }
 }
 return {meals:[...new Set(meals)],stays:[...new Set(stays)],activities:[...new Set(activities)]};
}
export function Itinerary({days,mappedStages=[]}:{days:TourDay[];mappedStages?:number[]}){
 return <ol className="stage-timeline" aria-label="Day by day itinerary">
 {days.map((d,i)=>{
  const {distance,ascent,highPoint}=stageMetrics(d); const {meals,stays,activities}=stageDetails(d);
  return <li className="timeline-stage" key={i}>
    <span className="timeline-stage-number" aria-hidden="true">{String(i+1).padStart(2,"0")}</span>
    <article className="timeline-stage-card">
     <span className="timeline-stage-kicker">{d.day||"Stage "+(i+1)}</span>
     <h3>{d.title}</h3>
     {d.place&&<p className="timeline-stage-place">{d.place}</p>}
     <div className="timeline-stage-metrics">
       {distance&&<span><StageIcon kind="route"/>{distance.max===0?"No planned cycling":formatRange(distance,"km")}</span>}
       {ascent&&ascent.max>0?<span><StageIcon kind="gain"/>{formatRange(ascent,"m","+")} climb</span>:null}
       {highPoint!==undefined&&<span>{formatNumber(highPoint)} m listed high point</span>}
     </div>
     {d.description&&<p className="timeline-stage-description">{d.description.replace(/\s*The distance and climbing shown are indicative planning ranges; the final route is confirmed with your group and may vary with conditions\.$/i,"")}</p>}
     {(stays.length>0||meals.length>0)&&<div className="timeline-stage-footer">
      {stays.length>0&&<span><StageIcon kind="stay"/><strong>Stay:</strong> {stays.join(" · ")}</span>}
      {meals.length>0&&<span><StageIcon kind="meals"/><strong>Meals:</strong> {meals.join(" · ")}</span>}
     </div>}
     {mappedStages.includes(i)&&<StageMapLink stage={i} title={d.day||"Stage "+(i+1)}/>}
     {activities.length>0&&<details className="timeline-stage-extra"><summary>Stage notes</summary><ul>{activities.map((a,j)=><li key={j}>{a}</li>)}</ul>{d.stats.filter(s=>/^Descent/i.test(s)).map(s=><p key={s}>{s.replace(/^Descent\s*/i,"Descent: ")}</p>)}</details>}
    </article>
   </li>
 })}
 </ol>
}
