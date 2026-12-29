import {pic} from "./site";
import type {Destination,TourSummary} from "./types";

type PlaceEditorial={headline:string;short:string;features:[string,string,string];photo:string;hero?:string;match:RegExp;focus:RegExp};
const placeEditorial:Record<string,PlaceEditorial>={
 "atlas-mountains":{headline:"Above the valleys, beyond the ordinary.",short:"Explore extraordinary high passes, terraced valleys and the mountain trails of the High Atlas.",features:["High mountain passes","Village trails & valley roads","Varied riding terrain"],photo:"8-day-morocco-cycling-tour-atlas-mountains",match:/high atlas|(?<!anti[- ])atlas mountains|imlil|toubkal|ouirgane|ouka[iï]meden|ourika/i,focus:/high atlas|(?<!anti[- ])atlas mountains/i},
 "imlil-toubkal":{headline:"The mountains we call home.",short:"Discover terraced fields, remarkable village trails and the rugged foothills around Imlil and Toubkal.",features:["Imlil village & foothills","Valley tracks & mountain trails","Local High Atlas knowledge"],photo:"imlil-cycling-adventure-tour",match:/\bimlil\b|\btoubkal\b/i,focus:/\bimlil\b/i},
 toubkal:{headline:"A ride beneath dramatic peaks.",short:"Experience the striking mountain landscapes and village routes of the Toubkal region.",features:["Toubkal foothills","Rugged mountain scenery","Altitude-aware route planning"],photo:"toubkal-adventure-cycling",hero:"atlas-mtb-tour-morocco",match:/\btoubkal\b|\bimlil\b/i,focus:/\btoubkal\b/i},
 "anti-atlas":{headline:"Wild landscapes. A quieter road.",short:"Ride through rocky hills, dry valleys and the remarkable scenery of Morocco’s Anti-Atlas.",features:["Rocky hills & valleys","Quiet roads & remote tracks","Tafraoute & southern landscapes"],photo:"anti-atlas-morocco-cycling-tour",match:/anti[- ]atlas|tafraoute|saghro/i,focus:/anti[- ]atlas|tafraoute/i},
 marrakech:{headline:"Beyond the city, a world of discovery.",short:"Leave the Red City behind for open countryside, quiet foothills and memorable cycling escapes.",features:["Marrakech departure options","Rural roads & foothills","Day rides & longer escapes"],photo:"atlas-mountains-bike-trip-from-marrakech",match:/marrakech|marrakesh/i,focus:/marrakech|marrakesh/i},
 "agafay-desert":{headline:"Where the hills meet the horizon.",short:"Discover Agafay’s rocky desert tracks, wide horizons and views towards the Atlas.",features:["Rocky desert tracks","Open Atlas views","Day & multi-region rides"],photo:"ebike-team-agafay-desert-track",match:/agafay|takerkoust/i,focus:/agafay/i},
 "sahara-desert":{headline:"A journey into the great south.",short:"Explore remote desert-edge roads, wide valleys and the changing landscapes of southern Morocco.",features:["Desert-edge tracks","Oases & dry valleys","Multi-region expeditions"],photo:"sahara-desert-cycling-expeditions",match:/sahara|southern morocco|south morocco|draa|merzouga|erg chebbi|pre-saharan|skoura|dades/i,focus:/sahara|southern morocco|south morocco|merzouga|draa/i},
 "atlantic-coast":{headline:"A different rhythm, by the ocean.",short:"Discover coastal communities, open countryside and quieter cycling routes near the Atlantic.",features:["Essaouira & coastal villages","Open roads & rural tracks","Ocean air & slower travel"],photo:"essaouira-cycling-holiday",match:/atlantic|essaouira|sidi kaouki|legzira|imsouane|agadir/i,focus:/atlantic|essaouira|sidi kaouki/i},
};
export function destinationEditorial(d:Destination){
 return placeEditorial[d.id]||{headline:d.introTitle||"Discover this region by bike.",short:d.description,features:[d.tag,"Private itineraries","Local guidance"] as [string,string,string],photo:"8-day-morocco-cycling-tour-atlas-mountains",match:/$a/,focus:/$a/}
}
export function destinationHero(d:Destination){const e=destinationEditorial(d);return e.hero?pic(e.hero):d.hero||d.image;}
// Match only regions explicitly named in the original tour title/destination fields.
export function destinationTours(d:Destination,tours:TourSummary[]){
 const e=destinationEditorial(d);
 return tours.filter(t=>e.match.test(t.name+" "+t.destination)).sort((a,b)=>Number(e.focus.test(b.name))-Number(e.focus.test(a.name)));
}
