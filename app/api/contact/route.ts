import {bookingEnquiryHtml} from "@/lib/booking-email";
import {createHash} from "node:crypto";

export const runtime="nodejs";
export const dynamic="force-dynamic";

const maxBody=32*1024;
const cyclingTypes=new Set(["Mountain Bike","E-MTB Tour","Gravel Cycling","Road Cycling","Mixed Cycling Tour","Not sure yet"]);
const groupSizes=new Set(["","1 rider","2 riders","3–4 riders","5–8 riders","9+ riders"]);
const limits={name:120,email:254,departureDate:10,cyclingType:60,groupSize:30,destination:150,tour:200,message:5000} as const;
type Fields=Record<keyof typeof limits,string>;
class RequestError extends Error{constructor(public status:number,message:string){super(message)}}
function failure(status:number,error:string,extra:Record<string,string>={}){
 return Response.json({success:false,error},{status,headers:{"Cache-Control":"no-store",...extra}});
}
function validEmail(value:string){return value.length<=254&&/^[^\s<>(),;:"\\\[\]@]+@[^\s<>(),;:"\\\[\]@]+\.[^\s<>(),;:"\\\[\]@]+$/u.test(value)&&!/[\u0000-\u001f\u007f]/.test(value)}
async function readBody(request:Request):Promise<unknown>{
 if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type")||""))throw new RequestError(415,"Use a JSON enquiry.");
 const length=request.headers.get("content-length");
 if(length&&(!/^\d+$/.test(length)||Number(length)>maxBody))throw new RequestError(413,"Enquiry is too large.");
 if(!request.body)throw new RequestError(400,"An enquiry is required.");
 const reader=request.body.getReader(),decoder=new TextDecoder("utf-8",{fatal:true});
 let bytes=0,text="";
 try{
  for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>maxBody){await reader.cancel();throw new RequestError(413,"Enquiry is too large.")}text+=decoder.decode(value,{stream:true})}
  text+=decoder.decode();
  return JSON.parse(text);
 }catch(error){if(error instanceof RequestError)throw error;throw new RequestError(400,"Invalid enquiry.")}
 finally{reader.releaseLock()}
}
function validate(data:unknown):Fields{
 if(typeof data!=="object"||data===null||Array.isArray(data))throw new RequestError(400,"Invalid enquiry.");
 const input=data as Record<string,unknown>,fields={} as Fields;
 for(const key of Object.keys(limits) as (keyof Fields)[]){
  const value=input[key]??"";
  if(typeof value!=="string"||value.length>limits[key])throw new RequestError(400,"Invalid enquiry field.");
  // Block header/control injection. Only the message can contain line breaks and tabs.
  const clean=value.trim();
  if((key==="message"?/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/:/[\u0000-\u001f\u007f]/).test(clean))throw new RequestError(400,"Invalid enquiry field.");
  fields[key]=clean;
 }
 if(!fields.name||!validEmail(fields.email)||!fields.message||!cyclingTypes.has(fields.cyclingType)||!groupSizes.has(fields.groupSize))throw new RequestError(400,"Complete the required enquiry fields.");
 if(fields.departureDate){
  const date=new Date(fields.departureDate+"T00:00:00Z");
  if(!/^\d{4}-\d{2}-\d{2}$/.test(fields.departureDate)||!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==fields.departureDate)throw new RequestError(400,"Invalid departure date.");
 }
 return fields;
}
// Best-effort limits for this Node process, not a distributed firewall.
// Keep all company credentials and recipient addresses server-side.
const windowMs=10*60*1000;
let globalWindow={start:0,count:0};
const recent=new Map<string,{start:number;count:number}>();
function allowed(request:Request){
 const now=Date.now();
 if(now-globalWindow.start>=windowMs){globalWindow={start:now,count:0};recent.clear()}
 // Reverse proxy headers are only a best-effort hint. A global cap also limits
 // varying/spoofed header values; use hosting-level rate limits in production.
 const source=(request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()||request.headers.get("x-real-ip")||"unknown").slice(0,100);
 const key=createHash("sha256").update(source).digest("hex");
 let entry=recent.get(key);
 if(!entry||now-entry.start>=windowMs){entry={start:now,count:0};recent.set(key,entry)}
 if(globalWindow.count>=80||entry.count>=8||recent.size>256)return false;
 entry.count++;globalWindow.count++;return true;
}
function sameSite(request:Request){
 if(request.headers.get("sec-fetch-site")==="cross-site")return false;
 const origin=request.headers.get("origin");
 if(!origin)return true;
 try{
  const parsed=new URL(origin);
  if(!["http:","https:"].includes(parsed.protocol))return false;
  const hosts=[new URL(request.url).host,request.headers.get("host"),request.headers.get("x-forwarded-host")?.split(",")[0]?.trim()];
  if(process.env.NEXT_PUBLIC_SITE_URL)hosts.push(new URL(process.env.NEXT_PUBLIC_SITE_URL).host);
  return hosts.some(host=>host?.toLowerCase()===parsed.host.toLowerCase());
 }catch{return false}
}
export async function POST(request:Request){
 if(!sameSite(request))return failure(403,"This enquiry must come from our website.");
 let fields:Fields;
 try{fields=validate(await readBody(request))}
 catch(error){return error instanceof RequestError?failure(error.status,error.message):failure(400,"Invalid enquiry.")}
 const key=process.env.RESEND_API_KEY?.trim(),from=process.env.BOOKING_EMAIL_FROM?.trim(),to=process.env.BOOKING_EMAIL_TO?.trim();
 if(!key||!from||!to){
  console.error("[booking] Missing server-side email configuration.");
  return failure(503,"Booking email is temporarily unavailable. Please contact us by email or WhatsApp.");
 }
 if(!allowed(request))return failure(429,"Too many enquiries. Please wait or contact us directly.",{"Retry-After":"600"});
 const text=[
  "New Mountain Bike Morocco booking enquiry","",
  "Name: "+fields.name,"Email: "+fields.email,
  "Departure date: "+(fields.departureDate||"Flexible"),
  "Cycling style: "+fields.cyclingType,"Group size: "+(fields.groupSize||"To confirm"),
  "Destination: "+(fields.destination||"Open to ideas"),
  "Tour: "+(fields.tour||"Custom itinerary"),"","Message:",fields.message
 ].join("\n");
 const mail={from,to:[to],reply_to:fields.email,subject:"New cycling tour enquiry | Mountain Bike Morocco",text,html:bookingEnquiryHtml(fields)};
 // Identical retries within Resend's idempotency window share one email.
 const idempotency="mbm-enquiry/"+createHash("sha256").update(JSON.stringify(mail)).digest("hex");
 try{
  const response=await fetch("https://api.resend.com/emails",{
   method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json","Idempotency-Key":idempotency},
   body:JSON.stringify(mail),signal:AbortSignal.timeout(15000),cache:"no-store",redirect:"error"
  });
  const result:unknown=await response.json().catch(()=>null);
  if(!response.ok||typeof result!=="object"||result===null||!("id" in result)||typeof result.id!=="string"||!result.id){
   // Never log secrets, addresses, customer payloads, or provider response bodies.
   console.error("[booking] Email provider did not confirm acceptance. HTTP "+response.status);
   return failure(502,"Email could not be sent. Please try again or contact us directly.");
  }
  return Response.json({success:true},{headers:{"Cache-Control":"no-store"}});
 }catch{
  console.error("[booking] Email provider unavailable or request timed out.");
  return failure(502,"Email could not be sent. Please try again or contact us directly.");
 }
}
