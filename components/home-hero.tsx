"use client";
import {useState,useEffect,useRef} from "react";
import Link from "@/components/no-prefetch-link";
import {heroSlides} from "@/data/home";
import {categoryUrl} from "@/data/site";
import {HeroFacts,type HeroFact} from "./hero-facts";
import {Photo,Arrow} from "./ui";
const slideFacts:Record<string,HeroFact[]>={
 mtb:[{label:"Terrain",value:"Natural trails & singletrack"},{label:"Regions",value:"High Atlas & beyond"},{label:"Format",value:"Day rides to expeditions"}],
 "e-mtb":[{label:"Terrain",value:"Valley tracks & mountain trails"},{label:"Regions",value:"Atlas, Agafay & southern Morocco"},{label:"Planning",value:"Pace & battery support by arrangement"}],
 gravel:[{label:"Terrain",value:"Gravel pistes & quiet roads"},{label:"Regions",value:"Atlas, desert & Atlantic coast"},{label:"Format",value:"Day rides to expeditions"}],
 road:[{label:"Terrain",value:"Paved roads & mountain passes"},{label:"Regions",value:"Atlas, south & Atlantic"},{label:"Format",value:"Private road cycling journeys"}],
 luxury:[{label:"Experience",value:"Private cycling & considered stays"},{label:"Regions",value:"Atlas & southern Morocco"},{label:"Planning",value:"Tailored routes & arrangements"}],
 "private-groups":[{label:"For whom",value:"Friends, families & cycling clubs"},{label:"Ride styles",value:"MTB, E-MTB, gravel & road"},{label:"Planning",value:"Dates & pace by arrangement"}]
};
export function HomeHero(){
  const [active,setActive]=useState(0);
  const slide=heroSlides[active];
  const options=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const list=options.current;const button=list?.children[active] as HTMLElement|undefined;
    if(!list||!button||list.scrollWidth<=list.clientWidth)return;
    const left=button.getBoundingClientRect().left-list.getBoundingClientRect().left+list.scrollLeft;
    if(left<list.scrollLeft||left+button.offsetWidth>list.scrollLeft+list.clientWidth){
      list.scrollTo({left:Math.max(0,left-(list.clientWidth-button.offsetWidth)/2),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    }
  },[active]);
  const change=(step:number)=>setActive(i=>(i+step+heroSlides.length)%heroSlides.length);
  return <section className="home-hero" data-slide={slide.id} aria-label="Explore our cycling styles" aria-roledescription="carousel">
    <div className="home-hero-picture" key={slide.image}><Photo src={slide.image} alt={slide.alt} priority sizes="100vw"/></div>
    <div className="home-hero-shade"/>
    <div className="wrap home-hero-content">
      <div className="home-hero-copy" key={slide.id}><span className="home-kicker on-dark">{slide.eyebrow}</span>
        <h1>{slide.title}<br/><em>{slide.accent}</em></h1>
        <p>{slide.description}</p>
        <HeroFacts facts={slideFacts[slide.id]}/>
        <div className="home-hero-actions"><Link className="home-action gold" href={categoryUrl(slide.id)}>{slide.cta}<Arrow/></Link><Link href="/contact" className="home-action outline-light">Plan Your Ride <Arrow/></Link></div>
      </div>
      <div className="hero-side-caption"><span className="hero-side-line"/><span>GUIDED BY LOCAL KNOWLEDGE</span></div>
    </div>
    <div className="home-hero-bottom"><div className="wrap home-hero-controls"><div ref={options} className="hero-slide-options" role="group" aria-label="Select cycling experience">
      {heroSlides.map((s,i)=><button key={s.id} className={active===i?"active":""} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}><span>{s.label}</span></button>)}
    </div><div className="hero-prev-next"><button type="button" aria-label="Previous experience" onClick={()=>change(-1)}>←</button><button type="button" aria-label="Next experience" onClick={()=>change(1)}>→</button></div></div></div>
    <span className="sr-only" role="status" aria-live="polite">{slide.label} — {active+1} of {heroSlides.length}</span>
  </section>
}
