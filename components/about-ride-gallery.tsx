"use client";

import {useEffect,useRef,useState} from "react";
import {homeGallery} from "@/data/home";
import {Photo} from "./ui";

export function AboutRideGallery(){
 const [active,setActive]=useState<number|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const photos=homeGallery;
 function move(direction:number){setActive(index=>index===null?null:(index+direction+photos.length)%photos.length)}
 function close(){setActive(null)}
 useEffect(()=>{
  const node=dialog.current;
  if(active!==null&&node&&!node.open)node.showModal();
  if(active===null&&node?.open){node.close();trigger.current?.focus()}
 },[active]);
 return <>
  <button className="how-work-gallery-button" type="button" ref={trigger} onClick={()=>setActive(0)}>
   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h4l2-3h6l2 3h4v15H3z"/><circle cx="12" cy="13" r="4"/></svg> Open the gallery
  </button>
  <dialog ref={dialog} className="about-ride-gallery-dialog" aria-label="Photos from our cycling trips" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===dialog.current)close()}} onKeyDown={e=>{if(e.key==="ArrowLeft"){e.preventDefault();move(-1)}if(e.key==="ArrowRight"){e.preventDefault();move(1)}}}>
   {active!==null&&<div className="about-ride-gallery-body"><div className="about-ride-gallery-top"><span>{active+1} / {photos.length} photos</span><button type="button" aria-label="Close gallery" onClick={close}>×</button></div><div className="about-ride-gallery-image"><Photo src={photos[active].image} alt={photos[active].alt} sizes="90vw" priority/></div><div className="about-ride-gallery-nav"><button type="button" aria-label="Previous photo" onClick={()=>move(-1)}>←</button><span aria-live="polite">{photos[active].alt}</span><button type="button" aria-label="Next photo" onClick={()=>move(1)}>→</button></div></div>}
  </dialog>
 </>
}
