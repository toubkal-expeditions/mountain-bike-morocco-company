import type {TourSummary} from "./types";

/** Use the published itinerary duration, never a guessed number from a route or name. */
export function tourDayPrefix(duration:string):string|null {
 const text=duration.split("/")[0].trim();
 const range=text.match(/^(\d+)\s*(?:to|or|[-–—])\s*(\d+)\s*days?\b/i);
 if(range)return Number(range[1])===Number(range[2])?`${Number(range[1])}-Day`:`${Number(range[1])}–${Number(range[2])}-Day`;
 if(/^one\s+(?:full\s+)?day\b/i.test(text))return "1-Day";
 const fixed=text.match(/^(\d+)\s*(?:full\s+)?days?\b/i);
 return fixed&&Number(fixed[1])>0?`${Number(fixed[1])}-Day`:null;
}

/** Only the visible tour hero changes; links, booking names and the catalogue stay intact. */
export function tourHeroTitle(t:Pick<TourSummary,"id"|"name"|"duration">):string {
 const prefix=tourDayPrefix(t.duration);
 if(!prefix)return t.name; // A bespoke trip has no fixed duration.
 let name=t.name.trim();
 // Move an existing, matching day count to the start instead of repeating it.
 const count=prefix.replace(/-Day$/,"");
 const escaped=count.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 const words=["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
 const spelled=words[Number(count)];
 const dayCount=new RegExp(`\\b(?:${escaped}${spelled?"|"+spelled:""})\\s*[-–—]?\\s*days?\\b`,"i");
 if(dayCount.test(name)){
  name=name.replace(dayCount,"").replace(/^\s*[-–—:,]+\s*/,"").replace(/\s*[-–—:,]+\s*$/,"").replace(/\s{2,}/g," ").trim();
 }
 // "1-Day ... Day Tour" is redundant; keep the actual tour name as natural English.
 if(prefix==="1-Day"){
  name=name.replace(/\bDay\s+(Tour|Trip|Ride|Experience)\b/gi,"$1").replace(/\bDay\s+(?=from\b)/gi,"");
 }
 // Use the company's requested display name for the original eight-day Atlas itinerary.
 if(t.id==="mountain-biking-atlas-mountains-8-day"&&name==="Mountain Biking Atlas Mountains")name="Mountain Biking Tour, Atlas Mountains";
 return `${prefix} ${name}`;
}
