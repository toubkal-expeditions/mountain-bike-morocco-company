import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/fr/translation";
import Image from "next/image";
import Link from "@/components/no-prefetch-link";
import type { ReactNode } from "react";
import imageSizes from "@/data/image-sizes.json";
import { whatsapp } from "@/data/site";
const sizes: Record<string, number[]> = imageSizes;
export function Photo({ src, alt, className, priority = false, sizes: responsiveSizes = "(max-width: 768px) 100vw, 50vw" }: {
    src: string;
    alt: string;
    className?: string;
    priority?: boolean;
    sizes?: string;
}) {
    const [width, height] = sizes[src] || [1400, 900];
    return <Image src={src} alt={MBMT(alt)} width={width} height={height} className={className} sizes={responsiveSizes} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"}/>;
}
export function Arrow() { return <span className="arrow" aria-hidden="true">↗</span>; }
export function ButtonLink({ href, children, variant = "", target }: {
    href: string;
    children: ReactNode;
    variant?: string;
    target?: "_blank";
}) {
    return <Link href={MBMH(href)} className={`btn ${variant}`} target={target} rel={target ? "noopener noreferrer" : undefined}>{MBMT(children)} <Arrow /></Link>;
}
export function TextLink({ href, children, target }: {
    href: string;
    children: ReactNode;
    target?: "_blank";
}) {
    return <Link href={MBMH(href)} className="text-link" target={target} rel={target ? "noopener noreferrer" : undefined}>{MBMT(children)} <Arrow /></Link>;
}
export function Subhero({ eyebrow, title, description, src }: {
    eyebrow: string;
    title: string;
    description?: string;
    src: string;
}) {
    return <section className="subhero"><Photo src={src} alt={MBMT(title)} priority sizes="100vw"/><div className="wrap"><div className="crumb"><Link href={MBMH("/")}>{MBMT("Home")}</Link> &nbsp; / &nbsp; {MBMT(eyebrow)}</div><span className="eyebrow light">{MBMT(eyebrow)}</span><h1>{MBMT(title)}</h1>{MBMT(description && <p>{MBMT(description)}</p>)}</div></section>;
}
export function CtaBand() { return <section className="cta-band"><div className="eyebrow light">{MBMT("Your Morocco, your way")}</div><h2>{MBMT("Let's create a ride")}<br /><em>{MBMT("worth remembering.")}</em></h2><p>{MBMT("Tell us about your cycling ambitions, preferred dates and the places you want to discover. We'll discuss a private journey built around you.")}</p><div className="actions"><ButtonLink href={MBMH("/contact")} variant="btn-gold">{MBMT("Plan Your Private Trip")}</ButtonLink><ButtonLink href={MBMH(whatsapp())} variant="btn-outline" target="_blank">{MBMT("Chat on WhatsApp")}</ButtonLink></div></section>; }
export function TextList({ items }: {
    items: string[];
}) { return <ul>{MBMT(items.map((item, i) => <li key={i}>{MBMT(item)}</li>))}</ul>; }
