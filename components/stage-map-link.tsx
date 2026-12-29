"use client";
export function StageMapLink({stage,title,label="View stage on map"}:{stage:number;title:string;label?:string}){
 return <a className="stage-map-link" href="#route" onClick={()=>window.dispatchEvent(new CustomEvent("mbm:show-stage",{detail:stage}))} aria-label={label+": "+title}>{label} <span aria-hidden="true">↗</span></a>
}
