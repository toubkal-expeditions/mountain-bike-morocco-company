// Check every canonical route in the new sitemap and old English URL coverage.
// Usage: node scripts/check-site-seo.mjs http://localhost:3000
// Read-only: no booking submissions or third-party requests.
import {readFile} from "node:fs/promises";
const project=new URL("../",import.meta.url);
const json=async file=>JSON.parse(await readFile(new URL(file,project),"utf8"));
const expected=await json("data/seo-pages.json");
const translations=await json("data/localized-content.json");
const categoryTranslations=await json("data/localized-categories.json");
const localeLang={fr:"fr",es:"es",it:"it",de:"de",nl:"nl",no:"nb",da:"da"};
const localePaths=new Map();
for(const [locale,copy] of Object.entries(translations)){
 for(const [suffix,section] of [["","home"],["/contact","contact"]]){
  const path="/"+locale+suffix;
  expected[path]={title:copy[section].seoTitle,description:copy[section].seoDescription};
  localePaths.set(path,{lang:localeLang[locale],copy:copy.form,isContact:section==="contact"});
 }
}
const categoryPaths=new Set();
for(const [locale,copy] of Object.entries(categoryTranslations)){
 const pages=[["/cycling-trips",copy.overview],...Object.entries(copy.categories).map(([id,c])=>["/cycling-trips/"+id,c])];
 for(const [path,c] of pages){
  categoryPaths.add(path);
  const translated="/"+locale+path;
  expected[translated]={title:c.title,description:c.seoDescription};
  localePaths.set(translated,{lang:localeLang[locale],isContact:false,isCategory:true});
 }
}
const tourPaths=new Set();
for(const [locale,copy] of Object.entries(await json("data/localized-tours.json"))){
 for(const [id,c] of Object.entries(copy.tours)){
  const path="/cycling-trips/trip/"+id; tourPaths.add(path);
  const translated="/"+locale+path;
  expected[translated]={title:c.title,description:c.intro};
  localePaths.set(translated,{lang:localeLang[locale],copy:translations[locale].form,isTour:true});
 }
}
const destinationPaths=new Set();
for(const [locale,copy] of Object.entries(await json("data/localized-destinations.json"))){
 const entries=[["/destinations",{title:copy.ui.seoTitle,description:copy.ui.seoDescription}],...Object.entries(copy.destinations).map(([id,d])=>["/destinations/"+id,{title:d.seoTitle,description:d.seoDescription}])];
 for(const [path,c] of entries){destinationPaths.add(path);const translated="/"+locale+path;expected[translated]=c;localePaths.set(translated,{lang:localeLang[locale],isDestination:true})}
}
const guidePaths=new Set();
for(const [locale,copy] of Object.entries(await json("data/localized-guides.json"))){
 for(const path of Object.keys(copy.guides)){guidePaths.add(path);const translated="/"+locale+path;expected[translated]={title:copy.ui.seoTitle,description:copy.ui.seoDescription};localePaths.set(translated,{lang:localeLang[locale],isGuide:true})}
}
const oldPaths=await json("data/english-sitemap-source.json");
const tourAliases=await json("data/aliases.json");
const aliases=Object.fromEntries(Object.entries(tourAliases).map(([a,b])=>["/cycling-trips/trip/"+a,"/cycling-trips/trip/"+b]));
Object.assign(aliases,{"/journal/family-holiday-morocco":"/journal/family-cycling-holidays-morocco","/journal/mountain-biking-morocco":"/journal/high-atlas-mtb-guide"});
const origin=(process.argv[2]||"http://localhost:3000").replace(/\/$/,"");
const errors=[],titles=new Map(),descriptions=new Map();
const decode=s=>s.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[0-9a-f]+);/gi,m=>{const value=m.slice(1,-1);if(value[0]==="#")return String.fromCodePoint(value[1].toLowerCase()==="x"?parseInt(value.slice(2),16):Number(value.slice(1)));return ({amp:"&",quot:'"',apos:"'",lt:"<",gt:">"})[value]||m});
const pathOf=url=>new URL(url,origin).pathname.replace(/\/$/,"")||"/";
const get=async path=>fetch(origin+path,{redirect:"manual",headers:{"User-Agent":"Googlebot"}});
const sitemap=await get("/sitemap.xml");
if(!sitemap.ok)throw new Error("Could not read sitemap.xml: HTTP "+sitemap.status);
const locations=[...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>decode(m[1]));
const paths=locations.map(pathOf),canonical=new Set(paths);
if(canonical.size!==paths.length)errors.push("Duplicate canonical URLs in sitemap.");
const fullUrl=new Map(locations.map(url=>[pathOf(url),url]));
const all=Object.keys(expected);
for(const path of all)if(!canonical.has(path))errors.push("Missing from sitemap: "+path);
for(const path of canonical)if(!expected[path])errors.push("No dedicated SEO record: "+path);
for(const path of oldPaths)if(!canonical.has(path)&&!aliases[path])errors.push("Original English path no longer covered: "+path);
let checked=0,forms=0,redirectCount=0;
const fields=["name","email","departureDate","cyclingType","groupSize","destination","tour","message"];
for(let offset=0;offset<paths.length;offset+=10){
 await Promise.all(paths.slice(offset,offset+10).map(async path=>{
  try{
   const res=await get(path);
   if(res.status!==200){errors.push(path+" returned "+res.status);await res.body?.cancel();return}
   const html=await res.text();
   const title=decode(html.match(/<title>([^<]+)<\/title>/)?.[1]||"");
   const desc=decode(html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1]||"");
   const link=decode(html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1]||"");
   if(!title||!desc)errors.push(path+" missing title or meta description");
   if(expected[path]&&desc!==expected[path].description)errors.push(path+" description does not match dedicated SEO record");
   if(expected[path]&&!title.startsWith(expected[path].title))errors.push(path+" title does not match dedicated SEO record");
   if(title&&titles.has(title.toLowerCase()))errors.push("Duplicate title: "+path+" and "+titles.get(title.toLowerCase()));
   else titles.set(title.toLowerCase(),path);
   if(desc&&descriptions.has(desc.toLowerCase()))errors.push("Duplicate description: "+path+" and "+descriptions.get(desc.toLowerCase()));
   else descriptions.set(desc.toLowerCase(),path);
   if(!link||new URL(link).href!==new URL(fullUrl.get(path)).href)errors.push(path+" incorrect canonical: "+link);
   for(const property of ["og:title","og:description","og:image","og:url"])if(!html.includes('property="'+property+'"'))errors.push(path+" missing "+property);
   if(/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html))errors.push(path+" is excluded from indexing");
   const local=localePaths.get(path);
   if(local&&!html.includes('<html lang="'+local.lang+'"'))errors.push(path+" incorrect HTML language");
   if(local||path==="/"||path==="/contact"||categoryPaths.has(path)||tourPaths.has(path)||destinationPaths.has(path)||guidePaths.has(path)){
    for(const language of ["en","fr","es","it","de","nl","nb","da","x-default"])if(!html.includes('hrefLang="'+language+'"')&&!html.toLowerCase().includes('hreflang="'+language.toLowerCase()+'"'))errors.push(path+" missing language alternate "+language);
   }
   if(local?.isGuide&&(!html.includes("localized-guide")||!html.includes("migration-faq-list")))errors.push(path+" missing localized guide content");
   if(local?.isCategory&&(!html.includes("category-local-edition")||!html.includes("premium-tour-card")||!html.includes("mbm-en-tag")))errors.push(path+" missing localized category or English tour disclosure");
   if(path.startsWith("/cycling-trips/trip/")||path.startsWith("/events/")||path==="/contact"||local?.isContact||local?.isTour){
    const form=html.match(/<form[^>]*enquiry-direct[^>]*>[\s\S]*?<\/form>/)?.[0]||"";
    if(!form||!fields.every(field=>form.includes('name="'+field+'"'))||!decode(form).includes(local?.copy.send||"Send booking enquiry"))errors.push(path+" missing direct enquiry form or fields");
    else forms++;
   }
   for(const match of html.matchAll(/<a\b[^>]*?href="([^"]+)"/g)){
    const href=decode(match[1]);
    if(!href.startsWith("/")||href.startsWith("//"))continue;
    const target=pathOf(href);
    if(target.startsWith("/assets/")||["/saved","/robots.txt","/sitemap.xml"].includes(target))continue;
    if(!canonical.has(target)&&!aliases[target])errors.push(path+" unknown internal link: "+href);
   }
   checked++;
  }catch(e){errors.push(path+" "+e.message)}
 }));
}
for(const [path,target] of Object.entries(aliases)){
 try{
  const res=await get(path);
  if(![301,308].includes(res.status)||pathOf(res.headers.get("location")||"/")!==target||!canonical.has(target))errors.push("Bad redirect: "+path+" => "+target);
  else redirectCount++;
  await res.body?.cancel();
 }catch(e){errors.push(path+" "+e.message)}
}
console.log("Original English sitemap URLs:",oldPaths.length);
console.log("Native translated pages:",localePaths.size);
console.log("Canonical pages rendered:",checked,"/ sitemap:",canonical.size);
console.log("Unique titles:",titles.size,"| unique descriptions:",descriptions.size);
console.log("Verified booking forms (tour, event and contact pages):",forms);
console.log("Verified permanent redirects:",redirectCount);
if(errors.length){console.error([...new Set(errors)].join("\n"));process.exitCode=1}
else console.log("✓ Canonical pages, metadata, internal links, redirects and booking forms passed.");
