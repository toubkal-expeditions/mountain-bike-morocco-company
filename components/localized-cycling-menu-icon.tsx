/** Shared visual-only icons. Keep route IDs, translated labels and booking data unchanged. */
import styles from "./localized-cycling-menu-icon.module.css";

type Kind = "road" | "gravel" | "enduro" | "mtb" | "e-bike" | "luxury" | "private" | "family" | "region" | "all";
const colors: Record<Kind, string> = {
  road: "#20558b", gravel: "#9a7028", enduro: "#a23c40", mtb: "#19725c",
  "e-bike": "#20758a", luxury: "#9a723b", private: "#596654", family: "#596654",
  region: "#76745c", all: "#38594a",
};

const categories: Record<string, Kind> = {
  "/cycling-trips": "all",
  "/cycling-trips/mtb": "mtb",
  "/cycling-trips/e-mtb": "e-bike",
  "/cycling-trips/gravel": "gravel",
  "/cycling-trips/road": "road",
  "/cycling-trips/luxury": "luxury",
  "/cycling-trips/private-groups": "private",
  "/cycling-trips/family-mtb": "family",
  "/cycling-trips/from-marrakech": "region",
  "/cycling-trips/high-atlas": "mtb",
  "/enduro-mtb-biking-tour-morocco": "enduro",
  "/e-bike-tour-atlas-mountains": "e-bike",
  "/gravel-bike-tours-morocco": "gravel",
  "/gravel-bike-tour-in-the-high-atlas-mountains": "gravel",
  "/atlas-mountains-road-cycling-tour": "road",
  "/road-cycling-tours-morocco": "road",
};

/** A compact, original line icon with discipline-specific frame / terrain details. */
export function CyclingMenuIcon({ path }: { path: string }) {
  const normalized = path.replace(/^\/(?:fr|es|it|de|nl|no|da)(?=\/)/, "").replace(/[?#].*$/, "");
  const kind = categories[normalized];
  if (!kind) return null;
  const drop = kind === "road" || kind === "gravel";
  const mountain = kind === "mtb";
  const electric = kind === "e-bike";
  const enduro = kind === "enduro";
  return (
    <svg className={styles.icon} data-mbm-cycle-icon={kind} aria-hidden="true" focusable="false"
      viewBox="0 0 36 34" fill="none" stroke={colors[kind]} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {kind === "region" ? <>
        <path d="M2 26 12 13l5 5L25 8l9 18H2Z"/>
        <path d="m21.5 12 3.5-4 3.4 6M8 18l4-5 3 3M4 29h28" />
      </> : <g>
        <circle cx="7.6" cy="23.3" r="5.9" strokeWidth={enduro ? 2.6 : kind === "gravel" ? 2.1 : 1.8}/>
        <circle cx="28.4" cy="23.3" r="5.9" strokeWidth={enduro ? 2.6 : kind === "gravel" ? 2.1 : 1.8}/>
        <path d="m7.6 23.3 7.3-11.8 5 11.8H7.6m7.3-11.8h10.2l-5.2 11.8m5.2-11.8 3.3 11.8M13.9 10.1l-1-2.7m-3.2 0h6.4M25.1 11.5l-1.7-5.3"/>
        {drop
          ? <path d="M23.4 6.2h4.4q3.3 0 3.3 2.6t-3.1 2.7h-1.1"/>
          : <path d="m22 6.2 6.2-1.3"/>}
        {enduro && <path d="m16.1 14.1 4.5 2.9-2.8 3M26.4 15.3l2.2 7.1" strokeWidth="2.7"/>}
        {kind === "gravel" && <g strokeWidth="1.9"><path d="M3 32h.1M9 32h.1M15 32h.1M21 32h.1M27 32h.1M33 32h.1"/></g>}
        {mountain && <path d="m1.8 10.5 5-6 3.4 3.5 3-4.8 4.2 4.3" strokeWidth="2"/>}
        {electric && <><path d="m14.5 2-3.9 6h4.2l-2.2 6.2 7.6-7.5h-4.4L18 2Z" fill={colors[kind]} stroke="none"/><path d="m18.4 13.4 2.9 6.5" strokeWidth="3.5"/></>}
        {kind === "luxury" && <path d="m7 1.9 1.8 3.2L12 7l-3.2 1.9L7 12.2 5.2 8.9 2 7l3.2-1.9Z" fill={colors[kind]} stroke="none"/>}
        {(kind === "private" || kind === "family") && <g fill={colors[kind]} stroke="none"><circle cx="4" cy="4" r="1.7"/><circle cx="8" cy="2.3" r="1.9"/><circle cx="12.2" cy="4.2" r="1.5"/></g>}
      </g>}
    </svg>
  );
}
