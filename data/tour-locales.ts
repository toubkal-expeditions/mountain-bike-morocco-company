import translations from "./localized-tours.json";
import {localePath,type TranslatedLocale} from "./locales";
export type TourLocaleUI=typeof translations.fr.ui;
export type LocalizedTourId=keyof typeof translations.fr.tours;
const data=translations;
export function tourLocale(locale:TranslatedLocale){return data[locale]}
export function localTourCards(locale:TranslatedLocale){
 return Object.fromEntries(Object.entries(data[locale].tours).map(([id,t])=>[id,{name:t.title,intro:t.intro,href:localePath(locale,"/cycling-trips/trip/"+id)}]));
}
