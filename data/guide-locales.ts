import data from "./localized-guides.json";
import type {TranslatedLocale} from "./locales";
import type {GuideRecord} from "./english-content";
export type GuideUI=typeof data.fr.ui;
const guides=data as unknown as Record<TranslatedLocale,{ui:GuideUI;guides:Record<string,GuideRecord>}>;
export function guideLocale(locale:TranslatedLocale){return guides[locale]}
export function localizedGuideAt(locale:TranslatedLocale,path:string){return guides[locale].guides[path]}
