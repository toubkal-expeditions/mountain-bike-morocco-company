// Shared source catalogue for all localized category pages.
import {cyclingStyles,pic} from "./site";
import {tours,tourSummaries,summarize} from "./catalog";
import {categoryEditorial} from "./category-editorial";
import type {LocalizedCategoryId} from "./category-locales";
const regional={
 "from-marrakech":{image:pic("atlas-mountains-bike-trip-from-marrakech"),match:(t:typeof tours[number])=>/marrakech|marrakesh/i.test([t.name,t.destination,t.days?.[0]?.place,t.days?.[0]?.title].join(" "))},
 "high-atlas":{image:pic("singletrack-mtb-atlas-mountains"),match:(t:typeof tours[number])=>/high atlas|(?<!anti[- ])atlas mountains|imlil|toubkal/i.test(t.destination+" "+t.name)},
};
const coverImages:Record<LocalizedCategoryId,string>={
 mtb:"atlas-to-desert-biking-tour","e-mtb":"e-mtb-tour-holiday-morocco",gravel:"gravel-adventure-cycling-morocco",road:"road-cycling-holiday-morocco",luxury:"luxury-cycling-holiday-trip-morocco","private-groups":"group-cycling-morocco","family-mtb":"group-adventure-cycling-morocco","from-marrakech":"mountain-bike-morocco-hero","high-atlas":"atlas-mtb-tour-morocco"
};
const introImages:Partial<Record<LocalizedCategoryId,string>>={road:"road-bike-tour-morocco",luxury:"morocco-luxury-bike-tour","family-mtb":"atlas-valley-cycling-morocco"};
export function categoryCollection(id:LocalizedCategoryId){
 const region=Object.hasOwn(regional,id)?regional[id as keyof typeof regional]:undefined;
 const style=cyclingStyles.find(s=>s.id===id);
 const image=region?.image||style!.image;
 return {id,image,cover:pic(coverImages[id]),introImage:introImages[id]?pic(introImages[id]!):image,content:categoryEditorial[id],tours:region?tours.filter(region.match).map(summarize):tourSummaries.filter(t=>t.categories.includes(id)),regional:!!region};
}
