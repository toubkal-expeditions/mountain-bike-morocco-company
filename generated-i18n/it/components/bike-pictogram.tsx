import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/it/translation";
import type { TourSummary } from "@/data/types";
export type BikeKind = "mtb" | "e-mtb" | "gravel" | "road" | "mixed";
export const bikeLabels: Record<BikeKind, string> = {
    mtb: "Mountain biking", "e-mtb": "Electric mountain biking", gravel: "Gravel cycling",
    road: "Road cycling", mixed: "Cycling adventure"
};
/** Derive the actual bike discipline from the catalogue, not from the destination. */
export function bikeKindForTour(t: Pick<TourSummary, "categories" | "tourType" | "name">): BikeKind {
    const known = t.categories.filter((c): c is Exclude<BikeKind, "mixed"> => ["mtb", "e-mtb", "gravel", "road"].includes(c));
    if (known.length === 1)
        return known[0];
    if (known.length > 1)
        return "mixed";
    const description = [t.tourType, t.name].filter(Boolean).join(" ").toLowerCase();
    const electric = /\be[-–\s]?(?:mtb|bik(?:e|ing))\b|\belectric\b/.test(description);
    const mountain = /\bmtb\b|\bmountain[-\s]+bik(?:e|ing)\b|\benduro\b/.test(description.replace(/\be[-–\s]?mtb\b/g, "").replace(/electric mountain bik(?:e|ing)/g, ""));
    const gravel = /\bgravel\b/.test(description);
    const road = /\broad\b/.test(description);
    if (Number(electric) + Number(mountain) + Number(gravel) + Number(road) > 1)
        return "mixed";
    return electric ? "e-mtb" : mountain ? "mtb" : gravel ? "gravel" : road ? "road" : "mixed";
}
/** Original scalable rider silhouette. Tyres, handlebar and electric drive distinguish bike types. */
export function BikePictogram({ kind, className = "" }: {
    kind: BikeKind;
    className?: string;
}) {
    const drop = kind === "road" || kind === "gravel", chunky = kind === "mtb" || kind === "e-mtb", electric = kind === "e-mtb";
    const white = "currentColor", metal = "var(--bike-metal, #e5a26d)";
    const wheelWidth = kind === "road" ? 2.2 : kind === "gravel" ? 3.5 : chunky ? 5 : 3.4;
    const shoulder = drop ? [85, 35] : [72, 30];
    return <svg className={`bike-pictogram ${className}`} data-bike-kind={kind} aria-hidden="true" focusable="false" viewBox="0 0 150 112" fill="none" xmlns="http://www.w3.org/2000/svg">
   <g stroke={white}>
    {MBMT([30, 119].map(cx => <g key={cx}>
     <circle cx={cx} cy="86" r="22" strokeWidth={wheelWidth}/>
     {MBMT(chunky && <circle cx={cx} cy="86" r="23" strokeWidth="2.4" strokeDasharray="3 3.2"/>)}
     <g strokeWidth=".8" opacity=".54">
      {MBMT([0, 45, 90, 135].map(angle => <path key={angle} d={`M ${cx} 65 V107`} transform={`rotate(${angle} ${cx} 86)`}/>))}
     </g>
     <circle cx={cx} cy="86" r="2.6" fill={metal} stroke="none"/>
    </g>))}
   </g>
   <g stroke={metal} strokeWidth="4.1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M30 86 L59 54 L78 86 L30 86 M59 54 L101 53 L78 86 M101 53 L119 86"/>
    <path d="M99 54 L96 45 M59 54 L56 46" strokeWidth="3.1"/>
    {MBMT(chunky && <path d="M108 64 L117 82" strokeWidth="2.5" stroke={white}/>)}
   </g>
   {MBMT(electric && <g>
    <path d="M96 59 L78 80" stroke="#efc184" strokeWidth="9" strokeLinecap="round"/>
    <path d="M88 60 L82 70 H87 L81 78 L93 67 H87 L92 60Z" fill="#233b30"/>
    <circle cx="78" cy="86" r="6.4" fill={metal} stroke="#fff1d9" strokeWidth="1.6"/>
    <path d="M124 10 L114 27 H122 L116 41 L138 21 H129 L135 10Z" fill={metal}/>
   </g>)}
   <g stroke={white} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M48 45 H61"/>
    {drop ? MBMT(<path d="M96 45 H106 Q114 45 114 52 Q114 60 107 59 L103 58"/>) : MBMT(<path d="M91 44 H106"/>)}
   </g>
   <g stroke={white} strokeLinecap="round" strokeLinejoin="round">
    {/* Far leg and pedal */}
    <path d="M57 47 L84 60 L73 79" strokeWidth="7" opacity=".76"/>
    <path d="M71 79 L79 79" strokeWidth="4.5" opacity=".88"/>
    {/* Near leg, torso, arm and hand */}
    <path d={`M${shoulder[0]} ${shoulder[1]} L57 47`} strokeWidth="16"/>
    <path d="M57 47 L65 66 L55 87" strokeWidth="9"/>
    <path d="M54 88 L65 89" strokeWidth="5"/>
    <path d={drop ? "M85 35 L96 42 L107 51" : "M72 30 L84 44 L102 44"} strokeWidth="7"/>
    <path d="M72 29 L78 24" strokeWidth="6"/>
   </g>
   {MBMT(chunky && <path d="M55 27 L66 16 Q70 12 75 16 Q78 19 73 24 L58 38 Q55 40 52 36 Q49 32 55 27Z" fill={metal}/>)}
   <g transform={drop ? "translate(8 4)" : "translate(0 0)"}>
    <circle cx="81" cy="19" r="8.5" fill={white}/>
    <path d="M70 18 Q69 6 84 7 Q96 8 96 18 L70 18Z" fill={white}/>
    <path d="M85 15 H98" stroke={white} strokeWidth="3" strokeLinecap="round"/>
   </g>
   <circle cx="78" cy="86" r="3.6" stroke={white} strokeWidth="1.8"/>
   <path d="M78 86 L65 89" stroke={white} strokeWidth="2.3" strokeLinecap="round"/>
  </svg>;
}
export function TourBikeIdentity({ tour, type }: {
    tour: Pick<TourSummary, "categories" | "tourType" | "name" | "destination">;
    type: string;
}) {
    const kind = bikeKindForTour(tour);
    // Use an explicitly known discipline for luxury, private and family rides. Flexible trips keep a neutral symbol.
    const primary = type === "Luxury Cycling" || type === "Private Groups" || type === "Family Cycling";
    return <div className="tour-bike-identity">
   <BikePictogram kind={kind}/>
   <div><span className="tour-bike-type">{primary && kind !== "mixed" ? MBMF("[[V0]] \u00B7 [[V1]]", [type, bikeLabels[kind]]) : MBMT(type)}</span>
    <span className="tour-bike-region">{MBMT(tour.destination)}</span></div>
  </div>;
}
