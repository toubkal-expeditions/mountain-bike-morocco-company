import translations from "./localized-categories.json";
import type {TranslatedLocale} from "./locales";
export type CategoryLocaleCopy=typeof translations.fr;
export type CategoryUI=CategoryLocaleCopy["ui"];
export type LocalizedCategoryId=keyof CategoryLocaleCopy["categories"];
export type LocalizedCategoryCopy=CategoryLocaleCopy["categories"][LocalizedCategoryId];
const data:Record<TranslatedLocale,CategoryLocaleCopy>=translations;
export function categoryLocale(locale:TranslatedLocale){return data[locale]}
export type LocalizedCatalogueCopy={ui:CategoryUI;styles:Record<string,string>;overviewHref:string;lang:string;tours?:Record<string,{name:string;intro:string;href:string}>};
