import type {Metadata} from "next";
import {company} from "@/data/site";
import {languageAlternates} from "@/data/locales";
import pages from "@/data/seo-pages.json";

export const siteUrl=(process.env.NEXT_PUBLIC_SITE_URL||company.originalWebsite).replace(/\/$/,"");
const entries:Record<string,{title:string;description:string}>=pages;
export function pageMetadata(title:string,description:string,path:string,image?:string):Metadata {
 const canonicalPath=path==="/"?"/":path.replace(/\/$/,"");
 const record=entries[canonicalPath];
 const pageTitle=record?.title||title;
 const pageDescription=record?.description||description;
 // Include the brand where it fits naturally; never repeat it or obscure the specific page subject.
 const branded=pageTitle.includes(company.name)?pageTitle:pageTitle+" | "+company.name;
 const finalTitle=branded.length<=77||canonicalPath==="/"?branded:pageTitle;
 const canonical=siteUrl+canonicalPath;
 return {
  title:{absolute:finalTitle},
  description:pageDescription,
  alternates:{canonical,languages:languageAlternates(canonicalPath,siteUrl)},
  openGraph:{title:finalTitle,description:pageDescription,url:canonical,siteName:company.name,locale:"en_US",type:canonicalPath.startsWith("/journal/")?"article":"website",...(image?{images:[{url:image,alt:pageTitle}]}:{})},
  twitter:{card:"summary_large_image",title:finalTitle,description:pageDescription,...(image?{images:[image]}:{})},
 };
}
