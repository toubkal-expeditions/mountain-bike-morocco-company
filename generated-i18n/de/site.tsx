import * as Home from "./app/(english)/page";
import * as Contact from "./app/(english)/contact/page";
import * as About from "./app/(english)/about/page";
import * as Trips from "./app/(english)/cycling-trips/page";
import * as Category from "./app/(english)/cycling-trips/[category]/page";
import * as Trip from "./app/(english)/cycling-trips/trip/[slug]/page";
import * as Destinations from "./app/(english)/destinations/page";
import * as Destination from "./app/(english)/destinations/[slug]/page";
import * as Imlil from "./app/(english)/destinations/imlil/page";
import * as Guides from "./app/(english)/guides/page";
import * as Guide from "./app/(english)/[guide]/page";
import * as Journal from "./app/(english)/journal/page";
import * as Article from "./app/(english)/journal/[slug]/page";
import * as Events from "./app/(english)/events/page";
import * as Event from "./app/(english)/events/[slug]/page";
import * as Saved from "./app/(english)/saved/page";
import type {Metadata} from "next";
import type {ReactNode} from "react";
import {notFound} from "next/navigation";
import {languageAlternates,localePath} from "@/data/locales";
import seo from "@/data/seo-pages.json";
import paths from "@/data/api-localized-paths.json";
import {siteUrl} from "@/lib/seo";
import {MBMT} from "./translation";
export {default as Layout} from "./app/(english)/layout";
type Props={params:Promise<{segments?:string[]}>;searchParams:Promise<Record<string,string|string[]|undefined>>};
type P={default:(props:any)=>ReactNode|Promise<ReactNode>;metadata?:Metadata;generateMetadata?:(props:any)=>Metadata|Promise<Metadata>};
const pages=new Set<string>(paths);
const locale="de" as const;
export const metadata:Metadata={metadataBase:new URL(siteUrl),applicationName:"Mountain Bike Morocco",icons:{icon:[{url:"/favicon-96x96.png",sizes:"96x96",type:"image/png"}],apple:[{url:"/apple-touch-icon.png",sizes:"180x180",type:"image/png"}]},manifest:"/site.webmanifest"};
export function staticParams(){return paths.map(p=>({segments:p.split("/").filter(Boolean)}))}
function choose(segments:string[]):{module:P;params:Record<string,string>;path:string}{
 const p="/"+segments.join("/");
 if(!pages.has(p))notFound();
 const staticPages:Record<string,unknown>={"/":Home,"/contact":Contact,"/about":About,"/cycling-trips":Trips,"/destinations":Destinations,"/destinations/imlil":Imlil,"/guides":Guides,"/journal":Journal,"/events":Events,"/saved":Saved};
 let module:unknown=staticPages[p],params:Record<string,string>={};
 if(!module){
  if(segments[0]==="cycling-trips"&&segments[1]==="trip"){module=Trip;params.slug=segments[2]}
  else if(segments[0]==="cycling-trips"){module=Category;params.category=segments[1]}
  else if(segments[0]==="destinations"){module=Destination;params.slug=segments[1]}
  else if(segments[0]==="journal"){module=Article;params.slug=segments[1]}
  else if(segments[0]==="events"){module=Event;params.slug=segments[1]}
  else if(segments.length===1){module=Guide;params.guide=segments[0]}
  else notFound();
 }
 return {module:module as P,params,path:p};
}
export async function page(props:Props){
 const {segments=[]}=await props.params,r=choose(segments);
 return await r.module.default({params:Promise.resolve(r.params),searchParams:props.searchParams});
}
export async function pageMetadata(props:Props):Promise<Metadata>{
 const {segments=[]}=await props.params,r=choose(segments);
 const m=r.module.generateMetadata?await r.module.generateMetadata({params:Promise.resolve(r.params),searchParams:props.searchParams}):r.module.metadata||{};
 if(r.path==="/saved")return {...m,title:{absolute:MBMT("Saved Cycling Tours")+" | Mountain Bike Morocco"},robots:{index:false,follow:true}};
 const entry=(seo as Record<string,{title:string;description:string}>)[r.path];
 if(!entry)notFound();
 const raw=MBMT(entry.title),brand="Mountain Bike Morocco";
 const title=raw.includes(brand)?raw:(raw+" | "+brand).length<=88?raw+" | "+brand:raw;
 const description=MBMT(entry.description),canonical=siteUrl+localePath(locale,r.path);
 return {...m,title:{absolute:title},description,alternates:{canonical,languages:languageAlternates(r.path,siteUrl)},openGraph:{...m.openGraph,title,description,url:canonical,siteName:brand,locale:"de_DE",alternateLocale:["en_US","fr_FR","es_ES","it_IT"]},twitter:{...m.twitter,title,description}};
}
