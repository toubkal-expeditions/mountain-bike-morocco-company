"use client";
import Link from "@/components/no-prefetch-link";
import {usePathname} from "next/navigation";
import {useEffect,useId,useRef,useState} from "react";
import {isTranslatedPath,localePath,locales,splitLocalePath} from "@/data/locales";
import type {Locale} from "@/data/locales";

const choose:Record<Locale,string>={en:"Choose language",fr:"Choisir la langue",es:"Elegir idioma",it:"Scegli la lingua",de:"Sprache wählen",nl:"Taal kiezen",no:"Velg språk",da:"Vælg sprog"};
const homeNote:Record<Locale,string>={en:"Translation not yet available for this page. Select a language to visit its homepage.",fr:"Cette page n’est pas encore traduite. Choisissez une langue pour accéder à son accueil.",es:"Esta página aún no está traducida. Elige un idioma para ir a su inicio.",it:"Questa pagina non è ancora tradotta. Scegli una lingua per visitare la sua home.",de:"Diese Seite ist noch nicht übersetzt. Wählen Sie eine Sprache für deren Startseite.",nl:"Deze pagina is nog niet vertaald. Kies een taal om naar de startpagina te gaan.",no:"Denne siden er ikke oversatt ennå. Velg et språk for å åpne startsiden.",da:"Denne side er endnu ikke oversat. Vælg et sprog for at åbne forsiden."};
export function LanguageSelector({onOpen}:{onOpen?:()=>void}){
 const pathname=usePathname(),{locale,path}=splitLocalePath(pathname);
 const active=locales.find(l=>l.id===locale)!;
 const [open,setOpen]=useState(false);
 const button=useRef<HTMLButtonElement>(null),wrapper=useRef<HTMLDivElement>(null),id=useId();
 useEffect(()=>{setOpen(false)},[pathname]);
 useEffect(()=>{
  if(!open)return;
  const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!wrapper.current?.contains(e.target))setOpen(false)};
  const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);button.current?.focus()}};
  document.addEventListener("pointerdown",outside);document.addEventListener("keydown",key);
  return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",key)};
 },[open]);
 const translated=isTranslatedPath(path);
 return <div className="mbm-language" ref={wrapper}>
  <button className="mbm-language-trigger" ref={button} type="button" aria-label={choose[locale]+": "+active.name} aria-expanded={open} aria-controls={id} onClick={()=>{if(!open)onOpen?.();setOpen(v=>!v)}}>
   <svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" fill="none" strokeWidth="1.65" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.4 3.6 3.4 14.4 0 18M12 3c-3.4 3.6-3.4 14.4 0 18"/></svg><span>{active.code}</span><svg viewBox="0 0 16 16" width="12" height="12" stroke="currentColor" fill="none" strokeWidth="1.7" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
  </button>
  <div id={id} className="mbm-language-panel" hidden={!open}>
   <div className="mbm-language-heading">{choose[locale]}</div>
   {!translated&&<p className="mbm-language-note">{homeNote[locale]}</p>}
   <ul>{locales.map(l=>{
    const target=l.id==="en"||translated?localePath(l.id,path):localePath(l.id,"/");
    return <li key={l.id}><Link href={target} hrefLang={l.lang} lang={l.lang} prefetch={false} aria-current={l.id===locale?"true":undefined} onClick={()=>setOpen(false)}><span className="mbm-language-flag" aria-hidden="true">{l.flag}</span><span className="mbm-language-code">{l.code}</span><span>{l.name}</span>{l.id===locale&&<span className="mbm-language-current" aria-hidden="true">✓</span>}</Link></li>
   })}</ul>
  </div>
 </div>
}
