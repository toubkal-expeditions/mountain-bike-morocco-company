"use client";
import {useEffect,useState} from "react";
export type TourSection={id:string;name:string};
export function TourSectionNav({sections,label="Tour page sections",booking="Booking"}:{sections:TourSection[];label?:string;booking?:string}){
  const [active,setActive]=useState(sections[0]?.id);
  useEffect(()=>{
    const update=()=>{
      const marker=window.innerHeight*.27;
      const present=sections.filter(s=>s.id!=="book").filter(s=>{const el=document.getElementById(s.id);return el&&el.getBoundingClientRect().top<=marker});
      const booking=document.getElementById("book");
      const narrow=window.matchMedia("(max-width: 850px)").matches;
      setActive(narrow&&booking&&booking.getBoundingClientRect().top<=marker&&booking.getBoundingClientRect().bottom>=marker?"book":present.at(-1)?.id||sections[0]?.id);
    };
    window.addEventListener("scroll",update,{passive:true});update();
    return()=>window.removeEventListener("scroll",update);
  },[sections]);
  return <nav className="tour-section-nav" aria-label={label}><div className="wrap"><div className="tour-tab-row">{sections.map(s=><a key={s.id} href={"#"+s.id} className={active===s.id?"selected":""} aria-current={active===s.id?"location":undefined} onClick={()=>setActive(s.id)}>{s.name}</a>)}</div><a className="btn nav-book" href="#book">{booking} ↗</a></div></nav>
}
