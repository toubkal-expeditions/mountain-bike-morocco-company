export function InclusionPanels({included=[],excluded=[],copy}:{included?:string[];excluded?:string[];copy?:{included:string;excluded:string;emptyIncluded:string}}){
 const lists=[
  {label:copy?.included||"Included",items:included,kind:"included",empty:copy?.emptyIncluded||"Included services have not been specified for this tour. Please ask our team to confirm the arrangements."},
  {label:copy?.excluded||"Not included",items:excluded,kind:"excluded",empty:"Exclusions have not been specified. Please ask our team to confirm any additional costs."}
 ];
 return <div className="expedition-inclusions">
  {lists.map(l=><div className={"expedition-inclusion-panel "+l.kind} key={l.kind}>
   <h3>{l.label}</h3>
   {l.items.length?<ul className="expedition-inclusion-list">{l.items.map((item,i)=><li key={i}><span className={l.kind==="included"?"include-mark":"exclude-mark"} aria-hidden="true">{l.kind==="included"?"✓":"−"}</span><span>{item}</span></li>)}</ul>:<p className="expedition-inclusion-empty">{l.empty}</p>}
  </div>)}
 </div>
}
