import type {ReactNode,ComponentProps} from "react";
import {BrandIcon} from "@/components/brand-editorial";

type Icon=ComponentProps<typeof BrandIcon>["name"];
type Copy=readonly [string,string,string,string,string];
const languageIndex:Record<string,number>={en:0,fr:1,es:2,it:3,de:4};
const heading:Record<string,{icon:Icon;copy:Copy}>={
 bike:{icon:"bike",copy:["Bike & mechanical checks","Vélo et contrôle mécanique","Bicicleta y revisión mecánica","Bici e controlli meccanici","Rad und Technikcheck"]},
 protection:{icon:"shield",copy:["Helmet & protective kit","Casque et équipement de protection","Casco y equipo de protección","Casco e protezioni","Helm und Schutzausrüstung"]},
 hydration:{icon:"check",copy:["Hydration & nutrition","Hydratation et alimentation","Hidratación y nutrición","Idratazione e alimentazione","Flüssigkeit und Verpflegung"]},
 readiness:{icon:"mountain",copy:["Multi-day preparation","Préparation sur plusieurs jours","Preparación para varios días","Preparazione per più giorni","Vorbereitung auf Mehrtagestouren"]},
 coastal:{icon:"compass",copy:["Coastal weather & kit","Météo côtière et équipement","Clima costero y ropa","Clima costiero e abbigliamento","Küstenwetter und Bekleidung"]},
 essentials:{icon:"check",copy:["Ride essentials","Les indispensables à vélo","Imprescindibles para la ruta","L’essenziale per il viaggio","Wichtiges für die Tour"]},
 skill:{icon:"mountain",copy:["Fitness & riding experience","Condition physique et expérience","Forma física y experiencia","Forma fisica ed esperienza","Fitness und Fahrerfahrung"]},
 weather:{icon:"compass",copy:["Weather & riding kit","Météo et équipement","Clima y equipamiento","Meteo ed equipaggiamento","Wetter und Ausrüstung"]},
 profile:{icon:"people",copy:["Your riding profile","Votre profil cycliste","Tu perfil ciclista","Il tuo profilo ciclistico","Dein Fahrprofil"]},
 route:{icon:"route",copy:["Route & difficulty","Parcours et difficulté","Ruta y dificultad","Percorso e difficoltà","Strecke und Schwierigkeit"]},
 equipment:{icon:"bike",copy:["Bike & equipment","Vélo et équipement","Bicicleta y equipamiento","Bici ed equipaggiamento","Rad und Ausrüstung"]},
 arrangements:{icon:"calendar",copy:["Event arrangements","Organisation de l’événement","Organización del evento","Organizzazione dell’evento","Veranstaltungsplanung"]},
 ebike:{icon:"bike",copy:["E-bike checks","Contrôle du vélo électrique","Revisión de la bicicleta eléctrica","Controlli della bici elettrica","E-Bike-Check"]},
 battery:{icon:"check",copy:["Battery & charging","Batterie et recharge","Batería y recarga","Batteria e ricarica","Akku und Aufladen"]},
 training:{icon:"clock",copy:["Training objectives","Objectifs d’entraînement","Objetivos de entrenamiento","Obiettivi di allenamento","Trainingsziele"]},
 support:{icon:"home",copy:["Logistics & support","Logistique et assistance","Logística y asistencia","Logistica e assistenza","Logistik und Betreuung"]},
 discipline:{icon:"route",copy:["Cycling discipline","Discipline cycliste","Modalidad de ciclismo","Disciplina ciclistica","Radsportdisziplin"]},
 supervision:{icon:"shield",copy:["Supervision & safety","Encadrement et sécurité","Supervisión y seguridad","Supervisione e sicurezza","Aufsicht und Sicherheit"]},
 documents:{icon:"check",copy:["Travel essentials","Les indispensables du voyage","Imprescindibles de viaje","L’essenziale per il viaggio","Reiseunterlagen und Zubehör"]},
 clothing:{icon:"shield",copy:["Riding clothing","Tenue de cyclisme","Ropa de ciclismo","Abbigliamento da ciclismo","Radbekleidung"]},
 winter:{icon:"compass",copy:["Winter riding conditions","Conditions hivernales","Condiciones invernales","Condizioni invernali","Winterliche Fahrbedingungen"]},
 group:{icon:"people",copy:["Group & riding levels","Groupe et niveaux de pratique","Grupo y niveles de práctica","Gruppo e livelli di guida","Gruppe und Fahrniveaus"]},
};
const eventKeys:Record<string,readonly string[]>={
 "agafay-desert-cycling-challenge":["bike","protection","hydration","readiness"],
 "atlantic-coast-cycling-weekend":["bike","protection","coastal","essentials"],
 "atlas-mountains-mtb-gathering":["bike","protection","skill","weather"],
 "marrakech-cycling-retreat-one-day":["profile","route","equipment","arrangements"],
 "marrakech-to-sahara-e-mtb-caravan":["ebike","battery","skill","weather"],
 "morocco-cycling-training-camp":["group","training","support","route"],
 "morocco-desert-cycling-expedition":["bike","clothing","skill","hydration"],
 "morocco-gravel-bike-caravan":["bike","protection","skill","weather"],
 "private-group-team-cycling-event":["group","discipline","equipment","arrangements"],
 "school-cycling-sahara-expedition":["group","supervision","clothing","documents"],
 "winter-cycling-training-camp":["profile","equipment","winter","support"],
 "women-cycling-tour":["profile","equipment","skill","documents"],
};
export function EventPreparationGrid({locale,slug,items}:{locale:string;slug:string;items:ReactNode[]}){
 const keys=eventKeys[slug]||[],lang=languageIndex[locale]??0;
 return <ul className="event-preparation-grid">{items.map((item,i)=>{
  const entry=heading[keys[i]];
  return <li className="event-preparation-card" key={i}>
   {entry&&<div className="event-preparation-card-head"><span className="event-preparation-icon"><BrandIcon name={entry.icon}/></span><h3>{entry.copy[lang]}</h3></div>}
   <p>{item}</p>
  </li>;
 })}</ul>;
}
