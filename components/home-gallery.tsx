"use client";
import {useState,useEffect,useRef} from "react";
import {Photo} from "./ui";
import {homeGallery} from "@/data/home";
export function HomeGallery(){
 const [current,setCurrent]=useState<number|null>(null);
 const dialog=useRef<HTMLDialogElement>(null),last=useRef<HTMLButtonElement|null>(null);
 function move(dir:number){setCurrent(i=>i===null?null:(i+dir+homeGallery.length)%homeGallery.length)}
 function close(){setCurrent(null)}
 useEffect(()=>{
   const d=dialog.current;if(current!==null&&!d?.open)d?.showModal();
   if(current===null&&d?.open){d.close();last.current?.focus()}
 },[current]);
 return <>
 <div className="home-gallery-grid">{homeGallery.map((p,i)=><button type="button" className={"home-gallery-tile tile-"+i} key={p.image} aria-label={"View photo: "+p.alt} onClick={e=>{last.current=e.currentTarget;setCurrent(i)}}><Photo src={p.image} alt={p.alt}/><span className="gallery-open-icon" aria-hidden="true">↗</span></button>)}</div>
 <dialog ref={dialog} className="gallery-dialog" aria-label="Mountain Bike Morocco photo gallery" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===dialog.current)close()}} onKeyDown={e=>{if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1)}}>
 {current!==null&&<div className="gallery-modal-body"><div className="gallery-modal-top"><span>{current+1} / {homeGallery.length}</span><button type="button" aria-label="Close photo gallery" onClick={close}>×</button></div><div className="gallery-modal-image"><Photo src={homeGallery[current].image} alt={homeGallery[current].alt} priority sizes="100vw"/></div><div className="gallery-modal-nav"><button type="button" aria-label="Previous photo" onClick={()=>move(-1)}>←</button><span>{homeGallery[current].alt}</span><button type="button" aria-label="Next photo" onClick={()=>move(1)}>→</button></div></div>}
 </dialog>
 </>
}
