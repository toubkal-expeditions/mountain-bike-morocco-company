"use client";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/fr/translation";
import { useState, useEffect, useRef } from "react";
import Link from "@/components/no-prefetch-link";
import { heroSlides } from "@/data/home";
import { categoryUrl } from "@/data/site";
import { HeroFacts, type HeroFact } from "@/generated-i18n/fr/components/hero-facts";
import { Photo, Arrow } from "@/generated-i18n/fr/components/ui";
const slideFacts: Record<string, HeroFact[]> = {
    mtb: [{ label: "Terrain", value: "Natural trails & singletrack" }, { label: "Regions", value: "High Atlas & beyond" }, { label: "Format", value: "Day rides to expeditions" }],
    "e-mtb": [{ label: "Terrain", value: "Valley tracks & mountain trails" }, { label: "Regions", value: "Atlas, Agafay & southern Morocco" }, { label: "Planning", value: "Pace & battery support by arrangement" }],
    gravel: [{ label: "Terrain", value: "Gravel pistes & quiet roads" }, { label: "Regions", value: "Atlas, desert & Atlantic coast" }, { label: "Format", value: "Day rides to expeditions" }],
    road: [{ label: "Terrain", value: "Paved roads & mountain passes" }, { label: "Regions", value: "Atlas, south & Atlantic" }, { label: "Format", value: "Private road cycling journeys" }],
    luxury: [{ label: "Experience", value: "Private cycling & considered stays" }, { label: "Regions", value: "Atlas & southern Morocco" }, { label: "Planning", value: "Tailored routes & arrangements" }],
    "private-groups": [{ label: "For whom", value: "Friends, families & cycling clubs" }, { label: "Ride styles", value: "MTB, E-MTB, gravel & road" }, { label: "Planning", value: "Dates & pace by arrangement" }]
};
export function HomeHero() {
    const [active, setActive] = useState(0);
    const slide = heroSlides[active];
    const options = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const list = options.current;
        const button = list?.children[active] as HTMLElement | undefined;
        if (!list || !button || list.scrollWidth <= list.clientWidth)
            return;
        const left = button.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
        if (left < list.scrollLeft || left + button.offsetWidth > list.scrollLeft + list.clientWidth) {
            list.scrollTo({ left: Math.max(0, left - (list.clientWidth - button.offsetWidth) / 2), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
        }
    }, [active]);
    const change = (step: number) => setActive(i => (i + step + heroSlides.length) % heroSlides.length);
    return <section className="home-hero" data-slide={slide.id} aria-label={MBMT("Explore our cycling styles")} aria-roledescription={MBMT("carousel")}>
    <div className="home-hero-picture" key={slide.image}><Photo src={slide.image} alt={MBMT(slide.alt)} priority sizes="100vw"/></div>
    <div className="home-hero-shade"/>
    <div className="wrap home-hero-content">
      <div className="home-hero-copy" key={slide.id}><span className="home-kicker on-dark">{MBMT(slide.eyebrow)}</span>
        <h1>{MBMT(slide.title)}<br /><em>{MBMT(slide.accent)}</em></h1>
        <p>{MBMT(slide.description)}</p>
        <HeroFacts facts={slideFacts[slide.id]}/>
        <div className="home-hero-actions"><Link className="home-action gold" href={MBMH(categoryUrl(slide.id))}>{MBMT(slide.cta)}<Arrow /></Link><Link href={MBMH("/contact")} className="home-action outline-light">{MBMT("Plan Your Ride ")}<Arrow /></Link></div>
      </div>
      <div className="hero-side-caption"><span className="hero-side-line"/><span>{MBMT("GUIDED BY LOCAL KNOWLEDGE")}</span></div>
    </div>
    <div className="home-hero-bottom"><div className="wrap home-hero-controls"><div ref={options} className="hero-slide-options" role="group" aria-label={MBMT("Select cycling experience")}>
      {MBMT(heroSlides.map((s, i) => <button key={s.id} className={active === i ? "active" : ""} type="button" aria-pressed={active === i} onClick={() => setActive(i)}><span>{MBMT(s.label)}</span></button>))}
    </div><div className="hero-prev-next"><button type="button" aria-label={MBMT("Previous experience")} onClick={() => change(-1)}>←</button><button type="button" aria-label={MBMT("Next experience")} onClick={() => change(1)}>→</button></div></div></div>
    <span className="sr-only" role="status" aria-live="polite">{MBMT(slide.label)} — {MBMT(active + 1)}{MBMT(" of ")}{MBMT(heroSlides.length)}</span>
  </section>;
}
