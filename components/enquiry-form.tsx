"use client";

import {useEffect,useRef,useState,type FormEvent} from "react";
import {company,whatsapp} from "@/data/site";
import {englishEnquiry,type EnquiryCopy} from "@/data/locale-copy";

export interface EnquiryDefaults {tour?:string;style?:string;destination?:string;cyclingType?:string}
const cyclingTypes=["Mountain Bike","E-MTB Tour","Gravel Cycling","Road Cycling","Mixed Cycling Tour","Not sure yet"] as const;
const styleOptions:Record<string,string>={mtb:"Mountain Bike","e-mtb":"E-MTB Tour",gravel:"Gravel Cycling",road:"Road Cycling",mixed:"Mixed Cycling Tour"};
const groups=["1 rider","2 riders","3–4 riders","5–8 riders","9+ riders"];

type EnquiryPayload={name:string;email:string;departureDate:string;cyclingType:string;groupSize:string;destination:string;tour:string;message:string};
function readForm(form:HTMLFormElement):EnquiryPayload{
 const data=new FormData(form);
 const v=(key:string)=>String(data.get(key)||"").trim();
 return {name:v("name"),email:v("email"),departureDate:v("departureDate"),cyclingType:v("cyclingType"),groupSize:v("groupSize"),destination:v("destination"),tour:v("tour"),message:v("message")};
}
function enquiryMessage(a:EnquiryPayload){
 return ["Hello Mountain Bike Morocco, I would like to enquire about a cycling trip.","",`Name: ${a.name}`,`Email: ${a.email}`,`Departure date: ${a.departureDate||"Flexible"}`,`Cycling style: ${a.cyclingType||"Not sure yet"}`,`Group size: ${a.groupSize||"To confirm"}`,`Destination: ${a.destination||"Open to ideas"}`,`Tour: ${a.tour||"Custom itinerary"}`,"",a.message].join("\n");
}

export function EnquiryForm({defaults={},compact=false,copy=englishEnquiry}:{defaults?:EnquiryDefaults;compact?:boolean;copy?:EnquiryCopy}){
 const [status,setStatus]=useState<"idle"|"sending"|"sent"|"error">("idle");
 const [today,setToday]=useState("");
 const inFlight=useRef(false);
 const formRef=useRef<HTMLFormElement>(null);
 const statusRef=useRef<HTMLDivElement>(null);
 const defaultStyle=defaults.cyclingType&&cyclingTypes.some(s=>s===defaults.cyclingType)?defaults.cyclingType:styleOptions[defaults.style||""]||(defaults.style?"Not sure yet":"");
 useEffect(()=>{const d=new Date();setToday(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`)},[]);
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(inFlight.current)return;
  const form=event.currentTarget;
  const payload=readForm(form);
  if(!payload.name||!payload.email||!payload.message||!payload.cyclingType){setStatus("error");return}
  inFlight.current=true;setStatus("sending");
  try{
   const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),signal:AbortSignal.timeout(30000),cache:"no-store"});
   const result:unknown=await res.json();
   if(!res.ok||typeof result!=="object"||result===null||!("success" in result)||result.success!==true)throw new Error("Delivery not confirmed");
   setStatus("sent");form.reset();
  }catch{
   setStatus("error");
  }finally{
   inFlight.current=false;
  }
 }
 useEffect(()=>{if(status==="error"||status==="sent")statusRef.current?.focus()},[status]);
 const emailFallback=()=>{const text=formRef.current?enquiryMessage(readForm(formRef.current)):"";window.location.href=`mailto:${company.email}?subject=${encodeURIComponent("Morocco cycling trip enquiry")}&body=${encodeURIComponent(text)}`};
 const whatsAppFallback=()=>{const text=formRef.current?enquiryMessage(readForm(formRef.current)):"";window.open(whatsapp(text),"_blank","noopener,noreferrer")};
 return <form ref={formRef} aria-busy={status==="sending"} className={`enquiry enquiry-direct ${compact?"enquiry-compact":""}`} onSubmit={submit}>
  <div className="direct-form-intro"><h3>{compact?copy.compactHeading:copy.heading}</h3><p>{copy.intro}</p></div>
  <fieldset disabled={status==="sending"} className="direct-form-fields">
   <div className="form-grid">
    <label className="control full">{copy.name} *<input name="name" required maxLength={120} autoComplete="name" placeholder={copy.namePlaceholder}/></label>
    <label className="control full">{copy.email} *<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com"/></label>
    <label className="control">{copy.date}<input name="departureDate" type="date" min={today||undefined}/></label>
    <label className="control">{copy.group}<select name="groupSize" defaultValue=""><option value="">{copy.chooseGroup}</option>{groups.map((g,i)=><option key={g} value={g}>{copy.groupLabels[i]}</option>)}</select></label>
    <label className="control full">{copy.cycling} *<select name="cyclingType" defaultValue={defaultStyle} required><option value="" disabled>{copy.chooseStyle}</option>{cyclingTypes.map((s,i)=><option key={s} value={s}>{copy.cyclingLabels[i]}</option>)}</select></label>
    <label className="control full">{copy.destination}<input name="destination" defaultValue={defaults.destination} maxLength={150} placeholder={copy.destinationPlaceholder}/></label>
    <label className="control full">{copy.tour}<input name="tour" defaultValue={defaults.tour} maxLength={200} placeholder={copy.tourPlaceholder}/></label>
    <label className="control full">{copy.message} *<textarea name="message" required rows={4} maxLength={5000} placeholder={copy.messagePlaceholder}/></label>
   </div>
   <div className="actions direct-form-actions"><button className="btn direct-form-send" type="submit">{status==="sending"?copy.sending:copy.send}<span aria-hidden="true">↗</span></button></div>
  </fieldset>
  {status==="sent"&&<div ref={statusRef} tabIndex={-1} role="status" className="direct-form-result success"><strong>{copy.success}</strong><span>{copy.successText}</span></div>}
  {status==="error"&&<div ref={statusRef} tabIndex={-1} role="alert" className="direct-form-result error"><strong>{copy.error}</strong><span>{copy.errorText}</span></div>}
  <p className="fineprint">{copy.privacy}</p>
  <div className="direct-form-alternatives"><span>{copy.alternatives}</span><div><button type="button" disabled={status==="sending"} onClick={emailFallback}>{copy.emailUs} ↗</button><button type="button" disabled={status==="sending"} onClick={whatsAppFallback}>{copy.whatsapp} ↗</button></div></div>
 </form>
}
