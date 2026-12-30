"use client";

import {useEffect,useRef,type ReactNode} from "react";

// The enclosing aside is the normal-flow booking anchor. The full-height panel
// follows page scrolling, without clipping its fields or creating a nested scroll area.
export function TourBookingAside({id="book",children}:{id?:string;children:ReactNode}){
 const panel=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const element=panel.current;
  if(!element)return;
  const header=document.getElementById("header");
  const nav=document.querySelector(".tour-section-nav");
  let enabled=false,previousY=window.scrollY,offset=0,top=0,bottom=0,frame=0;
  const clamp=(value:number)=>Math.min(top,Math.max(bottom,value));
  const apply=()=>element.style.setProperty("--booking-panel-offset",offset+"px");
  const measure=()=>{
   const canStick=window.innerWidth>=851 && window.innerHeight>=601;
   top=Math.ceil((header?.getBoundingClientRect().height||0)+(nav?.getBoundingClientRect().height||0)+12);
   // Tall forms enter the viewport at full height. When their last field
   // reaches the bottom, they stay there while the itinerary keeps scrolling.
   bottom=Math.min(top,Math.floor(window.innerHeight-84-element.offsetHeight));
   offset=clamp(enabled && canStick?offset:top);
   enabled=canStick;
   previousY=window.scrollY;
   apply();
  };
  const follow=()=>{
   frame=0;
   const y=window.scrollY,delta=y-previousY;
   previousY=y;
   if(enabled){offset=clamp(offset-delta);apply();}
  };
  const onScroll=()=>{if(!frame)frame=window.requestAnimationFrame(follow);};
  measure();
  const observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(measure):null;
  observer?.observe(element);
  if(header)observer?.observe(header);
  if(nav)observer?.observe(nav);
  window.addEventListener("resize",measure);
  window.addEventListener("scroll",onScroll,{passive:true});
  return ()=>{
   observer?.disconnect();
   window.removeEventListener("resize",measure);
   window.removeEventListener("scroll",onScroll);
   if(frame)window.cancelAnimationFrame(frame);
  };
 },[]);
 return <aside id={id} className="tour-aside ride-booking-aside" data-booking-page-scroll="true"><div ref={panel} className="ride-booking-sticky-panel">{children}</div></aside>;
}
