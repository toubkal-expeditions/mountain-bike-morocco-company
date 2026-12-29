import content from "./localized-content.json";
import type {TranslatedLocale} from "./locales";
export type EnquiryCopy={
 heading:string;compactHeading:string;intro:string;name:string;namePlaceholder:string;email:string;date:string;group:string;chooseGroup:string;groupLabels:string[];
 cycling:string;chooseStyle:string;cyclingLabels:string[];destination:string;destinationPlaceholder:string;tour:string;tourPlaceholder:string;message:string;messagePlaceholder:string;
 send:string;sending:string;success:string;successText:string;error:string;errorText:string;privacy:string;alternatives:string;emailUs:string;whatsapp:string;
};
export const englishEnquiry:EnquiryCopy={
 heading:"Tell us about your journey",compactHeading:"Plan your Morocco adventure",intro:"Share your preferences for a personalised itinerary and quote. Fields marked * are required.",name:"Full name",namePlaceholder:"Your full name",email:"Email address",date:"Departure date",group:"Group size",chooseGroup:"Select group size",groupLabels:["1 rider","2 riders","3–4 riders","5–8 riders","9+ riders"],cycling:"Cycling style",chooseStyle:"Select a cycling style",cyclingLabels:["Mountain Bike","E-MTB Tour","Gravel Cycling","Road Cycling","Mixed Cycling Tour","Not sure yet"],destination:"Preferred destination",destinationPlaceholder:"e.g. Atlas Mountains, Agafay",tour:"Tour or event name (if known)",tourPlaceholder:"Your selected tour or event",message:"Your message",messagePlaceholder:"Tell us about your group, riding experience, bike hire and any questions.",send:"Send booking enquiry",sending:"Sending enquiry…",success:"Thank you. Your enquiry has been sent.",successText:"Our team will get back to you about your trip.",error:"We couldn’t confirm delivery.",errorText:"Your details are still here. Please try again or send your enquiry using one of the options below.",privacy:"No payment is taken. Your details are used to respond to your trip enquiry; your booking is not confirmed yet.",alternatives:"Prefer to contact us directly?",emailUs:"Email us",whatsapp:"WhatsApp"
};
export type NavCopy={home:string;tours:string;destinations:string;guides:string;events:string;about:string;journal:string;contact:string;menu:string;close:string;saved:string;availability:string;localTeam:string;skip:string;englishNotice:string;browse:string;footerTitle:string;footerText:string;rights:string;mainNav:string;breadcrumb:string;whatsapp:string};
type PairList=string[][];
export type HomeCopy={seoTitle:string;seoDescription:string;kicker:string;title:string;intro:string;collectionsTitle:string;collectionsIntro:string;disciplines:PairList;regionsTitle:string;regionsIntro:string;regions:PairList;teamTitle:string;teamText:string;benefits:PairList;ctaTitle:string;ctaText:string};
export type ContactCopy={seoTitle:string;seoDescription:string;kicker:string;title:string;intro:string;heading:string;explanation:string;details:string[];stepsTitle:string;steps:PairList;questionsTitle:string;questions:PairList;cta:string};
export type LocaleCopy={nav:NavCopy;home:HomeCopy;contact:ContactCopy;form:EnquiryCopy};
const copies:Record<TranslatedLocale,LocaleCopy>=content;
export function localeCopy(id:TranslatedLocale){return copies[id]}
