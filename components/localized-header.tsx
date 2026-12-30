"use client";
import Link from "@/components/no-prefetch-link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {company,pic,whatsapp} from "@/data/site";
import {localePath,type TranslatedLocale} from "@/data/locales";
import type {NavCopy} from "@/data/locale-copy";
import {Photo} from "./ui";
import {LanguageSelector} from "./language-selector";
import {useSaved} from "./saved-provider";
export function LocalizedHeader({locale,copy:c}:{locale:TranslatedLocale;copy:NavCopy}){
 const {ids}=useSaved(),pathname=usePathname();
 const [mobile,setMobile]=useState(false),[scrolled,setScrolled]=useState(false);
 const ref=useRef<HTMLElement>(null);
 const home=localePath(locale,"/"),contact=localePath(locale,"/contact");
 useEffect(()=>{setMobile(false)},[pathname]);
 useEffect(()=>{
  const scroll=()=>setScrolled(window.scrollY>400),outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!ref.current?.contains(e.target))setMobile(false)},key=(e:KeyboardEvent)=>{if(e.key==="Escape")setMobile(false)},resize=()=>{if(window.innerWidth>=900)setMobile(false)};
  scroll();window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",resize);document.addEventListener("pointerdown",outside);document.addEventListener("keydown",key);
  return()=>{window.removeEventListener("scroll",scroll);window.removeEventListener("resize",resize);document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",key)};
 },[]);
 const nav=[{href:localePath(locale,"/cycling-trips"),label:c.tours,translated:true},{href:localePath(locale,"/destinations"),label:c.destinations,translated:true},{href:"/guides",label:c.guides},{href:"/about",label:c.about},{href:"/events",label:c.events,mobile:true},{href:"/journal",label:c.journal,mobile:true}];
 return <>
  <header id="header" ref={ref} className="mbm-nav-shell mbm-local-header">
   <div className="mbm-utility"><div className="wrap"><span>Mountain Bike Morocco · Imlil</span><a href={whatsapp()} target="_blank" rel="noopener noreferrer">{c.localTeam} <span>{company.phone}</span></a></div></div>
   <div className="wrap mbm-nav-inner">
    <Link className="mbm-logo" href={home} aria-label={company.name+" · "+c.home}><Photo src={pic("mountain-bike-morocco-logo")} alt={company.name} priority sizes="200px"/></Link>
    <nav id="mbm-local-nav" className={mobile?"mbm-nav is-open":"mbm-nav"} aria-label={c.mainNav}>
     <Link href={home} aria-current={pathname===home?"page":undefined}>{c.home}</Link>
     {nav.map(item=><Link className={item.mobile?"mbm-local-secondary":undefined} href={item.href} key={item.href} hrefLang={item.translated?undefined:"en"} aria-current={pathname===item.href?"page":undefined}>{item.label}{!item.translated&&<span className="mbm-en-tag">EN</span>}</Link>)}
     <Link className="mbm-plan mbm-mobile-plan" href={contact}>{c.contact}<span aria-hidden="true">↗</span></Link>
    </nav>
    <div className="mbm-nav-actions"><Link className="mbm-saved" href="/saved" hrefLang="en" aria-label={c.saved+" (EN)"}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20.8 4.6c-2.3-2.3-6-2.1-8.1.3l-.7.8-.7-.8C9.2 2.5 5.5 2.3 3.2 4.6c-2.3 2.3-2.2 6 0 8.3L12 21l8.8-8.1c2.3-2.3 2.2-6 0-8.3Z"/></svg>{ids.length>0&&<span>{ids.length}</span>}</Link><LanguageSelector onOpen={()=>setMobile(false)}/><Link className="mbm-plan mbm-desktop-plan" href={contact}>{c.contact}<span aria-hidden="true">↗</span></Link><button className="mbm-toggle" type="button" aria-label={mobile?c.close:c.menu} aria-expanded={mobile} aria-controls="mbm-local-nav" onClick={()=>setMobile(v=>!v)}><span aria-hidden="true">{mobile?"×":"☰"}</span><span>{mobile?c.close:c.menu}</span></button></div>
   </div>
  </header>
  <div className="mbm-float"><button type="button" hidden={!scrolled} className="mbm-top" aria-label={c.home} onClick={()=>window.scrollTo({top:0,behavior:"instant"})}>↑</button><a className="mbm-wa" href={whatsapp()} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">◉</span><span>{c.availability}</span></a></div>
 </>;
}
