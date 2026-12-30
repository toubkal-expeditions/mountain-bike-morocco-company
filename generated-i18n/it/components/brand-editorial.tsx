import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/it/translation";
import Link from "@/components/no-prefetch-link";
import type { ReactNode } from "react";
import { Arrow, Photo } from "@/generated-i18n/it/components/ui";
import { pic, whatsapp } from "@/data/site";
export function BrandIcon({ name }: {
    name: "mountain" | "route" | "bike" | "shield" | "home" | "people" | "phone" | "mail" | "pin" | "calendar" | "compass" | "check" | "clock";
}) {
    const paths: Record<typeof name, ReactNode> = {
        mountain: <><path d="m2 20 7-12 4 6 4-9 5 15H2Z"/><path d="m7 12 2 2 2-3m5-1 2 3 1-1"/></>,
        route: <><circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h9a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h9"/></>,
        bike: <><circle cx="5.5" cy="17" r="4"/><circle cx="18.5" cy="17" r="4"/><path d="m5.5 17 5-9 4 9h-9m9 0 3.5-12H15M9 8h4"/></>,
        shield: <><path d="M12 3 21 7v6c0 4-4 7-9 9-5-2-9-5-9-9V7z"/><path d="m8 12 3 3 5-6"/></>,
        home: <><path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-7h6v7"/></>,
        people: <><circle cx="9" cy="7" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 4a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v2"/></>,
        phone: <path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2z"/>,
        mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
        pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
        calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h3m3 0h3m-9 4h3"/></>,
        compass: <><circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6z"/></>,
        check: <path d="m5 12 4 4 10-10"/>,
        clock: <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,
    };
    return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{MBMT(paths[name])}</svg>;
}
export function BrandHeading({ kicker, title, description, center = false }: {
    kicker: string;
    title: ReactNode;
    description?: string;
    center?: boolean;
}) {
    return <div className={"brand-heading" + (center ? " center" : "")}><span className="brand-kicker">{MBMT(kicker)}</span><h2>{MBMT(title)}</h2>{MBMT(description && <p>{MBMT(description)}</p>)}</div>;
}
export function BrandButton({ href, children, gold = false }: {
    href: string;
    children: ReactNode;
    gold?: boolean;
}) { return <Link href={MBMH(href)} className={"brand-button" + (gold ? " gold" : "")}>{MBMT(children)}<Arrow /></Link>; }
export function BrandTextLink({ href, children }: {
    href: string;
    children: ReactNode;
}) { return <Link className="brand-text-link" href={MBMH(href)}>{MBMT(children)}<Arrow /></Link>; }
export function BrandClosing({ title, description, href = "/contact", label = "Plan your journey" }: {
    title: ReactNode;
    description: string;
    href?: string;
    label?: string;
}) {
    return <section className="brand-section brand-closing"><div className="brand-closing-image"><Photo src={pic("mountain-bike-morocco-hero")} alt={MBMT("")} sizes="100vw"/></div><div className="wrap brand-closing-inner"><div><span className="brand-kicker">{MBMT("Your Morocco, your way")}</span><h2>{MBMT(title)}</h2><p>{MBMT(description)}</p></div><div className="brand-closing-actions"><BrandButton href={MBMH(href)} gold>{MBMT(label)}</BrandButton><a href={MBMH(whatsapp())} target="_blank" rel="noopener noreferrer" className="brand-light-link">{MBMT("Chat on WhatsApp ")}<Arrow /></a></div></div></section>;
}
