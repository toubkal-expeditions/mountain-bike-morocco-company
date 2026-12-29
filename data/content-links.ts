import type {Article} from "./types";
// Keep the old source URLs as provenance while using local Next.js routes for visitors.
export const journalAliases:Record<string,string>={
 "/journal/family-holiday-morocco":"/journal/family-cycling-holidays-morocco",
 "/journal/mountain-biking-morocco":"/journal/high-atlas-mtb-guide",
};
export function articlePath(article:Article):string{
 const path=new URL(article.source,"https://mountain-bike-morocco.com").pathname.replace(/\/$/,"")||"/";
 return journalAliases[path]||path;
}
