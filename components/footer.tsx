import Link from "@/components/no-prefetch-link";
import {company,cyclingStyles,categoryUrl,destinationUrl,pic,whatsapp} from "@/data/site";
import {destinations} from "@/data/catalog";
import {Photo} from "./ui";
import {BikePictogram,type BikeKind} from "./bike-pictogram";
import {FooterAtlasScene} from "./footer-atlas-scene";

const footerRides:{kind:Exclude<BikeKind,"mixed">;label:string}[]=[
 {kind:"mtb",label:"Mountain Bike"},
 {kind:"e-mtb",label:"E-Bike"},
 {kind:"gravel",label:"Gravel"},
 {kind:"road",label:"Road Cycling"}
];

function FooterLandscape(){return <div className="footer-landscape">
  <FooterAtlasScene/>
  <nav className="footer-ride-nav wrap" aria-label="Explore by cycling discipline">
   {footerRides.map(({kind,label})=><Link className="footer-ride-link" key={kind} href={categoryUrl(kind)}>
    <BikePictogram kind={kind}/><span>{label}<span className="footer-ride-arrow" aria-hidden="true"> ↗</span></span>
   </Link>)}
  </nav>
 </div>}

function ContactIcon({kind}:{kind:"mail"|"phone"|"pin"|"chat"}){
 const paths={
  mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.4 8.5-6.4"/></>,
  phone:<path d="M7 3 4 5c-2 2 0 8 4.8 12.2S19 23 21 20l1-3-5-3-2 2c-3.2-1.3-5.7-3.8-7-7l2-2-3-4Z"/>,
  pin:<><path d="M19 10c0 5.2-7 11-7 11S5 15.2 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></>,
  chat:<><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L4 20l.8-3.8a8.5 8.5 0 1 1 15.7-4.5Z"/><path d="M9 8c-1.3 0-1.4 1.5-.8 2.8 1.1 2.3 3.2 4.9 5.5 4.9 1.3.5 2.4-.2 2.4-1.3l-2.2-1.3-.9 1c-1.5-.7-2.7-2-3.4-3.4l.7-.9L9 8Z"/></>
 };
 return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>
}

export function Footer(){return <footer id="footer"><FooterLandscape/><div className="footer footer-premium"><div className="wrap">
 <div className="footer-grid">
  <div className="footer-brand-col">
   <Link className="brand" href="/" aria-label="Mountain Bike Morocco home"><Photo src={pic("logo-mountain-bike-morocco-footer")} alt="Mountain Bike Morocco"/></Link>
   <h2>Morocco is our home.<br/>Cycling is our passion.</h2>
   <p>Private guided adventures through the Atlas, desert and coast. Carefully planned around your group by our local team in Imlil.</p>
   <Link href="/contact" className="footer-plan-button">Plan your private ride <span aria-hidden="true">↗</span></Link>
  </div>
  <nav className="footer-col" aria-labelledby="footer-rides-heading">
   <h3 id="footer-rides-heading">Plan your ride</h3>
   <ul>{cyclingStyles.slice(4).map(s=><li key={s.id}><Link href={categoryUrl(s.id)}>{s.name}</Link></li>)}<li><Link href="/cycling-trips">All cycling tours</Link></li><li><Link href="/guides">Cycling guides</Link></li><li><Link href="/journal">Cycling journal</Link></li><li><Link href="/events">Events</Link></li></ul>
  </nav>
  <nav className="footer-col" aria-labelledby="footer-destinations-heading">
   <h3 id="footer-destinations-heading">Explore Morocco</h3>
   <ul>{destinations.filter(d=>["atlas-mountains","imlil-toubkal","agafay-desert","anti-atlas","sahara-desert","atlantic-coast"].includes(d.id)).map(d=><li key={d.id}><Link href={destinationUrl(d.id)}>{d.name}</Link></li>)}<li><Link href="/destinations">All destinations</Link></li><li><Link href="/destinations/imlil">Imlil Valley guide</Link></li></ul>
  </nav>
  <div className="footer-col footer-contact-col">
   <h3>Get in touch</h3>
   <address className="footer-contact-details">
    <a href={`mailto:${company.email}`}><ContactIcon kind="mail"/><span>{company.email}</span></a>
    <a href={`tel:+${company.whatsapp}`}><ContactIcon kind="phone"/><span>{company.phone}</span></a>
    <a className="footer-whatsapp-link" target="_blank" rel="noopener noreferrer" href={whatsapp()}><ContactIcon kind="chat"/><span>Chat on WhatsApp</span><span aria-hidden="true">↗</span></a>
    <div className="footer-address"><ContactIcon kind="pin"/><span>{company.address}</span></div>
   </address>
   <Link className="footer-story-link" href="/about">Meet our local team <span aria-hidden="true">↗</span></Link>
  </div>
 </div>
 <div className="copyright"><span>© {new Date().getFullYear()} Mountain Bike Morocco. All rights reserved.</span></div>
 </div></div></footer>}
