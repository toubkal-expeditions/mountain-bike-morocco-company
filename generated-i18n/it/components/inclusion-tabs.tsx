import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/it/translation";
export function InclusionPanels({ included = [], excluded = [], copy }: {
    included?: string[];
    excluded?: string[];
    copy?: {
        included: string;
        excluded: string;
        emptyIncluded: string;
    };
}) {
    const lists = [
        { label: copy?.included || "Included", items: included, kind: "included", empty: copy?.emptyIncluded || "Included services have not been specified for this tour. Please ask our team to confirm the arrangements." },
        { label: copy?.excluded || "Not included", items: excluded, kind: "excluded", empty: "Exclusions have not been specified. Please ask our team to confirm any additional costs." }
    ];
    return <div className="expedition-inclusions">
  {MBMT(lists.map(l => <div className={"expedition-inclusion-panel " + l.kind} key={l.kind}>
   <h3>{MBMT(l.label)}</h3>
   {l.items.length ? MBMT(<ul className="expedition-inclusion-list">{MBMT(l.items.map((item, i) => <li key={i}><span className={l.kind === "included" ? "include-mark" : "exclude-mark"} aria-hidden="true">{l.kind === "included" ? MBMT("✓") : MBMT("−")}</span><span>{MBMT(item)}</span></li>))}</ul>) : MBMT(<p className="expedition-inclusion-empty">{MBMT(l.empty)}</p>)}
  </div>))}
 </div>;
}
