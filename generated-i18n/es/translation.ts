import dictionary from "./dictionary.json";
import pathList from "@/data/api-localized-paths.json";
const data:Record<string,string>=dictionary;
const available=new Set<string>(pathList);
const locale="es";
function normalize(s:string){return s.replace(/\s+/gu," ").trim()}
function hash(s:string){let a=2166136261,b=0x9e3779b9;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul((b^c),2246822519)}return (a>>>0).toString(36)+"-"+(b>>>0).toString(36)}
export function MBMT<T>(value:T):T{
 if(typeof value==="string"){
  const k=normalize(value),translated=data[hash(k)];
  if(translated===undefined||!k)return value;
  return (value.match(/^\s*/u)![0]+translated+value.match(/\s*$/u)![0]) as T;
 }
 if(Array.isArray(value))return value.map(v=>MBMT(v)) as T;
 return value;
}
export function MBMF(template:string,values:unknown[]):string{
 return MBMT(template).replace(/\[\[V(\d+)\]\]/g,(_,i)=>String(MBMT(values[Number(i)])));
}
export function MBMH<T>(value:T):T{
 if(typeof value!=="string"||!value.startsWith("/")||value.startsWith("//"))return value;
 const m=value.match(/^([^?#]*)(.*)$/),p=m?.[1]||"/",suffix=m?.[2]||"";
 const clean=p==="/"?p:p.replace(/\/$/,"");
 if(!available.has(clean))return value;
 return ("/"+locale+(clean==="/"?"":clean)+suffix) as T;
}
export function MBMP(p:string){const prefix="/"+locale;return p===prefix?"/":p.startsWith(prefix+"/")?p.slice(prefix.length):p}
