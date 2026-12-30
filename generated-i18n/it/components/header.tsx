"use client";
import { CyclingMenuIcon } from "@/components/localized-cycling-menu-icon";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/it/translation";
import Link from "@/components/no-prefetch-link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { company, cyclingStyles, categoryUrl, destinationUrl, pic, whatsapp } from "@/data/site";
import type { Destination } from "@/data/types";
import { Photo } from "@/generated-i18n/it/components/ui";
import { useSaved } from "@/generated-i18n/it/components/saved-provider";
import { LanguageSelector } from "@/components/language-selector";
type Item = {
    name: string;
    desc: string;
    href: string;
};
type Group = {
    name: string;
    intro: string;
    image: string;
    items: Item[];
};
const iconProps = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.65, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
function Heart() { return <svg {...iconProps} aria-hidden="true"><path d="M20.8 4.6c-2.3-2.3-6-2.1-8.1.3l-.7.8-.7-.8C9.2 2.5 5.5 2.3 3.2 4.6c-2.3 2.3-2.3 6 0 8.3L12 21l8.8-8.1c2.3-2.3 2.3-6 0-8.3Z"/></svg>; }
function Chevron() { return <svg {...iconProps} width="13" height="13" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>; }
function WhatsAppIcon() { return <svg {...iconProps} aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L4 20l.8-3.8a8.5 8.5 0 1 1 15.7-4.5Z"/><path d="M9 8c-1.3 0-1.4 1.5-.8 2.8 1.1 2.3 3.2 4 5.5 4.9 1.3.5 2.4-.2 2.4-1.3l-2.2-1.3-.9 1c-1.5-.7-2.7-2-3.3-3.4l.7-.9L9 8Z"/></svg>; }
export function Header({ destinations }: {
    destinations: Pick<Destination, "id" | "name">[];
}) {
    const { ids } = useSaved(), pathname = MBMP(usePathname());
    const [open, setOpen] = useState<string | null>(null), [mobile, setMobile] = useState(false), [scrolled, setScrolled] = useState(false);
    const shell = useRef<HTMLElement>(null);
    const close = () => { setOpen(null); setMobile(false); };
    useEffect(() => { setOpen(null); setMobile(false); }, [pathname]);
    useEffect(() => {
        const scroll = () => setScrolled(window.scrollY > 400);
        const key = (e: KeyboardEvent) => { if (e.key === "Escape") {
            setOpen(null);
            setMobile(false);
        } };
        const outside = (e: PointerEvent) => { if (e.target instanceof Node && !shell.current?.contains(e.target)) {
            setOpen(null);
            setMobile(false);
        } };
        const resize = () => { if (window.innerWidth >= 900)
            setMobile(false); };
        scroll();
        window.addEventListener("scroll", scroll, { passive: true });
        window.addEventListener("resize", resize);
        document.addEventListener("keydown", key);
        document.addEventListener("pointerdown", outside);
        return () => { window.removeEventListener("scroll", scroll); window.removeEventListener("resize", resize); document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); };
    }, []);
    const groups: Group[] = [
        { name: "Cycling Trips", intro: "Find your perfect ride", image: pic("atlas-to-desert-biking-tour"), items: [{ name: "All Cycling Tours", desc: "Explore every journey", href: "/cycling-trips" }, ...cyclingStyles.map(s => ({ name: s.name, desc: s.desc, href: categoryUrl(s.id) })), { name: "From Marrakech", desc: "Start in the Red City", href: "/cycling-trips/from-marrakech" }, { name: "High Atlas Cycling", desc: "Explore our mountain region", href: "/cycling-trips/high-atlas" }] },
        { name: "MTB Guides", intro: "Ride with local knowledge", image: pic("singletrack-mtb-atlas-mountains"), items: [
                { name: "All Cycling Guides", desc: "Our complete collection of specialist guides", href: "/guides" },
                { name: "Mountain Bike Tours from Marrakech", desc: "Discover rides starting in Marrakech", href: "/mountain-bike-tours-from-marrakech" },
                { name: "Atlas Mountains MTB Tours", desc: "Explore trails across the High Atlas", href: "/atlas-mountains-mtb-tours" },
                { name: "Private Mountain Bike Tours in Morocco", desc: "Personalised private adventures", href: "/private-mountain-bike-tours-morocco" },
                { name: "Beginner Mountain Biking", desc: "Find the right ride for your experience", href: "/beginner-mountain-biking-morocco" },
                { name: "One-Day MTB Trips from Marrakech", desc: "Find a ride when you have one day", href: "/one-day-mtb-trips-from-marrakech" },
                { name: "E-Bike Tours Morocco", desc: "Explore Morocco with electric assistance", href: "/cycling-trips/e-mtb" },
                { name: "E-Bike Tours in the Atlas", desc: "Electric mountain biking around Imlil", href: "/e-bike-tour-atlas-mountains" },
                { name: "Enduro MTB Morocco", desc: "Technical trails and natural descents", href: "/enduro-mtb-biking-tour-morocco" },
                { name: "Gravel Bike Tours Morocco", desc: "Discover Morocco’s gravel routes", href: "/gravel-bike-tours-morocco" },
                { name: "High Atlas Gravel Tours", desc: "Remote valley tracks and mountain roads", href: "/gravel-bike-tour-in-the-high-atlas-mountains" },
                { name: "Guided MTB Holidays", desc: "Multi-day adventures with local expertise", href: "/guided-mountain-bike-holidays-morocco" },
                { name: "Luxury Mountain Biking", desc: "Private rides with considered accommodation", href: "/luxury-mountain-biking-tour" },
                { name: "Cycling Holidays 2027–2028", desc: "Plan your future cycling adventure", href: "/morocco-cycling-holidays-2027-2028" },
                { name: "Mountain Biking in the Atlas", desc: "Explore the High Atlas riding regions", href: "/mountain-biking-atlas-mountains" },
                { name: "Cycling Holidays in Morocco", desc: "Compare styles, regions and trip formats", href: "/cycling-holiday-morocco" },
                { name: "Atlas Road Cycling", desc: "Mountain passes and scenic climbs", href: "/atlas-mountains-road-cycling-tour" },
                { name: "Road Cycling Tours Morocco", desc: "Explore mountain passes and open roads", href: "/road-cycling-tours-morocco" },
                { name: "Atlas Mountain Bike Trails", desc: "High passes and village singletrack", href: "/atlas-mountain-bike-trails" },
                { name: "Singletrack MTB", desc: "Explore natural High Atlas trails", href: "/singletrack-mtb-atlas-mountains" }
            ] },
        { name: "Destinations", intro: "Discover Morocco by bike", image: pic("8-day-morocco-cycling-tour-atlas-mountains"), items: [{ name: "All Destinations", desc: "Explore every region", href: "/destinations" }, { name: "Imlil Valley", desc: "Explore our local mountain base", href: "/destinations/imlil" }, ...destinations.map(d => ({ name: d.name, desc: "Explore cycling in " + d.name, href: destinationUrl(d.id) }))] }
    ];
    const trip = pathname.includes("/trip/") ? pathname.split("/").filter(Boolean).at(-1)?.replace(/-/g, " ") : undefined;
    const message = "Hello Mountain Bike Morocco! I would like to check availability for " + (trip || "a cycling trip") + ". My preferred dates and group size are: ";
    return <>
  <header id="header" ref={shell} className="mbm-nav-shell">
   <div className="mbm-utility"><div className="wrap"><span>{MBMT("Private cycling journeys \u00B7 Morocco")}</span><a href={MBMH(whatsapp())} target="_blank" rel="noopener noreferrer">{MBMT("Speak to our local team ")}<span>{MBMT(company.phone)}</span></a></div></div>
   <div className="wrap mbm-nav-inner">
    <Link className="mbm-logo" href={MBMH("/")} aria-label={MBMT("Mountain Bike Morocco home")} onClick={close}><Photo src={pic("mountain-bike-morocco-logo")} alt={MBMT("Mountain Bike Morocco")} priority sizes="200px"/></Link>
    <nav id="mbm-nav" className={mobile ? "mbm-nav is-open" : "mbm-nav"} aria-label={MBMT("Main navigation")}>
     <Link href={MBMH("/")} aria-current={pathname === "/" ? "page" : undefined} onClick={close}>{MBMT("Home")}</Link>
     {MBMT(groups.filter(g => g.name !== "MTB Guides").map((g, i) => <div className="mbm-group" key={g.name}>
      <button type="button" aria-expanded={open === g.name} aria-controls={"mbm-mega-" + i} onClick={() => setOpen(v => v === g.name ? null : g.name)}>{MBMT(g.name)}<Chevron /></button>
      <div id={"mbm-mega-" + i} className="mbm-mega" data-mbm-menu={g.name === "Destinations" ? "destinations" : undefined} hidden={open !== g.name}>
       <div className="mbm-mega-intro"><Photo src={g.image} alt={MBMT("")} sizes="300px"/><div><span>Mountain Bike Morocco</span><strong>{MBMT(g.name)}</strong><p>{MBMT(g.intro)}</p></div></div>
       <div className="mbm-mega-grid">{MBMT(g.items.map(item => <Link key={item.href} href={MBMH(item.href)} onClick={close}><CyclingMenuIcon path={item.href}/><span><strong>{MBMT(item.name)}</strong><small>{MBMT(item.desc)}</small></span><span className="mbm-menu-arrow" aria-hidden="true">↗</span></Link>))}</div>
      </div>
     </div>))}
     <Link href={MBMH("/guides")} aria-current={pathname === "/guides" ? "page" : undefined} onClick={close}>{MBMT("MTB Guides")}</Link>
     <Link href={MBMH("/events")} aria-current={pathname === "/events" ? "page" : undefined} onClick={close}>{MBMT("Events")}</Link><Link href={MBMH("/about")} aria-current={pathname === "/about" ? "page" : undefined} onClick={close}>{MBMT("About")}</Link><Link href={MBMH("/journal")} aria-current={pathname === "/journal" ? "page" : undefined} onClick={close}>{MBMT("Journal")}</Link>
     <Link className="mbm-plan mbm-mobile-plan" href={MBMH("/contact")} onClick={close}>{MBMT("Plan your trip ")}<span aria-hidden="true">↗</span></Link>
    </nav>
    <div className="mbm-nav-actions"><Link className="mbm-saved" href={MBMH("/saved")} aria-label={MBMF("Saved tours ([[V0]])", [ids.length])} onClick={close}><Heart />{MBMT(ids.length > 0 && <span>{MBMT(ids.length)}</span>)}</Link><LanguageSelector onOpen={close}/><Link className="mbm-plan mbm-desktop-plan" href={MBMH("/contact")} onClick={close}>{MBMT("Plan your trip ")}<span aria-hidden="true">↗</span></Link><button className="mbm-toggle" type="button" aria-label={mobile ? MBMT("Close menu") : MBMT("Open menu")} aria-expanded={mobile} aria-controls="mbm-nav" onClick={() => { setMobile(v => !v); setOpen(null); }}><span aria-hidden="true">{mobile ? MBMT("×") : MBMT("☰")}</span><span>{mobile ? MBMT("Close") : MBMT("Menu")}</span></button></div>
   </div>
  </header>
  <div className="mbm-float"><button type="button" hidden={!scrolled} className="mbm-top" aria-label={MBMT("Back to top")} onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>↑</button><a className="mbm-wa" href={MBMH(whatsapp(message))} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /><span>{MBMT("Check availability")}</span></a></div>
 </>;
}
