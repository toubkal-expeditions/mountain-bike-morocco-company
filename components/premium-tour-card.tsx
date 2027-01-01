import { TourBadgeStack } from "@/components/tour-merit-badge";
import Link from "@/components/no-prefetch-link";
import type {TourSummary} from "@/data/types";
import {tourUrl,styleName} from "@/data/site";
import {difficultyLabel,formatRange,formatNumber,terrainLabel} from "@/data/tour-metrics";
import {Photo,Arrow} from "./ui";
import {tourIntro} from "@/data/tour-intros";
import {SaveButton} from "./saved-provider";
import type {LocalizedCatalogueCopy} from "@/data/category-locales";

export function PremiumTourCard({tour:t,home=false,copy}:{tour:TourSummary;home?:boolean;copy?:LocalizedCatalogueCopy}){
 const u=copy?.ui,translated=copy?.tours?.[t.id],lang=copy&&!translated?"en":undefined,name=translated?.name||t.name;
 const style=copy?.styles[t.categories[0]]||styleName(t.categories[0]);
 const level=difficultyLabel(t.difficulty), terrain=terrainLabel(t.categories);
 const difficulty=u?({"To confirm":u.difficultyUnknown,"Moderate–hard":u.difficultyModerateHard,"Easy–moderate":u.difficultyEasyModerate,"Intermediate–advanced":u.difficultyInterAdvanced,Challenging:u.difficultyChallenging,Moderate:u.difficultyModerate,Easy:u.difficultyEasy}[level]||level):level;
 const terrainText=u?({"Mountain trails & tracks":u.terrainMtb,"Mountain tracks & trails":u.terrainEmtb,"Gravel tracks & roads":u.terrainGravel,"Paved roads & mountain passes":u.terrainRoad,"Tailored to your chosen route":u.terrainOther}[terrain]||terrain):terrain;
 const url=translated?.href||tourUrl(t.id), dayText=t.duration.split("/")[0], dayRange=dayText.match(/(\d+)\s*(?:to|–|—|-)\s*(\d+)\s*days?/i);
 const days=dayRange?dayRange[1]+"–"+dayRange[2]:(dayText.match(/(\d+)\s*(?:full\s+)?days?/i)?.[1]||(/^one\s+(?:full\s+)?day\b/i.test(dayText.trim())?"1":undefined))||(u?.custom||"Custom");
 const stats=[
 {label:u?.distance||"DISTANCE",value:formatRange(t.metrics?.distance,"km"),note:u?.distNote||"Indicative total cycling distance"},
 {label:u?.gain||"GAIN",value:formatRange(t.metrics?.ascent,"m","+"),note:u?.gainNote||"Indicative total elevation gain"},
 {label:u?.high||"HIGH POINT",value:t.metrics?.highPoint!==undefined?formatNumber(t.metrics.highPoint)+" m":"—",note:u?.highNote||"Highest explicitly listed high point; actual route maximum to confirm"},
 {label:u?.days||"DAYS",value:days,note:u?.daysNote||t.duration},
 ];
 return <article className={"premium-tour-card "+(home?"home-journey-card":"tour-card")}>
  <div className="premium-card-image"><Link href={url} aria-label={(u?.view||"View")+" "+name+(lang?" (EN)":"")} hrefLang={lang} prefetch={false}><Photo src={t.image} alt={name} sizes="(max-width: 600px) 85vw, (max-width: 1000px) 45vw, 31vw"/></Link>
    <span className="premium-card-category">{style}</span><span className="premium-card-level" title={copy?difficulty:t.difficulty||"Difficulty to be confirmed"}>{difficulty}</span>
    <TourBadgeStack id={t.id} locale={copy?.lang||"en"}><dl className="premium-card-stats">{stats.map(s=><div key={s.label} title={s.note}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl></TourBadgeStack>
  </div>
  <div className="premium-card-body">
   <div className="premium-card-topline"><span>{copy?style:t.tourType||style}{lang&&<> <span className="mbm-en-tag" title={u?.englishNotice}>EN</span></>}</span><SaveButton id={t.id} name={t.name} labels={u?{save:u.save,remove:u.remove}:undefined}/></div>
   <h3 lang={lang}><Link href={url} hrefLang={lang} prefetch={false}>{name}</Link></h3><p lang={lang} className="premium-card-description">{translated?.intro||tourIntro(t)}</p>
   <div className="premium-card-terrain"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h10a4 4 0 0 1 0 8H7a3 3 0 1 0 0 6h10"/></svg><span><strong>{u?.terrain||"Terrain"}</strong> {terrainText}</span></div>
   <span className="premium-card-note">{u?.figures||"Indicative trip figures · confirmed with your guide"}</span>
   <div className="premium-card-actions"><Link href={url+"#book"} className="premium-book-btn" hrefLang={lang} prefetch={false}>{u?.booking||"Booking"} <Arrow/></Link><Link href={url} className="premium-itinerary-btn" hrefLang={lang} prefetch={false}>{u?.itinerary||"View itinerary"} <Arrow/></Link></div>
  </div>
 </article>
}
