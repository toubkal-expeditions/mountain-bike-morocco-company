import type {MetadataRoute} from "next";
import {tours,destinations} from "@/data/catalog";
import {cyclingStyles,categoryUrl,tourUrl,destinationUrl} from "@/data/site";
import {englishContent} from "@/data/english-content";
import {siteUrl} from "@/lib/seo";
import {languageAlternates,localePath,translatedLocales,translatedPaths} from "@/data/locales";
export default function sitemap():MetadataRoute.Sitemap{
  const paths=new Set(["/","/cycling-trips","/destinations","/about","/contact","/journal","/events","/guides","/cycling-trips/from-marrakech","/cycling-trips/high-atlas",...cyclingStyles.map(s=>categoryUrl(s.id)),...tours.map(t=>tourUrl(t.id)),...destinations.map(d=>destinationUrl(d.id)),...englishContent.map(r=>r.path)]);
  // Only independently translated pages receive language-indexed canonical URLs.
  const english=[...paths].sort((a,b)=>a==="/"?-1:b==="/"?1:a.localeCompare(b,"en")).map(path=>{
   const languages=languageAlternates(path,siteUrl);return {url:siteUrl+path,...(languages?{alternates:{languages}}:{})};
  });
  const international=translatedLocales.flatMap(locale=>translatedPaths.filter(path=>path!=="/saved").map(path=>({url:siteUrl+localePath(locale.id,path),alternates:{languages:languageAlternates(path,siteUrl)!}})));
  return [...english,...international];
}
