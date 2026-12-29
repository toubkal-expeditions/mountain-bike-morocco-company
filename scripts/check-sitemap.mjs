// Compare the original, audited English sitemap with a running local or deployed build.
// Usage: node scripts/check-sitemap.mjs http://localhost:3000
import {readFile} from "node:fs/promises";
const root=new URL("../",import.meta.url);
const routes=JSON.parse(await readFile(new URL("data/english-sitemap-source.json",root),"utf8"));
const origin=(process.argv[2]||"http://localhost:3000").replace(/\/$/,"");
const redirectTargets={
 "/cycling-trips/trip/magic-carpet-trail-descent":"/cycling-trips/trip/magic-carpet-trail-descent-2-day",
 "/cycling-trips/trip/magic-carpet-trail-descent-2-days":"/cycling-trips/trip/magic-carpet-trail-descent-2-day",
};
const sitemapResponse=await fetch(origin+"/sitemap.xml");
if(!sitemapResponse.ok)throw new Error("Could not read the new sitemap ("+sitemapResponse.status+"). Start npm run dev or npm run start first.");
const xml=await sitemapResponse.text();
const canonicalPaths=new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1].replaceAll("&amp;","&")).pathname||"/"));
const failures=[],redirects=[];
let rendered=0;
for(let offset=0;offset<routes.length;offset+=8){
 await Promise.all(routes.slice(offset,offset+8).map(async path=>{
  try{
   const res=await fetch(origin+path,{redirect:"manual"});
   if(res.status===200&&canonicalPaths.has(path)){rendered++;await res.body?.cancel();}
   else if([301,308].includes(res.status)&&redirectTargets[path]){
    const destination=new URL(res.headers.get("location")||"",origin);
    const expected=redirectTargets[path];
    const targetRes=await fetch(origin+expected,{redirect:"manual"});
    await targetRes.body?.cancel();
    if(destination.pathname===expected&&canonicalPaths.has(expected)&&targetRes.status===200)redirects.push({path,target:expected});
    else failures.push(path+" incorrect redirect destination "+destination.pathname);
   } else failures.push(path+" HTTP "+res.status+(canonicalPaths.has(path)?"":" (not in the generated sitemap)"));
  }catch(e){failures.push(path+" "+e.message)}
 }));
}
console.log("Original English URLs checked:",routes.length);
console.log("Canonical pages returning HTTP 200:",rendered);
console.log("Verified permanent redirects:",redirects.length);
console.log("Generated canonical sitemap URLs:",canonicalPaths.size);
for(const r of redirects)console.log("✓ Redirect",r.path,"→",r.target);
if(failures.length){console.error("Failures:",failures);process.exitCode=1;}
else console.log("✓ Every audited English URL has a working page or known permanent redirect.");
