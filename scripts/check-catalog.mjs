// Validate every content record and local image path: npm test
import fs from "node:fs";
import path from "node:path";
const load = name => JSON.parse(fs.readFileSync(new URL("../data/"+name+".json",import.meta.url),"utf8"));
const tours=load("tours"), destinations=load("destinations"), journal=load("journal"), events=load("events"), aliases=load("aliases"), sizes=load("image-sizes");
const errors=[];
const ids=new Set();
for(const t of tours){
  if(ids.has(t.id))errors.push("Duplicate tour ID: "+t.id);ids.add(t.id);
  for(const field of ["id","name","description","duration","destination","categories"])if(!t[field]||!t[field].length)errors.push(t.id+" missing "+field);
}
for(const [alias,target] of Object.entries(aliases)){
  if(!ids.has(target)||ids.has(alias))errors.push("Invalid alias: "+alias);
}
for(const item of [...tours,...destinations,...journal,...events]){
  const photos=[item.image,item.hero,item.routeMap,...(item.gallery||[]),...(item.days||[]).map(d=>d.image)].filter(Boolean);
  for(const photo of photos){
    if(!fs.existsSync(path.resolve("public",photo.replace(/^\//,""))))errors.push(item.name+" missing image "+photo);
    if(!sizes[photo]&&!item.routeMap)errors.push(item.name+" missing image dimensions "+photo);
  }
}
const homeData=fs.readFileSync(new URL("../data/home.ts",import.meta.url),"utf8");
const homePage=fs.readFileSync(new URL("../app/(english)/page.tsx",import.meta.url),"utf8");
for(const list of homeData.matchAll(/(?:popularIds=|ids:)\[([^\]]+)\]/g)) {
  for(const id of list[1].matchAll(/"([^"]+)"/g)) if(!ids.has(id[1])) errors.push("Homepage tour missing: "+id[1]);
}
for(const match of (homeData+"\n"+homePage).matchAll(/pic\("([^"]+)"\)/g)){
  const photo="/assets/images/"+match[1]+".webp";
  if(!fs.existsSync(path.resolve("public",photo.slice(1)))) errors.push("Homepage photo missing: "+photo);
}
const geography=load("route-geography");
for(const [id,location] of Object.entries(geography.locations)){
 if(location.id!==id||!location.name||!Number.isFinite(location.lat)||!Number.isFinite(location.lon)||location.lat<26||location.lat>37||location.lon< -14||location.lon>0)errors.push("Invalid route location: "+id);
}
for(const [id,stages] of Object.entries(geography.routes)){
 const tour=tours.find(t=>t.id===id);
 if(!tour){errors.push("Unknown route tour: "+id);continue}
 for(const stage of stages)if(!Number.isInteger(stage.stage)||stage.stage<0||stage.stage>=(tour.days||[]).length||stage.ids.some(place=>!geography.locations[place]))errors.push("Invalid route stage: "+id);
}
if(!geography.land.length||geography.land.some(ring=>ring.length<3||ring.some(p=>p.length!==2||p.some(v=>!Number.isFinite(v)))))errors.push("Invalid map coastline data");
if(errors.length){console.error(errors.join("\n"));process.exit(1)}
console.log(`Validated ${tours.length} tours, ${destinations.length} destinations, ${events.length} events and ${journal.length} journal entries. All referenced photos exist.`);
