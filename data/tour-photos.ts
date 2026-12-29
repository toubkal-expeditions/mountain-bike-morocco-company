import type {Tour} from "./types";
import {cyclingStyles} from "./site";
export type RidePhoto={src:string;context:"tour"|"collection"};
// Preserve this tour's own available assets first. Supplement sparse galleries
// only with clearly identified collection imagery from the company's library.
export function ridePhotos(t:Tour,catalog:Tour[]):RidePhoto[]{
 const selected:RidePhoto[]=[];
 function add(src:string|undefined,context:RidePhoto["context"]){
  if(src&&selected.length<3&&!selected.some(p=>p.src===src))selected.push({src,context});
 }
 for(const src of [t.hero||t.image,...(t.gallery||[]),...(t.days||[]).map(d=>d.image),t.image])add(src,"tour");
 const category=t.categories[0];
 for(const other of catalog.filter(x=>x.id!==t.id&&x.categories.includes(category)&&x.destination===t.destination))add(other.image,"collection");
 add(cyclingStyles.find(s=>s.id===category)?.image,"collection");
 for(const other of catalog.filter(x=>x.id!==t.id&&x.categories.includes(category)))add(other.image,"collection");
 return selected;
}
