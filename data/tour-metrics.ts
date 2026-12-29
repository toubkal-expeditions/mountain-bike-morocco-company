import type {Tour, TourDay, TourMetrics, RideRange} from "./types";

const quantity=/([0-9][0-9,]*(?:\.[0-9]+)?)(?:\s*[–—-]\s*([0-9][0-9,]*(?:\.[0-9]+)?))?/;
const number=(v:string)=>Number(v.replace(/,/g,""));
const value=(s:string,unit:"km"|"m"):RideRange|undefined=>{
 const text=s.split("·")[0];
 if(/no (?:planned ride|cycling)/i.test(text))return {min:0,max:0};
 // Units, including zero, must be present; missing/null is never converted to zero.
 const match=text.match(new RegExp(quantity.source+"\\s*"+unit+"\\b","i"));
 if(!match)return undefined;
 const min=number(match[1]),max=match[2]?number(match[2]):min;
 if(!Number.isFinite(min)||!Number.isFinite(max)||min<0||max<min)return undefined;
 return {min:/optional/i.test(text)?0:min,max,optional:/optional/i.test(text)||undefined};
};
export function stageMetrics(day:TourDay){
 const distance=value(day.stats.find(s=>/^Ride distance/i.test(s))?.replace(/^Ride distance\s*/i,"")||"","km");
 const ascent=value(day.stats.find(s=>/^Elevation gain/i.test(s))?.replace(/^Elevation gain\s*/i,"")||"","m");
 const high=day.stats.join(" ").match(/high point[^·]*?([0-9][0-9,]*)\s*m\b/i);
 return {distance,ascent:ascent??(distance?.max===0?{min:0,max:0}:undefined),highPoint:high?number(high[1]):undefined};
}
function total(ranges:(RideRange|undefined)[]):RideRange|undefined {
 if(!ranges.length||ranges.some(r=>!r))return undefined;
 return ranges.reduce<RideRange>((sum,r)=>({min:sum.min+r!.min,max:sum.max+r!.max,optional:sum.optional||r!.optional||undefined}),{min:0,max:0});
}
export function tourMetrics(t:Tour):TourMetrics {
 const stages=t.days?.map(stageMetrics)||[], highs=stages.flatMap(s=>s.highPoint===undefined?[]:[s.highPoint]);
 return {distance:total(stages.map(s=>s.distance)),ascent:total(stages.map(s=>s.ascent)),highPoint:highs.length?Math.max(...highs):undefined};
}
export const formatNumber=(n:number)=>new Intl.NumberFormat("en-GB",{maximumFractionDigits:1}).format(n);
export function formatRange(range:RideRange|undefined,unit:string,prefix=""){
 if(!range)return "—";
 return prefix+formatNumber(range.min)+(range.max===range.min?"":"–"+formatNumber(range.max))+" "+unit;
}
export function difficultyLabel(d?:string){
 if(!d)return "To confirm";
 if(/moderate to challenging|moderate to hard/i.test(d))return "Moderate–hard";
 if(/easy to moderate|beginner to intermediate/i.test(d))return "Easy–moderate";
 if(/intermediate to (?:advanced|experienced)/i.test(d))return "Intermediate–advanced";
 if(/challenging|advanced|experienced|technical/i.test(d))return "Challenging";
 if(/moderate|intermediate/i.test(d))return "Moderate";
 if(/easy|beginner/i.test(d))return "Easy";
 return "To confirm";
}
export function terrainLabel(categories:string[]){
 const primary=categories.find(c=>["mtb","e-mtb","gravel","road"].includes(c));
 return primary==="mtb"?"Mountain trails & tracks":primary==="e-mtb"?"Mountain tracks & trails":primary==="gravel"?"Gravel tracks & roads":primary==="road"?"Paved roads & mountain passes":"Tailored to your chosen route";
}
