"use client";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/es/translation";
import { useState, useId, useRef, useEffect, type KeyboardEvent } from "react";
import type { TourDay, RideRange, TourMetrics } from "@/data/types";
import { formatNumber, formatRange, stageMetrics } from "@/data/tour-metrics";
import { OsmRouteMap } from "@/generated-i18n/es/components/osm-route-map";
function RouteIcon({ kind }: {
    kind: "map" | "elevation";
}) {
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{kind === "map" ? MBMT(<><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15"/></>) : MBMT(<><path d="M2 19h20L16 5l-5 7-3-4-6 11Z"/><path d="m13.5 8.8 2.5 2.4 2-1.8"/></>)}</svg>;
}
function ElevationGain({ days, metrics }: {
    days: TourDay[];
    metrics: TourMetrics;
}) {
    const data = days.map(d => stageMetrics(d).ascent), known = data.filter((r): r is RideRange => !!r);
    const firstRide = data.findIndex(r => r !== undefined && r.max > 0);
    const [selected, setSelected] = useState<number>(Math.max(0, firstRide)), gradient = useId();
    if(!known.length||(firstRide<0&&data.some(r=>r===undefined)))
        return <div className="route-no-data"><RouteIcon kind="elevation"/><h3>{MBMT("Elevation to be confirmed")}</h3><p>{MBMT("Daily climbing figures have not been supplied for this route. Ask our team for a confirmed route file and elevation details.")}</p></div>;
    const maxGain = Math.max(1, ...known.map(r => r.max));
    const step = maxGain <= 200 ? 50 : maxGain <= 600 ? 150 : maxGain <= 1600 ? 400 : maxGain <= 3000 ? 750 : 1000;
    const maxY = Math.ceil(maxGain / step) * step;
    const width = Math.max(740, days.length * 60 + 70), height = 300, left = 58, right = 35, top = 42, bottom = height - 47;
    const x = (i: number) => data.length === 1 ? (width + left - right) / 2 : left + i * (width - left - right) / (data.length - 1);
    const y = (v: number) => bottom - v / maxY * (bottom - top);
    const path = (points: number[][]) => points.map(([px, py], i) => (i ? "L" : "M") + px.toFixed(2) + " " + py.toFixed(2)).join(" ");
    const groups: {
        i: number;
        r: RideRange;
    }[][] = [];
    data.forEach((r, i) => { if (r) {
        if (!groups.length || i > groups[groups.length - 1].at(-1)!.i + 1)
            groups.push([]);
        groups[groups.length - 1].push({ i, r });
    } });
    const daily = data[selected], peak = Math.max(...known.map(r => r.max)), peakIndex = data.findIndex(r => r?.max === peak);
    const selectedDay = days[selected];
    const hasRange = known.some(r => r.min !== r.max);
    return <div className="route-figure elevation-v5">
  <div className="elevation-v5-header"><div><span className="osm-overline">{MBMT("The climbing experience")}</span><h3>{MBMT("Daily elevation gain")}</h3></div><span className="route-data-badge">{MBMT("Indicative")}</span></div>
  <div className="elevation-summary-v5"><div><small>{MBMT("Total planned climbing")}</small><strong>{MBMT(formatRange(metrics.ascent, "m", "+"))}</strong></div><div><small>{MBMT("Biggest climbing day")}</small><strong>{MBMT(formatNumber(peak))} m</strong><span>{MBMT(days[peakIndex]?.day || "Day " + (peakIndex + 1))}</span></div><div><small>{MBMT("Highest listed point")}</small><strong>{metrics.highPoint !== undefined ? MBMT(formatNumber(metrics.highPoint) + " m") : MBMT("—")}</strong>{MBMT(metrics.highPoint === undefined && <span>{MBMT("Not provided")}</span>)}</div></div>
  <div className="elevation-chart-card"><div className="elevation-chart-label"><span>{MBMT("Metres climbed per day")}</span><div><i />{MBMT("Upper estimate")}{MBMT(hasRange && <span className="elevation-range-label">{MBMT(" / range shading")}</span>)}</div></div>
    <div className="elevation-chart-scroll" tabIndex={0} aria-label={MBMT("Daily climbing chart; scroll horizontally to see all days")}>
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={MBMT("Daily elevation gain chart in metres. Select a day below to see its exact itinerary estimate.")}>
     <defs><linearGradient id={gradient + "-area"} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#699477" stopOpacity=".5"/><stop offset="100%" stopColor="#a6b99f" stopOpacity=".12"/></linearGradient></defs>
     {MBMT(Array.from({ length: 5 }, (_, i) => i * maxY / 4).map(v => <g key={v}><line x1={left} x2={width - right} y1={y(v)} y2={y(v)} stroke="#d9dfd5" strokeDasharray="3 5"/><text x={left - 9} y={y(v) + 4} fontSize="12" textAnchor="end" fill="#63766b">{MBMT(formatNumber(v))}</text></g>))}
     {MBMT(groups.map((g, i) => { const upper = g.map(({ i, r }) => [x(i), y(r.max)]), lower = g.map(({ i, r }) => [x(i), y(r.min)]); return <g key={i}>{MBMT(g.length > 1 && <><path d={path([[upper[0][0], bottom], ...upper, [upper.at(-1)![0], bottom]]) + "Z"} fill={`url(#${gradient}-area)`}/>{MBMT(hasRange && <path d={path([...upper, ...lower.slice().reverse()]) + "Z"} fill="#b8ccb2" opacity=".72"/>)}<path d={path(upper)} stroke="#2c5946" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" fill="none"/></>)}</g>; }))}
     {MBMT(data.map((r, i) => <g key={i}>{MBMT(i === selected && <line x1={x(i)} x2={x(i)} y1={top - 8} y2={bottom} stroke="#b48b61" strokeWidth="1" strokeDasharray="4 4"/>)}{r ? MBMT(<><circle cx={x(i)} cy={y(r.max)} r={i === selected ? 9 : 5} fill={i === selected ? "#dfb17c" : "#f8f7ef"} stroke="#315d47" strokeWidth={i === selected ? 3 : 2}/>{MBMT((i === selected || (i === peakIndex && Math.abs(x(i) - x(selected)) > 80)) && <text x={x(i)} y={Math.max(20, y(r.max) - 16)} textAnchor="middle" fontSize="12" fill="#264638" fontWeight="700">{MBMT(formatNumber(r.max) + " m")}</text>)}</>) : MBMT(<text x={x(i)} y={bottom - 10} textAnchor="middle" fill="#97816b">—</text>)}
      <text x={x(i)} y={bottom + 25} fontSize="12" fontWeight={i === selected ? 700 : 500} fill={i === selected ? "#93623b" : "#607467"} textAnchor="middle">{MBMF("D[[V0]]", [(i + 1)])}</text></g>))}
    </svg></div>
   <div className="elevation-days" aria-label={MBMT("Select itinerary day")}>{MBMT(days.map((d, i) => <button key={i} type="button" aria-pressed={selected === i} className={selected === i ? "active" : ""} onClick={() => setSelected(i)}>{MBMT(d.day || "Day " + (i + 1))}</button>))}</div>
   {MBMT(selectedDay && <div className="elevation-detail"><div><small>{MBMT(selectedDay.day || "Day " + (selected + 1))}</small><strong>{MBMT(selectedDay.title)}</strong></div><div><small>{MBMT("Planned climbing")}</small><strong>{MBMT(formatRange(daily, "m", "+"))}</strong></div></div>)}
  </div>
  <details className="route-stages elevation-table"><summary>{MBMT("Distance and climbing by day")}</summary><div className="elevation-table-scroll"><table><thead><tr><th>{MBMT("Stage")}</th><th>{MBMT("Distance")}</th><th>{MBMT("Climbing gain")}</th></tr></thead><tbody>{MBMT(days.map((d, i) => { const m = stageMetrics(d); return <tr key={i}><td><strong>{MBMT(d.day || "Stage " + (i + 1))}</strong><span>{MBMT(d.title)}</span></td><td>{MBMT(formatRange(m.distance, "km"))}</td><td>{MBMT(formatRange(m.ascent, "m", "+"))}</td></tr>; }))}</tbody></table></div></details>
  <p className="route-disclosure">{MBMT("These are daily uphill metres from the itinerary, not an altitude trace. Ranges and optional rides are indicative; a true elevation profile needs the confirmed GPS track.")}</p>
 </div>;
}
export function RouteOverview({ tourId, name, destination, days, metrics, routeMap, copy }: {
    tourId: string;
    name: string;
    destination: string;
    days: TourDay[];
    metrics: TourMetrics;
    routeMap?: string;
    copy?: {
        route: string;
        routeIntro: string;
        maps: string;
        elevation: string;
    };
}) {
    const [tab, setTab] = useState<"map" | "elevation">("map");
    const [stageIndex, setStageIndex] = useState<number | null>(null);
    const id = useId(), buttons = useRef<(HTMLButtonElement | null)[]>([]);
    useEffect(() => {
        const show = (event: Event) => { const day = (event as CustomEvent<number>).detail; if (Number.isInteger(day) && day >= 0 && day < days.length) {
            setStageIndex(day);
            setTab("map");
        } };
        window.addEventListener("mbm:show-stage", show);
        return () => window.removeEventListener("mbm:show-stage", show);
    }, [days.length]);
    const tabs = [{ key: "map" as const, label: copy?.maps || "Maps" }, { key: "elevation" as const, label: copy?.elevation || "Elevation gain" }];
    function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key))
            return;
        e.preventDefault();
        const next = e.key === "Home" ? 0 : e.key === "End" ? 1 : (i + 1) % 2;
        setTab(tabs[next].key);
        buttons.current[next]?.focus();
    }
    return <><h2>{MBMT(copy?.route || "Along the route")}</h2><p className="route-intro">{MBMT(copy?.routeIntro || "Discover the places on your ride and the climbing planned for each stage.")}</p>
 <div role="tablist" aria-label={MBMT(copy?.route || "Route visualisations")} className="route-tabs route-tabs-v5">{MBMT(tabs.map((t, i) => <button type="button" key={t.key} id={id + "-" + t.key} ref={el => { buttons.current[i] = el; }} role="tab" aria-selected={tab === t.key} aria-controls={id + "-panel-" + t.key} tabIndex={tab === t.key ? 0 : -1} onKeyDown={e => onKey(e, i)} onClick={() => setTab(t.key)}><RouteIcon kind={t.key === "map" ? "map" : "elevation"}/>{MBMT(t.label)}</button>))}</div>
 <div role="tabpanel" id={id + "-panel-map"} aria-labelledby={id + "-map"} hidden={tab !== "map"} lang={copy ? "en" : undefined}>{MBMT(tab === "map" && <>
  {MBMT(days.length > 0 && <div className="expedition-route-selector"><div className="expedition-route-selector-head"><strong>{MBMT("Explore the route by day")}</strong><span>{stageIndex === null ? MBMT("Entire itinerary") : MBMT(days[stageIndex]?.title)}</span></div><div className="expedition-route-days" role="group" aria-label={MBMT("Select route day")}><button type="button" aria-pressed={stageIndex === null} onClick={() => setStageIndex(null)}>{MBMT("All stages")}</button>{MBMT(days.map((d, i) => <button key={i} type="button" aria-pressed={stageIndex === i} onClick={() => setStageIndex(i)}>{MBMT(d.day || "Day " + (i + 1))}</button>))}</div>
  {MBMT(stageIndex !== null && <div className="expedition-route-stage-facts"><span>{MBMT(days[stageIndex].place || days[stageIndex].title)}</span><strong>{MBMT(formatRange(stageMetrics(days[stageIndex]).distance, "km"))}</strong><strong>{MBMT(formatRange(stageMetrics(days[stageIndex]).ascent, "m", "+"))}</strong></div>)}</div>)}
  <OsmRouteMap key={tourId + "-" + (stageIndex ?? "all")} tourId={tourId} name={name} destination={destination} days={days} routeMap={routeMap} stageIndex={stageIndex}/>
 </>)}</div>
 <div role="tabpanel" id={id + "-panel-elevation"} aria-labelledby={id + "-elevation"} hidden={tab !== "elevation"} lang={copy ? "en" : undefined}><ElevationGain days={days} metrics={metrics}/></div></>;
}
