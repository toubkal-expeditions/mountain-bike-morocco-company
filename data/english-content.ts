import content from "./english-content.json";
import type {Article} from "./types";
export type Inline=string|{text:string;href:string};
export type Picture={src:string;alt:string};
export type Fact={label:string;value:string};
export type Block=
 | {kind:"p";parts:Inline[]}
 | {kind:"heading";text:string;level:number}
 | {kind:"list";ordered:boolean;items:Inline[][]}
 | {kind:"facts";items:Fact[]}
 | {kind:"table";rows:string[][];header:boolean}
 | {kind:"faq";question:string;content:Block[]}
 | {kind:"image";src:string;alt:string;caption?:string}
 | {kind:"card";title:string;description:string;image?:Picture;href?:string;items?:string[]}
 | {kind:"tour";id:string}
 | {kind:"link";href:string;text:string}
 | {kind:"quote";text:string};
export type ContentSection={id:string;title:string;blocks:Block[];tone?:"standard"|"dark"|"note"};
type Base={path:string;slug:string;title:string;description:string;image:Picture};
export type JournalRecord=Base&{kind:"journal";intro:Block[];sections:ContentSection[];related:string[]};
export type GuideRecord=Base&{kind:"guide";topic:string;sections:ContentSection[]};
export type Stage={day:string;title:string;place:string;note:string;facts:Fact[];description:Inline[][];items:string[];image?:Picture};
export type EventRecord=Base&{kind:"event";facts:Fact[];overview:Block[];highlights:string[];stages:Stage[];inclusions:{title:string;items:string[]}[];preparation:Block[];faqs:Block[];related:string[]};
export type ContentRecord=JournalRecord|GuideRecord|EventRecord;
export const englishContent=content as unknown as ContentRecord[];
export const journalRecords=englishContent.filter((x):x is JournalRecord=>x.kind==="journal");
export const eventRecords=englishContent.filter((x):x is EventRecord=>x.kind==="event");
export const guideRecords=englishContent.filter((x):x is GuideRecord=>x.kind==="guide");
export const contentAt=(path:string)=>englishContent.find(x=>x.path===path);
export const asArticle=(r:ContentRecord):Article=>({name:r.title,description:r.description,image:r.image.src,source:"https://mountain-bike-morocco.com"+r.path});
