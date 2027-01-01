import type {ReactNode} from "react";
import configured from "@/data/tour-badges.json";
import settings from "@/data/tour-sticker-settings.json";
import styles from "./tour-merit-badge.module.css";

const copy = {
  en: {"popular-choice":"POPULAR","featured":"FEATURED","best-seller":"BEST SELLER","new-adventure":"NEW","promotion":"PROMOTION","adventure":"ADVENTURE"},
  fr: {"popular-choice":"POPULAIRE","featured":"À DÉCOUVRIR","best-seller":"MEILLEURE VENTE","new-adventure":"NOUVEAU","promotion":"PROMO","adventure":"AVENTURE"},
  es: {"popular-choice":"POPULAR","featured":"DESTACADO","best-seller":"MÁS VENDIDO","new-adventure":"NUEVO","promotion":"PROMOCIÓN","adventure":"AVENTURA"},
  it: {"popular-choice":"POPOLARE","featured":"IN EVIDENZA","best-seller":"PIÙ VENDUTO","new-adventure":"NOVITÀ","promotion":"PROMOZIONE","adventure":"AVVENTURA"},
  de: {"popular-choice":"BELIEBT","featured":"TIPP","best-seller":"BESTSELLER","new-adventure":"NEU","promotion":"ANGEBOT","adventure":"ABENTEUER"},
} as const;
const descriptions = {
  en: {"popular-choice":"Popular choice","featured":"Featured tour","best-seller":"Best seller","new-adventure":"New adventure","promotion":"Promotion","adventure":"Cycling adventure"},
  fr: {"popular-choice":"Très apprécié","featured":"Circuit à découvrir","best-seller":"Meilleure vente","new-adventure":"Nouvelle aventure","promotion":"Offre spéciale","adventure":"Aventure à vélo"},
  es: {"popular-choice":"Muy popular","featured":"Ruta destacada","best-seller":"Más vendido","new-adventure":"Nueva aventura","promotion":"Promoción","adventure":"Aventura en bicicleta"},
  it: {"popular-choice":"Scelta popolare","featured":"Tour in evidenza","best-seller":"Più venduto","new-adventure":"Nuova avventura","promotion":"Promozione","adventure":"Avventura in bici"},
  de: {"popular-choice":"Beliebte Wahl","featured":"Tourentipp","best-seller":"Bestseller","new-adventure":"Neues Abenteuer","promotion":"Angebot","adventure":"Radabenteuer"},
} as const;
type Locale=keyof typeof copy;
type Badge=keyof typeof copy.en;
const badges:Record<string,string>=configured;
const scalloped="M98.5 20.3 Q110.5 19.8 104.4 29.3 Q116 31.5 107.5 39.2 Q118 44.1 107.7 49.4 Q116.5 56.7 105 59.4 Q111.5 68.6 99.5 68.5 Q103.3 79.1 91.5 76.2 Q92.4 87.6 81.5 82.1 Q79.5 93.5 70.1 85.8 Q65.3 96.6 58 87 Q50.7 96.6 45.9 85.8 Q36.5 93.5 34.5 82.1 Q23.6 87.6 24.5 76.2 Q12.7 79.1 16.5 68.5 Q4.5 68.6 11 59.4 Q-.5 56.7 8.3 49.4 Q-2 44.1 8.5 39.2 Q0 31.5 11.6 29.3 Q5.5 19.8 17.5 20.3 Q12 13 20 12 L96 12 Q104 13 98.5 20.3 Z";

/** One overlay, shared by home, category, all tours, guide, destination and saved cards. */
export function TourBadgeStack({id,locale="en",children}:{id:string;locale?:string;children:ReactNode}){
  const configuredKind=badges[id];
  const candidate=configuredKind || (settings.showOnEveryTour?"adventure":"");
  if (!candidate || !Object.prototype.hasOwnProperty.call(copy.en,candidate)) return <>{children}</>;
  const kind=candidate as Badge;
  const language=locale.toLowerCase().split("-")[0] as Locale;
  const lang=Object.prototype.hasOwnProperty.call(copy,language)?language:"en";
  return <div className={styles.stack}>
    <span className={styles.sticker+(kind==="new-adventure"?" "+styles.newSticker:"")} data-tour-badge={kind} data-tour-id={id} role="img" aria-label={descriptions[lang][kind]} lang={lang}>
      <svg className={styles.seal} viewBox="0 0 116 96" aria-hidden="true" focusable="false">
        <path d={scalloped} fill="#d61920"/>
        <path d="M16 21C38 13 78 13 100 21L96 28C72 23 44 23 20 28Z" fill="#9d0f16" opacity=".26"/>
        <path d="M22 12C34 9 46 10 58 10S82 9 94 12C88 16 83 20 73 21C62 23 54 22 43 21C33 20 28 16 22 12Z" fill="#e6e3dc"/>
        <path d="M22 12C37 9 47 10 58 10S79 9 94 12C81 16 72 18 58 18S35 16 22 12Z" fill="#fffef9"/>
      </svg>
      <span className={styles.label} aria-hidden="true">{copy[lang][kind]}</span>
    </span>
    {children}
  </div>;
}
