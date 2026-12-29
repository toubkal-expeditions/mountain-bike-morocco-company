import translations from "./localized-destinations.json";
import type {TranslatedLocale} from "./locales";
export type DestinationId=keyof typeof translations.fr.destinations;
export type DestinationLocaleUI=typeof translations.fr.ui;
export function destinationLocale(locale:TranslatedLocale){return translations[locale]}
export function destinationMetadata(locale:TranslatedLocale,id?:DestinationId){
 const {ui,destinations}=destinationLocale(locale);
 if(!id)return {title:ui.indexTitle,seoTitle:ui.seoTitle,seoDescription:ui.seoDescription};
 const d=destinations[id];
 return {title:d.name,seoTitle:d.seoTitle,seoDescription:d.seoDescription};
}
