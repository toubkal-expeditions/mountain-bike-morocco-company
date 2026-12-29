export type HeroFact={label:string;value:string};

/** A compact definition list, rendered as part of the photograph rather than a separate section. */
export function HeroFacts({facts,label="At a glance"}:{facts:readonly HeroFact[];label?:string}){
 const items=facts.filter(f=>f.label.trim()&&f.value.trim());
 if(!items.length)return null;
 return <dl className="hero-facts" aria-label={label}>{items.map((f,i)=><div key={i}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
}
