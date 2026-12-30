"use client";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/es/translation";
import { useState, useEffect, useRef, useId, type PointerEvent, type KeyboardEvent } from "react";
import dynamic from "next/dynamic";
import geography from "@/data/route-geography.json";
import type { TourDay } from "@/data/types";
import { Photo } from "@/generated-i18n/es/components/ui";
type Place = {
    id: string;
    name: string;
    lat: number;
    lon: number;
    area: boolean;
};
type Stage = {
    stage: number;
    ids: string[];
};
type Point = {
    x: number;
    y: number;
};
type View = {
    center: Point;
    zoom: number;
};
const locations: Record<string, Place> = geography.locations;
const routes: Record<string, Stage[]> = geography.routes;
const BASE = 256, MIN = 5, MAX = 15;
const TILE_URL = process.env.NEXT_PUBLIC_OSM_TILE_URL || "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
function project(lon: number, lat: number): Point {
    const r = clamp(lat, -85, 85) * Math.PI / 180;
    return { x: (lon + 180) / 360, y: (1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 };
}
function unproject(p: Point) { return { lon: p.x * 360 - 180, lat: Math.atan(Math.sinh(Math.PI * (1 - 2 * p.y))) * 180 / Math.PI }; }
function viewFor(places: Place[], destination: string, width: number, height: number): View {
    const fallback = Object.values(locations).filter(p => destination.toLowerCase().includes(p.name.toLowerCase()));
    const pts = (places.length ? places : fallback).map(p => project(p.lon, p.lat));
    if (!pts.length)
        return { center: project(-7.2, 31.6), zoom: 6 };
    if (pts.length === 1)
        return { center: pts[0], zoom: places.length && !places[0].area ? 11 : 8 };
    const left = Math.min(...pts.map(p => p.x)), right = Math.max(...pts.map(p => p.x)), top = Math.min(...pts.map(p => p.y)), bottom = Math.max(...pts.map(p => p.y));
    const zoom = clamp(Math.floor(Math.log2(Math.min((Math.max(100, width - 130)) / (Math.max(right - left, .000003) * BASE), (Math.max(100, height - 125)) / (Math.max(bottom - top, .000003) * BASE)))), MIN, 12);
    return { center: { x: (left + right) / 2, y: (top + bottom) / 2 }, zoom };
}
const tileUrl = (x: number, y: number, z: number) => TILE_URL.replace("{z}", String(z)).replace("{x}", String(x)).replace("{y}", String(y));
function InteractiveOsmRouteMap({ tourId, name, destination, days, routeMap, stageIndex = null }: {
    tourId: string;
    name: string;
    destination: string;
    days: TourDay[];
    routeMap?: string;
    stageIndex?: number | null;
}) {
    const stages = (routes[tourId] || []).filter(s => stageIndex === null || s.stage === stageIndex);
    const region = stageIndex === null ? destination : (days[stageIndex]?.place || destination);
    const seq = stages.flatMap(s => s.ids).filter((id, i, a) => i === 0 || id !== a[i - 1]).filter(id => locations[id]);
    const places = [...new Set(seq)].map(id => locations[id]);
    const canvas = useRef<HTMLDivElement>(null);
    const [size, setSize] = useState({ width: 800, height: 390 });
    const [enabled, setEnabled] = useState(false);
    const [view, setView] = useState<View | null>(null), [selected, setSelected] = useState<string | null>(null);
    const [drag, setDrag] = useState<Point>({ x: 0, y: 0 }), pointer = useRef<{
        id: number;
        x: number;
        y: number;
        dx: number;
        dy: number;
    } | null>(null);
    const [status, setStatus] = useState<Record<string, "loaded" | "error">>({});
    const titleId = useId();
    useEffect(() => {
        const el = canvas.current;
        if (!el)
            return;
        const measure = () => { const r = el.getBoundingClientRect(); if (r.width > 0 && r.height > 0)
            setSize(s => s.width === Math.round(r.width) && s.height === Math.round(r.height) ? s : { width: Math.round(r.width), height: Math.round(r.height) }); };
        measure();
        const resize = new ResizeObserver(measure);
        resize.observe(el);
        const visible = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) {
            setEnabled(true);
            visible.disconnect();
        } }, { threshold: .04 });
        visible.observe(el);
        return () => { resize.disconnect(); visible.disconnect(); };
    }, []);
    const { width, height } = size;
    const current = view || viewFor(places, region, width, height);
    const world = BASE * 2 ** current.zoom;
    const origin = { x: current.center.x * world - width / 2, y: current.center.y * world - height / 2 };
    const screen = (lon: number, lat: number) => { const p = project(lon, lat); return { x: p.x * world - origin.x, y: p.y * world - origin.y }; };
    const points = places.map((p, i) => ({ p, i, ...screen(p.lon, p.lat) }));
    const line = seq.map(id => { const p = locations[id]; return screen(p.lon, p.lat); });
    const tiles: {
        key: string;
        left: number;
        top: number;
        url: string;
    }[] = [];
    if (enabled) {
        const x0 = Math.floor(origin.x / BASE), x1 = Math.floor((origin.x + width - .01) / BASE), y0 = Math.max(0, Math.floor(origin.y / BASE)), y1 = Math.min(2 ** current.zoom - 1, Math.floor((origin.y + height - .01) / BASE));
        for (let y = y0; y <= y1; y++)
            for (let x = x0; x <= x1; x++) {
                const wrapped = ((x % (2 ** current.zoom)) + 2 ** current.zoom) % (2 ** current.zoom);
                tiles.push({ key: current.zoom + "/" + wrapped + "/" + y, left: x * BASE - origin.x, top: y * BASE - origin.y, url: tileUrl(wrapped, y, current.zoom) });
            }
    }
    const loaded = tiles.filter(t => status[t.key] === "loaded").length, failed = tiles.filter(t => status[t.key] === "error").length;
    const unavailable = enabled && tiles.length > 0 && failed === tiles.length;
    // Place legible stop labels without covering neighboring pins or map controls.
    const boxes = points.map(p => ({ x: p.x - 17, y: p.y - 17, w: 34, h: 34 }));
    boxes.push({ x: width - 56, y: 0, w: 56, h: 123 }, { x: 0, y: height - 71, w: 160, h: 71 }, { x: width - 191, y: height - 22, w: 191, h: 22 }, { x: 0, y: 0, w: 170, h: 36 });
    const labels = points.flatMap(p => {
        const w = Math.min(150, p.p.name.length * 6.6 + 16), h = 22;
        const variants = [[p.x + 18, p.y - h / 2], [p.x - w - 18, p.y - h / 2], [p.x - w / 2, p.y - 42], [p.x - w / 2, p.y + 19]];
        const found = variants.find(([x, y]) => x > 6 && x + w < width - 6 && y > 6 && y + h < height - 6 && !boxes.some(b => x < b.x + b.w && x + w > b.x && y < b.y + b.h && y + h > b.y));
        if (!found)
            return [];
        const [x, y] = found;
        boxes.push({ x, y, w, h });
        return [{ ...p, labelX: x, labelY: y }];
    });
    const locatorW = 144, locatorH = 100;
    const insetProject = (lo: number, la: number) => ({ x: (lo + 14) * locatorW / 14, y: (37 - la) * locatorH / 11 });
    const locatorLand = geography.land.map(r => r.map(([lo, la], i) => { const q = insetProject(lo, la); return (i ? "L" : "M") + q.x.toFixed(1) + " " + q.y.toFixed(1); }).join(" ") + "Z").join(" ");
    const locatorView = unproject(current.center), locatorPoint = insetProject(locatorView.lon, locatorView.lat);
    const hasSpace = width > 550 && !points.some(p => p.x < 185 && p.y > height - 168);
    const pos = unproject(current.center);
    const osmHref = `https://www.openstreetmap.org/#map=${current.zoom}/${pos.lat.toFixed(5)}/${pos.lon.toFixed(5)}`;
    const active = selected ? locations[selected] : null;
    const updateTile = (key: string, value: "loaded" | "error") => setStatus(s => s[key] === value ? s : { ...s, [key]: value });
    function movePixels(dx: number, dy: number) { setView({ zoom: current.zoom, center: { x: clamp(current.center.x - dx / world, 0, 1), y: clamp(current.center.y - dy / world, .02, .98) } }); }
    function zoom(by: number) { setView({ ...current, zoom: clamp(current.zoom + by, MIN, MAX) }); }
    function reset() { setView(null); setSelected(null); setDrag({ x: 0, y: 0 }); }
    function pick(id: string) {
        setSelected(s => s === id ? null : id);
        const p = locations[id], pt = screen(p.lon, p.lat);
        if (pt.x < 45 || pt.x > width - 45 || pt.y < 45 || pt.y > height - 45)
            setView({ ...current, center: project(p.lon, p.lat) });
    }
    function pointerDown(e: PointerEvent<HTMLDivElement>) {
        if (e.button !== 0 || e.target instanceof Element && e.target.closest("button,a"))
            return;
        if (e.pointerType === "touch")
            return; // Page scrolling stays natural on phones; use map controls to pan.
        pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
        e.currentTarget.setPointerCapture(e.pointerId);
    }
    function pointerMove(e: PointerEvent<HTMLDivElement>) {
        const p = pointer.current;
        if (!p || p.id !== e.pointerId)
            return;
        p.dx = e.clientX - p.x;
        p.dy = e.clientY - p.y;
        setDrag({ x: p.dx, y: p.dy });
    }
    function pointerEnd(e: PointerEvent<HTMLDivElement>) {
        const p = pointer.current;
        if (!p || p.id !== e.pointerId)
            return;
        if (e.type !== "pointercancel" && (p.dx || p.dy))
            movePixels(p.dx, p.dy);
        pointer.current = null;
        setDrag({ x: 0, y: 0 });
    }
    function onKey(e: KeyboardEvent<HTMLDivElement>) {
        if (e.target !== e.currentTarget)
            return;
        const directions: Record<string, [
            number,
            number
        ]> = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] };
        if (directions[e.key]) {
            e.preventDefault();
            movePixels(...directions[e.key]);
        }
        else if (["+", "=", "-", "Home"].includes(e.key)) {
            e.preventDefault();
            if (e.key === "Home")
                reset();
            else
                zoom(e.key === "-" ? -1 : 1);
        }
    }
    const land = geography.land.map(r => r.map(([lon, lat], i) => { const p = screen(lon, lat); return (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1); }).join(" ") + "Z").join(" ");
    const route = line.map((p, i) => (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1)).join(" ");
    return <div className="route-figure osm-figure">
  <div className="osm-heading"><div><span className="osm-overline">OpenStreetMap</span><h3>{stageIndex !== null ? MBMT((days[stageIndex]?.day || "Day " + (stageIndex + 1)) + " · " + (days[stageIndex]?.title || "Route")) : places.length > 1 ? MBMT("Journey map") : places.length === 1 ? MBMT("Tour location") : MBMT("Destination map")}</h3></div><span className="route-data-badge">{places.length > 1 ? MBMT(places.length + " stops") : places.length === 1 ? MBMT("1 stop") : MBMT("Region overview")}</span></div>
  <div ref={canvas} className="osm-canvas" tabIndex={0} role="region" aria-label={MBMF("Interactive map for [[V0]]. Arrow keys pan, plus and minus zoom, Home resets.", [name])} onKeyDown={onKey} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd}>
    <div className="osm-moving-layer" style={{ transform: `translate(${drag.x}px,${drag.y}px)` }}>
     <svg viewBox={`0 0 ${width} ${height}`} className="osm-base" aria-hidden="true"><rect width={width} height={height} fill="#c9dde0"/><path d={land} fill="#eceade" stroke="#aebfb3" strokeWidth="1.2"/>{MBMT(Array.from({ length: Math.ceil(width / 85) }, (_, i) => <line key={"x" + i} x1={i * 85} x2={i * 85} y1="0" y2={height} stroke="#9ba996" strokeDasharray="2 6" opacity=".33"/>))}{MBMT(Array.from({ length: Math.ceil(height / 85) }, (_, i) => <line key={"y" + i} x1="0" x2={width} y1={i * 85} y2={i * 85} stroke="#9ba996" strokeDasharray="2 6" opacity=".33"/>))}</svg>
     <div className="osm-tiles" aria-hidden="true">{MBMT(tiles.map(t => <img key={t.key} className={status[t.key] === "error" ? "osm-tile tile-error" : "osm-tile"} src={t.url} alt={MBMT("")} width={256} height={256} draggable={false} decoding="async" referrerPolicy="strict-origin-when-cross-origin" onLoad={() => updateTile(t.key, "loaded")} onError={() => updateTile(t.key, "error")} style={{ left: t.left, top: t.top }}/>))}</div>
     <svg className="osm-route-line" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {MBMT(line.length > 1 && <><path d={route} fill="none" stroke="#fffdf4" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round"/><path d={route} fill="none" stroke="#986035" strokeWidth="3.5" strokeDasharray="7 6" strokeLinecap="round" strokeLinejoin="round"/></>)}
      {MBMT(points.filter(m => m.p.area).map(m => <circle key={m.p.id} cx={m.x} cy={m.y} r="22" stroke="#7b573b" strokeDasharray="3 4" fill="#dbb78e66"/>))}
     </svg>
     {MBMT(points.map(({ p, i, x, y }) => <button type="button" key={p.id} className={"osm-pin " + (selected === p.id ? "active" : "") + (i === 0 ? " start" : "")} aria-label={MBMF("Stop [[V0]]: [[V1]]", [i + 1, p.name])} aria-pressed={selected === p.id} tabIndex={x < 0 || x > width || y < 0 || y > height ? -1 : 0} style={{ left: x, top: y }} onClick={() => pick(p.id)} title={MBMT(p.name + (p.area ? " (approximate area)" : ""))}>{MBMT(i + 1)}</button>))}
     {MBMT((unavailable || !loaded) && labels.filter(m => m.p.id !== selected).map(m => <span key={m.p.id} className="osm-fallback-label" style={{ left: m.labelX, top: m.labelY }}>{MBMT(m.p.name)}</span>))}
     {MBMT(active && points.filter(m => m.p.id === active.id).map(m => <div className="osm-pin-label" key={m.p.id} style={{ left: clamp(m.x, 90, width - 90), top: clamp(m.y - 27, 34, height - 20) }}>{MBMT(m.p.name)}</div>))}
    </div>
    <div className="osm-map-controls" aria-label={MBMT("Map controls")}><button type="button" aria-label={MBMT("Zoom in")} onClick={() => zoom(1)} disabled={current.zoom >= MAX}>+</button><button type="button" aria-label={MBMT("Zoom out")} onClick={() => zoom(-1)} disabled={current.zoom <= MIN}>−</button><button type="button" aria-label={MBMT("Fit all stops")} onClick={reset} title={MBMT("Fit all stops")}>⌖</button></div>
    <div className="osm-pan-controls" aria-label={MBMT("Pan map")}><button type="button" aria-label={MBMT("Pan left")} onClick={() => movePixels(100, 0)}>←</button><button type="button" aria-label={MBMT("Pan up")} onClick={() => movePixels(0, 100)}>↑</button><button type="button" aria-label={MBMT("Pan down")} onClick={() => movePixels(0, -100)}>↓</button><button type="button" aria-label={MBMT("Pan right")} onClick={() => movePixels(-100, 0)}>→</button></div>
    {MBMT((unavailable || !loaded) && hasSpace && <div className="osm-locator" aria-hidden="true"><svg viewBox={`0 0 ${locatorW} ${locatorH}`}><rect width={locatorW} height={locatorH} fill="#c9dde0"/><path d={locatorLand} fill="#f0eddf" stroke="#aebfb3" strokeWidth=".8"/><rect x={Math.max(0, Math.min(locatorW - 10, locatorPoint.x - 5))} y={Math.max(0, Math.min(locatorH - 10, locatorPoint.y - 5))} width="10" height="10" stroke="#a5774d" strokeWidth="2" fill="#a5774d55"/></svg><span>{MBMT("Map location \u00B7 Morocco")}</span></div>)}
    <span className="osm-map-status" role="status">{unavailable ? MBMT("Base map unavailable") : enabled && !loaded && !failed ? MBMT("Loading map…") : !enabled ? MBMT("Map preview") : failed > 0 ? MBMT("Some tiles unavailable") : MBMT("")}</span>
    <div className="osm-attribution"><a href={MBMH("https://www.openstreetmap.org/copyright")} target="_blank" rel="noopener noreferrer">{MBMT("\u00A9 OpenStreetMap contributors")}</a></div>
  </div>
  {MBMT(unavailable && <p className="osm-unavailable">{MBMT("OpenStreetMap tiles could not load. The geographic overview and itinerary stops remain available below.")}</p>)}
  <div className="osm-map-caption"><div>{MBMT(places.length > 1 && <span><i className="route-key-dash"/>{MBMT(" Itinerary sequence")}</span>)}{MBMT(places.length > 0 && <span><i className="route-key-point"/>{MBMT(" Known stop")}</span>)}{MBMT(places.some(p => p.area) && <span><i className="route-key-area"/>{MBMT(" Approximate area")}</span>)}</div><a href={MBMH(osmHref)} target="_blank" rel="noopener noreferrer">{MBMT("Open full map \u2197")}</a></div>
  {MBMT(!!places.length && <div className="osm-stops"><h4 id={titleId}>{MBMT("Along the way")}</h4><div className="route-place-list" aria-labelledby={titleId}>{MBMT(places.map((p, i) => <button key={p.id} type="button" className={selected === p.id ? "selected" : ""} aria-pressed={selected === p.id} onClick={() => pick(p.id)}><span>{MBMT(i + 1)}</span>{MBMT(p.name)}{MBMT(p.area && <small>{MBMT("area")}</small>)}</button>))}</div>
  {MBMT(active && <div className="route-selected-info"><strong>{MBMT(active.name)}</strong><span>{MBMT(stages.filter(s => s.ids.includes(active.id)).map(s => days[s.stage]?.day || "Stage " + (s.stage + 1)).join(" · "))}</span><a href={MBMH(`https://www.openstreetmap.org/?mlat=${active.lat}&mlon=${active.lon}#map=12/${active.lat}/${active.lon}`)} rel="noopener noreferrer" target="_blank">{MBMT("View location \u2197")}</a></div>)}</div>)}
  <p className="route-disclosure">{places.length > 1 ? MBMT("The dashed line connects known itinerary stops, not a navigable cycling track. Exact trails and transfers are confirmed locally.") : places.length === 1 ? MBMT("This is a known itinerary location; the exact riding route will be confirmed by your guide.") : MBMT("This regional map shows the destination only. Specific route stops are not yet available for this selection.")}{MBMT(" Waypoint data: ")}<a href={MBMH("https://www.geonames.org/")} target="_blank" rel="noopener noreferrer">{MBMT("GeoNames (CC BY 4.0)")}</a>. <a href={MBMH("https://www.naturalearthdata.com/")} target="_blank" rel="noopener noreferrer">{MBMT("Natural Earth")}</a>{MBMT(" provides the offline coastline. ")}<a href={MBMH("https://www.openstreetmap.org/fixthemap")} target="_blank" rel="noopener noreferrer">{MBMT("Report a map issue")}</a>.</p>
  {MBMT(routeMap && <details className="route-stages"><summary>{MBMT("Company route map")}</summary><Photo src={routeMap} alt={MBMT(name + " company-supplied route map")}/></details>)}
  {MBMT(stageIndex === null && days.length > 0 && <details className="route-stages"><summary>{MBMT("Day-by-day locations")}</summary><ol>{MBMT(days.map((d, i) => <li key={i}><strong>{MBMT(d.day || "Day " + (i + 1))}</strong><span>{MBMT(d.place || d.title)}</span></li>))}</ol></details>)}
 </div>;
}
export const OsmRouteMap = dynamic(() => Promise.resolve(InteractiveOsmRouteMap), { ssr: false, loading: () => <div className="route-figure osm-figure"><div className="osm-canvas" role="status">{MBMT("Loading map\u2026")}</div></div> });
