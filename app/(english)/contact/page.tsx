import {company,pic,whatsapp,cyclingStyles} from "@/data/site";
import {CollectionHero} from "@/components/collection-hero";
import {BrandHeading,BrandButton,BrandTextLink,BrandIcon} from "@/components/brand-editorial";
import {Arrow,Photo} from "@/components/ui";
import {EnquiryForm} from "@/components/enquiry-form";
import {pageMetadata} from "@/lib/seo";
import "@/app/brand-editorial.css";
export const metadata=pageMetadata("Plan Your Cycling Trip","Speak directly with our local team in Imlil about a private, personalised cycling adventure in Morocco.","/contact",pic("8-day-morocco-cycling-tour-atlas-mountains"));
type Params=Promise<Record<string,string|string[]|undefined>>;
const questions=[
 {q:"Do I need to know my exact itinerary?",a:"No. Tell us which landscapes, cycling style and dates interest you. We can discuss suitable routes and daily stages with you."},
 {q:"Can we arrange a private group or cycling event?",a:"Yes, enquire with your group size, riding experience and preferred dates. The team can discuss itinerary, guiding, accommodation and support options."},
 {q:"How do I send my enquiry?",a:"Complete the form and select Send booking enquiry. The form will confirm when the enquiry has been sent. You can also contact us directly by email or WhatsApp."},
 {q:"Is this a confirmed booking?",a:"No payment is taken by this form. Dates, availability, prices, routes and included services need to be confirmed with the team before you commit."},
];
export default async function Contact({searchParams}:{searchParams:Params}){
 const p=await searchParams;const val=(key:string)=>typeof p[key]==="string"?p[key]:undefined;
 const style=val("type");
 const defaults={tour:val("tour"),style:style==="mixed"||cyclingStyles.some(s=>s.id===style)?style:undefined,destination:val("destination")};
 return <div className="brand-page contact-editorial">
  <CollectionHero image={pic("8-day-morocco-cycling-tour-atlas-mountains")} title="Let’s plan your Morocco ride." description="Speak with the people who know the trails. Share your dates and ideas, and we’ll discuss a cycling trip that feels right for you." facts={[{label:"Local base",value:"Imlil · High Atlas Mountains"},{label:"Phone & WhatsApp",value:company.phone},{label:"Your enquiry",value:"Dates, riders & preferred ride"}]} eyebrow="Private trip planning" crumbs={[{label:"Contact"}]} action={{href:"#enquiry",label:"Start your enquiry"}} secondary={{href:"/cycling-trips",label:"Explore cycling tours"}}/>
  <section className="brand-section contact-main" id="contact-details"><div className="wrap contact-editorial-grid">
   <div className="contact-information"><span className="brand-kicker">Get in touch</span><h2>Let's talk about <em>your adventure.</em></h2><p>Whether you have a favourite itinerary or just an idea, tell us about your group and how you love to ride. We are based in Imlil, in the High Atlas Mountains.</p>
    <div className="contact-channel"><span className="brand-icon-ring"><BrandIcon name="phone"/></span><div><h3>Phone & WhatsApp</h3><a href={"tel:+"+company.whatsapp}>{company.phone}</a><a className="contact-channel-link" href={whatsapp()} target="_blank" rel="noopener noreferrer">Open WhatsApp <Arrow/></a></div></div>
    <div className="contact-channel"><span className="brand-icon-ring"><BrandIcon name="mail"/></span><div><h3>Email</h3><a href={"mailto:"+company.email}>{company.email}</a></div></div>
    <div className="contact-channel"><span className="brand-icon-ring"><BrandIcon name="pin"/></span><div><h3>Our local base</h3><address>{company.address}</address><a className="contact-channel-link" href="https://www.google.com/maps/search/?api=1&query=Imlil%2C%20Morocco" target="_blank" rel="noopener noreferrer">View Imlil on the map <Arrow/></a></div></div>
    <div className="contact-photo"><Photo src={pic("toubkal-imlil-enduro-mtb-expedition")} alt="Cycling landscapes and village trails in the High Atlas" sizes="(max-width:760px) 92vw, 35vw"/><span>Imlil · High Atlas Mountains</span></div>
   </div>
   <div className="contact-form-panel" id="enquiry"><span className="brand-kicker">Your private cycling journey</span><h2>Tell us about your trip.</h2><p>Give us a few details to help plan your journey. Fields marked with * are required.</p><EnquiryForm defaults={defaults}/></div>
  </div></section>
  <section className="brand-section contact-next"><div className="wrap"><BrandHeading kicker="How your enquiry works" title={<>A personal journey begins <em>with a conversation.</em></>} center/><div className="contact-next-grid">{[{icon:"mail",title:"Share your ideas",text:"Let us know your dates, group size, cycling style and the kind of route you enjoy."},{icon:"route",title:"Discuss the possibilities",text:"Review route ideas, accommodation, bike hire and support arrangements with the local team."},{icon:"calendar",title:"Confirm the journey",text:"Agree availability, itinerary and inclusions before confirming the booking."}].map(s=><article key={s.title}><span className="brand-icon-ring"><BrandIcon name={s.icon as "mail"|"route"|"calendar"}/></span><h3>{s.title}</h3><p>{s.text}</p></article>)}</div></div></section>
  <section className="brand-section contact-questions"><div className="wrap brand-split"><div><BrandHeading kicker="Before you get in touch" title={<>A little clarity.<br/><em>More confidence.</em></>} description="You don’t need to have all the answers before you contact us."/><BrandTextLink href="/about">Learn about our organisation</BrandTextLink></div><div className="brand-faq">{questions.map(q=><details key={q.q}><summary>{q.q}<span aria-hidden="true">+</span></summary><p>{q.a}</p></details>)}</div></div></section>
  <section className="brand-section contact-discover"><div className="wrap brand-split"><Photo src={pic("group-cycling-morocco")} alt="A group of riders on a shared cycling trip" className="brand-responsible-image" sizes="(max-width:760px) 92vw, 45vw"/><div><BrandHeading kicker="Still choosing your ride?" title={<>Find the journey<br/><em>that inspires you.</em></>}/><p>Browse our mountain bike, E-MTB, gravel, road and private cycling collections, or discover the different regions of Morocco.</p><div className="brand-actions"><BrandButton href="/cycling-trips">Explore the tours</BrandButton><BrandTextLink href="/destinations">Discover destinations</BrandTextLink></div></div></div></section>
 </div>
}
