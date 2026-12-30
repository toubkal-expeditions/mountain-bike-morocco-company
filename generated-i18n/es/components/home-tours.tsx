"use client";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/es/translation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "@/components/no-prefetch-link";
import { tourUrl, styleName, durationShort, categoryUrl } from "@/data/site";
import type { TourSummary } from "@/data/types";
import { Arrow, Photo } from "@/generated-i18n/es/components/ui";
import { PremiumTourCard } from "@/generated-i18n/es/components/premium-tour-card";
export function HomeJourneyCard({ tour }: {
    tour: TourSummary;
}) { return <PremiumTourCard tour={tour} home/>; }
export function HomePopular({ tours, groups }: {
    tours: TourSummary[];
    groups: {
        id: string;
        label: string;
        tours: TourSummary[];
    }[];
}) {
    const [type, setType] = useState("all");
    const selected = type === "all" ? tours : groups.find(g => g.id === type)?.tours.slice(0, 6) || [];
    return <><div className="home-filter-tabs" role="group" aria-label={MBMT("Filter popular cycling tours")}>{MBMT([{ id: "all", label: "Featured" }, ...groups].map(g => <button key={g.id} type="button" aria-pressed={type === g.id} className={type === g.id ? "active" : ""} onClick={() => setType(g.id)}>{MBMT(g.label)}</button>))}</div><div className="home-popular-grid">{MBMT(selected.map(t => <HomeJourneyCard key={t.id} tour={t}/>))}</div><div className="home-center"><Link href={MBMH(type === "all" ? "/cycling-trips" : categoryUrl(type))} className="home-action dark">{MBMT("Explore all ")}{type === "all" ? MBMT("cycling") : MBMT(styleName(type))}{MBMT(" tours ")}<Arrow /></Link></div></>;
}
export function HomeRail({ children, label, className = "" }: {
    children: ReactNode;
    label: string;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [canBack, setCanBack] = useState(false), [canNext, setCanNext] = useState(true);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const update = () => { setCanBack(el.scrollLeft > 4); setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 5); };
        update();
        el.addEventListener("scroll", update, { passive: true });
        const observer = new ResizeObserver(update);
        observer.observe(el);
        return () => { el.removeEventListener("scroll", update); observer.disconnect(); };
    }, []);
    function move(dir: number) {
        const el = ref.current;
        if (!el)
            return;
        const first = el.firstElementChild as HTMLElement | null;
        const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
        el.scrollBy({ left: dir * ((first?.offsetWidth || el.clientWidth) + gap), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
    return <div className={`home-rail ${className}`}><div className="rail-controls"><span className="rail-help">{MBMT("Explore the collection")}</span><div><button type="button" aria-label={MBMF("Previous [[V0]]", [label])} onClick={() => move(-1)} disabled={!canBack}>←</button><button type="button" aria-label={MBMF("Next [[V0]]", [label])} onClick={() => move(1)} disabled={!canNext}>→</button></div></div><div ref={ref} className="rail-track" aria-label={MBMT(label)} tabIndex={0}>{MBMT(children)}</div></div>;
}
