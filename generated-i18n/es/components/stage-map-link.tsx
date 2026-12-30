"use client";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/es/translation";
export function StageMapLink({ stage, title, label = "View stage on map" }: {
    stage: number;
    title: string;
    label?: string;
}) {
    return <a className="stage-map-link" href={MBMH("#route")} onClick={() => window.dispatchEvent(new CustomEvent("mbm:show-stage", { detail: stage }))} aria-label={MBMT(label + ": " + title)}>{MBMT(label)} <span aria-hidden="true">↗</span></a>;
}
