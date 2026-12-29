// Audit the original MTB Guides navigation and every migrated guide page.
// Run with Next.js running: node scripts/check-guides.mjs http://localhost:3000
import {readFile} from "node:fs/promises";
const origin=(process.argv[2]||"http://localhost:3000").replace(/\/$/,"");
const menuPaths=[
 "/guides","/mountain-bike-tours-from-marrakech","/atlas-mountains-mtb-tours",
 "/private-mountain-bike-tours-morocco","/beginner-mountain-biking-morocco",
 "/one-day-mtb-trips-from-marrakech","/cycling-trips/e-mtb","/gravel-bike-tours-morocco",
 "/road-cycling-tours-morocco","/atlas-mountain-bike-trails","/singletrack-mtb-atlas-mountains",
 "/e-bike-tour-atlas-mountains","/enduro-mtb-biking-tour-morocco",
 "/gravel-bike-tour-in-the-high-atlas-mountains","/guided-mountain-bike-holidays-morocco",
 "/luxury-mountain-biking-tour","/morocco-cycling-holidays-2027-2028",
 "/mountain-biking-atlas-mountains","/cycling-holiday-morocco","/atlas-mountains-road-cycling-tour"
];
const records=JSON.parse(await readFile(new URL("../data/english-content.json",import.meta.url),"utf8")).filter(r=>r.kind==="guide");
const expected=new Set([...records.map(r=>r.path),...menuPaths]);
const failures=[];
const homeResponse=await fetch(origin+"/");
if(!homeResponse.ok)throw new Error("Start the website before auditing guides. Home HTTP "+homeResponse.status);
const home=await homeResponse.text();
for(const path of menuPaths)if(!home.includes('href="'+path+'"'))failures.push("Missing navigation link: "+path);
const index=await fetch(origin+"/guides");
const indexHtml=await index.text();
for(const {path} of records)if(!indexHtml.includes('href="'+path+'"'))failures.push("Missing guide index link: "+path);
const sitemapResponse=await fetch(origin+"/sitemap.xml");
if(!sitemapResponse.ok)throw new Error("Sitemap could not be read");
const urls=new Set([...((await sitemapResponse.text()).matchAll(/<loc>(.*?)<\/loc>/g))].map(m=>new URL(m[1].replaceAll("&amp;","&")).pathname));
const paths=[...expected];let passed=0;
for(let i=0;i<paths.length;i+=6){
 await Promise.all(paths.slice(i,i+6).map(async path=>{
  try{
   const res=await fetch(origin+path,{redirect:"manual"});
   const html=await res.text();
   if(res.status!==200||!html.includes("<h1")||!urls.has(path)){
    failures.push(path+" HTTP "+res.status+(!urls.has(path)?" (not in sitemap)":""));
   }else passed++;
  }catch(e){failures.push(path+" "+e.message)}
 }));
}
console.log("MTB Guides menu links:",menuPaths.length);
console.log("Guide detail records:",records.length);
console.log("Verified guide-related URLs:",passed+"/"+paths.length);
if(failures.length){console.error(failures.join("\n"));process.exitCode=1}
else console.log("✓ All MTB guide menu links and guide index pages work and appear in the English sitemap.");
