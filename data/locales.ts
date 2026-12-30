import apiLocalizedPaths from "./api-localized-paths.json";
const allLocales=[
 {id:"en",flag:"🇬🇧",code:"EN",name:"English",lang:"en",og:"en_US"},
 {id:"fr",flag:"🇫🇷",code:"FR",name:"Français",lang:"fr",og:"fr_FR"},
 {id:"es",flag:"🇪🇸",code:"ES",name:"Español",lang:"es",og:"es_ES"},
 {id:"it",flag:"🇮🇹",code:"IT",name:"Italiano",lang:"it",og:"it_IT"},
 {id:"de",flag:"🇩🇪",code:"DE",name:"Deutsch",lang:"de",og:"de_DE"},
 {id:"nl",flag:"🇳🇱",code:"NL",name:"Nederlands",lang:"nl",og:"nl_NL"},
 {id:"no",flag:"🇳🇴",code:"NO",name:"Norsk",lang:"nb",og:"nb_NO"},
 {id:"da",flag:"🇩🇰",code:"DA",name:"Dansk",lang:"da",og:"da_DK"}
] as const;
export const locales: ReadonlyArray<(typeof allLocales)[number]> = allLocales.filter(l=>l.id!=="no"&&l.id!=="da"&&l.id!=="nl");
export type Locale=typeof locales[number]["id"];
export type TranslatedLocale=Exclude<Locale,"en">;
export const translatedLocales=locales.filter(l=>l.id!=="en");
// This manifest lists only complete, independently translated pages. Expand it in the next batch.
export const categoryIds=["mtb","e-mtb","gravel","road","luxury","private-groups","family-mtb","from-marrakech","high-atlas"] as const;
export const translatedTourIds=["atlas-singletrack-mountain-bike-tour-6-day","atlas-mountains-e-bike-tour-4-day","atlas-mountains-gravel-ride-4-day","atlas-mountains-road-cycling-tour-4-day"] as const;
export function tourIdForPath(path:string){return translatedTourIds.find(id=>path==="/cycling-trips/trip/"+id)}
export const destinationIds=["atlas-mountains","imlil-toubkal","toubkal","anti-atlas","marrakech","agafay-desert","sahara-desert","atlantic-coast"] as const;
export function destinationIdForPath(path:string){return destinationIds.find(id=>path==="/destinations/"+id)}
export const translatedGuidePaths=["/destinations/imlil"] as const;
export const translatedPaths=[...new Set([...apiLocalizedPaths,"/","/contact","/cycling-trips","/destinations",...translatedGuidePaths,...destinationIds.map(id=>`/destinations/${id}` as const),...categoryIds.map(id=>`/cycling-trips/${id}` as const),...translatedTourIds.map(id=>`/cycling-trips/trip/${id}` as const)])];
export function categoryIdForPath(path:string){return categoryIds.find(id=>path==="/cycling-trips/"+id)}
export type TranslatedPath=typeof translatedPaths[number];
export function isTranslatedPath(path:string):path is TranslatedPath{return (translatedPaths as readonly string[]).includes(path)}
export function localePath(locale:Locale,path:string){
 return locale==="en"?path:"/"+locale+(path==="/"?"":path);
}
export function splitLocalePath(pathname:string):{locale:Locale;path:string}{
 const parts=pathname.split("/").filter(Boolean);
 const match=translatedLocales.find(l=>l.id===parts[0]);
 return match?{locale:match.id,path:"/"+parts.slice(1).join("/")}:{locale:"en",path:pathname||"/"};
}
export function languageAlternates(path:string,siteUrl:string):Record<string,string>|undefined{
 if(!isTranslatedPath(path))return undefined;
 return Object.fromEntries([...locales.map(l=>[l.lang,siteUrl+localePath(l.id,path)]),["x-default",siteUrl+path]]);
}
