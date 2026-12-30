"use client";

import { usePathname } from "next/navigation";
import styles from "./localized-associations.module.css";

const headings: Record<string, string> = {
  en: "We’re associated with",
  fr: "En association avec",
  es: "Estamos asociados con",
  it: "In associazione con",
  de: "Wir sind verbunden mit",
  nl: "We zijn verbonden met",
  no: "Vi er tilknyttet",
  da: "Vi er tilknyttet",
};

// Text wordmarks and links carried over from the company's previous website.
const associations = [
  { id: "tripadvisor", name: "Tripadvisor", href: "https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html" },
  { id: "pinkbike", name: "pinkbike", href: "https://www.pinkbike.com/" },
  { id: "lonely", name: "lonely planet", href: "https://www.lonelyplanet.com/" },
  { id: "kayak", name: "KAYAK", href: "https://www.kayak.fr/" },
  { id: "nomadic", name: "nomadic matt", href: "https://www.nomadicmatt.com/travel-blogs/best-tour-companies-morocco/" },
  { id: "radavist", name: "the Radavist", href: "https://theradavist.com/riding-moroccos-singletrack" },
  { id: "rockshox", name: "ROCKSHOX", href: "https://www.sram.com/en/rockshox" },
  { id: "scott", name: "SCOTT", href: "https://www.scott-sports.com/" },
  { id: "shimano", name: "SHIMANO", href: "https://bike.shimano.com/" },
  { id: "sram", name: "SRAM", href: "https://www.sram.com/" },
] as const;

export function FooterAssociations() {
  const pathname = usePathname() || "/";
  const heading = headings[pathname.split("/")[1]] || headings.en;
  return (
    <section className={styles.band} aria-labelledby="mbm-associations-heading" data-mbm-associations="">
      <div className={styles.inner}>
        <div className={styles.headingRow}>
          <h2 id="mbm-associations-heading" className={styles.heading}>{heading}</h2>
        </div>
        <ul className={styles.grid}>
          {associations.map(({ id, name, href }) => (
            <li key={id} className={styles.cell}>
              <a className={styles.wordmark + " " + (styles[id] || "")} href={href} target="_blank" rel="noopener noreferrer">{name}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
