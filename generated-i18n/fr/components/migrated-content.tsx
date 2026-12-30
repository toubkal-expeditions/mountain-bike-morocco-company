import {EventPreparationGrid} from "@/components/event-preparation-grid";
import {GuideChapterLayout} from "@/components/guide-chapter-layout";
import {guideCardDescription,guideTopicDescription} from "@/data/guide-editorial-copy";
import {TourBookingAside} from "@/components/tour-booking-aside";
import { GuideCollectionIntroduction } from "@/components/guide-collection-introduction";
import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/fr/translation";
import Link from "@/components/no-prefetch-link";
import type { ReactNode } from "react";
import { Photo, Arrow } from "@/generated-i18n/fr/components/ui";
import { CollectionHero } from "@/generated-i18n/fr/components/collection-hero";
import { BrandButton, BrandClosing, BrandIcon, BrandTextLink } from "@/generated-i18n/fr/components/brand-editorial";
import { TourCard } from "@/generated-i18n/fr/components/cards";
import { JournalCard, EventCard } from "@/generated-i18n/fr/components/editorial-catalogue";
import { EnquiryForm } from "@/generated-i18n/fr/components/enquiry-form";
import { tourSummaries } from "@/data/catalog";
import { company, contactUrl, whatsapp, pic } from "@/data/site";
import { eventMetadata } from "@/data/event-metadata";
import journalMetadata from "@/data/journal-metadata.json";
import { asArticle, contentAt, journalRecords, eventRecords, guideRecords, type Block, type Fact, type Inline, type ContentSection, type JournalRecord, type EventRecord, type GuideRecord, type Picture } from "@/data/english-content";
const readingInfo = journalMetadata as Record<string, {
    topic: string;
    minutes: number;
}>;
const isInternal = (href: string) => href.startsWith("/");
function ContentLink({ href, children, className }: {
    href: string;
    children: ReactNode;
    className?: string;
}) {
    return isInternal(href) ? <Link href={MBMH(href)} className={className}>{MBMT(children)}</Link> : <a href={MBMH(href)} className={className} {...(href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{MBMT(children)}</a>;
}
function InlineText({ parts }: {
    parts: Inline[];
}) {
    return <>{MBMT(parts.map((p, i) => typeof p === "string" ? p : <ContentLink key={i} href={MBMH(p.href)}>{MBMT(p.text)}</ContentLink>))}</>;
}
function Facts({ items }: {
    items: Fact[];
}) { return <dl className="migration-facts">{MBMT(items.map((f, i) => <div key={i}><dt>{MBMT(f.label)}</dt><dd>{MBMT(f.value)}</dd></div>))}</dl>; }
function PictureBlock({ picture, caption }: {
    picture: Picture;
    caption?: string;
}) { return <figure className="migration-picture"><Photo src={picture.src} alt={MBMT(picture.alt)} sizes="(max-width:760px) 92vw, 70vw"/>{MBMT(caption && <figcaption>{MBMT(caption)}</figcaption>)}</figure>; }
function GenericCard({ card }: {
    card: Extract<Block, {
        kind: "card";
    }>;
}) {
    return <article className={"migration-feature-card" + (!card.image ? " no-image" : "")}>
  {MBMT(card.image && <div className="migration-feature-photo"><Photo src={card.image.src} alt={MBMT(card.image.alt)} sizes="(max-width:580px) 92vw, (max-width:1000px) 45vw, 32vw"/></div>)}
  <div className="migration-feature-body"><h3>{card.href ? MBMT(<ContentLink href={MBMH(card.href)}>{MBMT(card.title)}</ContentLink>) : MBMT(card.title)}</h3>{MBMT(card.description && <p>{MBMT(card.description)}</p>)}{MBMT(!!card.items?.length && <ul>{MBMT(card.items.map((x, i) => <li key={i}>{MBMT(x)}</li>))}</ul>)}{MBMT(card.href && <ContentLink href={MBMH(card.href)} className="brand-text-link">{card.href.startsWith("/contact") ? MBMT("Enquire about this ride") : MBMT("Explore more")} <Arrow /></ContentLink>)}</div>
 </article>;
}
function BlockView({ block: b }: {
    block: Block;
}) {
    switch (b.kind) {
        case "p": return <p><InlineText parts={b.parts}/></p>;
        case "heading": return b.level >= 4 ? <h4>{MBMT(b.text)}</h4> : <h3>{MBMT(b.text)}</h3>;
        case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return <Tag className="migration-list">{MBMT(b.items.map((parts, i) => <li key={i}><InlineText parts={parts}/></li>))}</Tag>;
        }
        case "facts": return <Facts items={b.items}/>;
        case "table": return <div className="migration-table-scroll" tabIndex={0} role="region" aria-label={MBMT("Table")}><table>{MBMT(b.header && <thead><tr>{MBMT(b.rows[0].map((v, i) => <th key={i} scope="col">{MBMT(v)}</th>))}</tr></thead>)}<tbody>{MBMT(b.rows.slice(b.header ? 1 : 0).map((r, i) => <tr key={i}>{MBMT(r.map((v, j) => <td key={j}>{MBMT(v)}</td>))}</tr>))}</tbody></table></div>;
        case "faq": return <details className="migration-faq"><summary>{MBMT(b.question)}<span aria-hidden="true">+</span></summary><div className="migration-faq-answer"><ContentBlocks blocks={b.content}/></div></details>;
        case "image": return <PictureBlock picture={b} caption={b.caption}/>;
        case "quote": return <blockquote>{MBMT(b.text)}</blockquote>;
        case "link": return <ContentLink href={MBMH(b.href)} className="brand-text-link">{MBMT(b.text)} <Arrow /></ContentLink>;
        case "card": return <GenericCard card={b}/>;
        case "tour": {
            const t = tourSummaries.find(x => x.id === b.id);
            return t ? <TourCard tour={t}/> : null;
        }
    }
}
function ContentBlocks({ blocks }: {
    blocks: Block[];
}) {
    const groupable = new Set<Block["kind"]>(["card", "tour", "image", "link", "faq"]);
    const groups: {
        kind: Block["kind"];
        items: Block[];
    }[] = [];
    for (const b of blocks) {
        const last = groups.at(-1), kind = b.kind === "tour" ? "card" : b.kind;
        if (last && last.kind === kind && groupable.has(kind))
            last.items.push(b);
        else
            groups.push({ kind, items: [b] });
    }
    return <div className="migration-prose">{MBMT(groups.map(({ kind, items }, i) => {
            const mixed = kind === "card";
            const groupClass = kind === "card" ? (items.some(x => x.kind === "tour") ? "tour-grid" : "migration-feature-grid") : kind === "image" && items.length > 1 ? "migration-photo-grid" : kind === "link" ? "migration-link-row" : kind === "faq" ? "migration-faq-list" : "";
            if (mixed || groupClass)
                return <div key={i} className={groupClass}>{MBMT(items.map((b, j) => <BlockView key={j} block={b}/>))}</div>;
            return <BlockView key={i} block={items[0]}/>;
        }))}</div>;
}
function ArticleSide({ record }: {
    record: JournalRecord;
}) {
    return <aside className="migration-article-aside">
  <div className="migration-article-index"><span className="brand-kicker">{MBMT("In this guide")}</span><nav aria-label={MBMT("In this article")}>{MBMT(record.sections.filter(s => s.tone !== "note").map(s => <a key={s.id} href={MBMH("#" + s.id)}>{MBMT(s.title)}</a>))}</nav></div>
  <div className="migration-dark-card"><span className="brand-kicker">{MBMT("Ride Morocco")}</span><h3>{MBMT("Turn inspiration into an adventure.")}</h3><p>{MBMT("Share your dates, riding style and experience with our local team.")}</p><BrandButton href={MBMH("/contact")} gold>{MBMT("Plan a private ride")}</BrandButton><BrandTextLink href={MBMH("/cycling-trips")}>{MBMT("Discover the tours")}</BrandTextLink></div>
 </aside>;
}
function RelatedJournal({ record }: {
    record: JournalRecord;
}) {
    const topic = readingInfo[record.slug]?.topic;
    const listed = record.related.map(p => contentAt(p)).filter((x): x is JournalRecord => x?.kind === "journal");
    const related = [...listed, ...journalRecords.filter(x => x.path !== record.path && !listed.some(y => y.path === x.path) && readingInfo[x.slug]?.topic === topic), ...journalRecords.filter(x => x.path !== record.path)].filter((x, i, arr) => arr.findIndex(y => y.path === x.path) === i).slice(0, 3);
    return <section className="brand-section migration-related"><div className="wrap"><div className="migration-section-head"><div><span className="brand-kicker">{MBMT("Keep exploring")}</span><h2>{MBMT("More stories from the saddle.")}</h2></div><BrandTextLink href={MBMH("/journal")}>{MBMT("All journal articles")}</BrandTextLink></div><div className="editorial-card-grid">{MBMT(related.map(r => <JournalCard key={r.path} article={asArticle(r)}/>))}</div></div></section>;
}
export function JournalDetail({ record: r }: {
    record: JournalRecord;
}) {
    const info = readingInfo[r.slug];
    return <div className="brand-page migrated-page migration-journal">
  <CollectionHero image={r.image.src} title={MBMT(r.title)} description={r.description} facts={[{ label: "Topic", value: info?.topic || "Cycling guide" }, ...(info ? [{ label: "Reading time", value: info.minutes + " min" }] : []), { label: "Key topic", value: r.sections[0]?.title || r.title }]} eyebrow="The Mountain Bike Morocco Journal" crumbs={[{ label: "Journal", href: "/journal" }, { label: r.title }]} action={{ href: "#article", label: "Read the guide" }} secondary={{ href: "/journal", label: "All articles" }}/>
  <section className="brand-section migration-article-main" id="article"><div className="wrap migration-article-layout">
   <article className="migration-article-content"><div className="migration-author"><span className="migration-author-mark"><BrandIcon name="compass"/></span><div><strong>Mountain Bike Morocco</strong><span>{MBMT("Local cycling knowledge \u00B7 Morocco")}</span></div></div>
    {MBMT(!!r.intro.length && <div className="migration-intro-copy"><ContentBlocks blocks={r.intro}/></div>)}
    {MBMT(r.sections.map(s => <section key={s.id} id={s.id} className={"migration-reading-section" + (s.tone === "note" ? " is-note" : "")}><h2>{MBMT(s.title)}</h2><ContentBlocks blocks={s.blocks}/></section>))}
   </article>
   <ArticleSide record={r}/>
  </div></section>
  <RelatedJournal record={r}/>
  <BrandClosing title={MBMT(<>{MBMT("Make your next story ")}<em>{MBMT("a Morocco ride.")}</em></>)} description="Find a private cycling journey shaped around your group, dates and riding style."/>
 </div>;
}
export function EventDetail({ record: r }: {
    record: EventRecord;
}) {
    const e = eventMetadata[r.slug], region = e?.region || "Morocco", style = e?.type || "private-groups";
    const contact = contactUrl({ tour: r.title, destination: region, type: style });
    const facts = [...r.facts];
    if (!facts.some(f => /duration|length/i.test(f.label)))
        facts.push({ label: "Duration", value: e?.duration || "By arrangement" });
    if (!facts.some(f => /destination|location|region/i.test(f.label)))
        facts.push({ label: "Destination", value: region });
    const related = [...r.related.map(p => eventRecords.find(x => x.path === p)).filter((x): x is EventRecord => !!x), ...eventRecords.filter(x => x.path !== r.path)].filter((x, i, arr) => arr.findIndex(y => y.path === x.path) === i).slice(0, 3);
    return <div className="brand-page migrated-page migration-event">
  <CollectionHero image={r.image.src} title={MBMT(r.title)} description={r.description} facts={[{ label: "Duration", value: facts.find(f => /duration|length/i.test(f.label))?.value || e?.duration || "By arrangement" }, { label: "Region", value: region }, { label: "Dates", value: "By arrangement" }]} eyebrow={(e?.kind || "Cycling event") + " · Morocco"} crumbs={[{ label: "Events", href: "/events" }, { label: r.title }]} action={{ href: "#event-programme", label: "Explore the programme" }} secondary={{ href: "#event-booking", label: "Enquire about the event" }}/>
  <div className="migration-event-strip"><div className="wrap"><Facts items={[...facts, ...(!facts.some(f => /date/i.test(f.label)) ? [{ label: "Dates", value: "By arrangement" }] : [])]}/></div></div>
  <section className="brand-section migration-event-main"><div className="wrap migration-event-layout"><div className="migration-event-content">
   <section className="migration-reading-section" id="event-overview"><span className="brand-kicker">{MBMT("The experience")}</span><h2>{MBMT("About this event.")}</h2><ContentBlocks blocks={r.overview}/>{MBMT(!!r.highlights.length && <div className="migration-event-highlights"><h3>{MBMT("Event highlights")}</h3><ul>{MBMT(r.highlights.map((x, i) => <li key={i}><BrandIcon name="check"/><span>{MBMT(x)}</span></li>))}</ul></div>)}</section>
   <section className="migration-reading-section" id="event-programme"><span className="brand-kicker">{MBMT("Indicative programme")}</span><h2>{MBMT("Ride day by day.")}</h2><p className="migration-event-note">{MBMT("The programme, meeting points, route and services are confirmed with the event organiser for your chosen dates.")}</p><div className="migration-stages">{MBMT(r.stages.map((stage, i) => <div key={i} className="migration-stage"><span className="migration-stage-number">{MBMT(String(i + 1).padStart(2, "0"))}</span><article><span className="brand-kicker">{MBMT(stage.day || "Stage " + (i + 1))}</span><h3>{MBMT(stage.title)}</h3>{MBMT(stage.place && <div className="migration-stage-place"><BrandIcon name="pin"/>{MBMT(stage.place)}</div>)}{MBMT(!!stage.facts.length && <Facts items={stage.facts}/>)}<div className="migration-prose">{MBMT(stage.description.map((parts, j) => <p key={j}><InlineText parts={parts}/></p>))}</div>{MBMT(!!stage.items.length && <ul className="migration-list">{MBMT(stage.items.map((item, j) => <li key={j}>{MBMT(item)}</li>))}</ul>)}</article></div>))}</div></section>
   <section className="migration-reading-section" id="event-inclusions"><span className="brand-kicker">{MBMT("Your arrangements")}</span><h2>{MBMT("What\u2019s included.")}</h2><div className="migration-inclusion-grid">{MBMT(r.inclusions.map((c, i) => <article key={i} className={i === 0 ? "included" : "excluded"}><h3>{MBMT(c.title)}</h3><ul>{MBMT(c.items.map((item, j) => <li key={j}><span aria-hidden="true">{i === 0 ? MBMT("✓") : MBMT("−")}</span><span>{MBMT(item)}</span></li>))}</ul></article>))}</div><p className="migration-event-note">{MBMT("Final inclusions are agreed as part of your personalised event confirmation.")}</p></section>
   {MBMT(!!r.preparation.length && <section className="migration-reading-section" id="event-preparation"><span className="brand-kicker">{MBMT("Before you arrive")}</span><h2>{MBMT("Prepare for your event.")}</h2>{r.preparation.every(b=>b.kind==="list")?<EventPreparationGrid locale="fr" slug={r.slug} items={r.preparation.flatMap(b=>b.kind==="list"?b.items:[]).map((parts,i)=><InlineText key={i} parts={parts}/>)}/>:<ContentBlocks blocks={r.preparation}/>}</section>)}
   {MBMT(!!r.faqs.length && <section className="migration-reading-section" id="event-faq"><span className="brand-kicker">{MBMT("Good to know")}</span><h2>{MBMT("Frequently asked questions.")}</h2><ContentBlocks blocks={r.faqs}/></section>)}
  </div><TourBookingAside id="event-booking"><div className="ride-booking-card"><div className="ride-booking-heading"><span className="brand-kicker">{MBMT("Private dates \u00B7 By enquiry")}</span><h2>{MBMT("Plan your event.")}</h2><p>{MBMT("Tell us when you would like to ride and how many people will join you.")}</p></div><div className="ride-booking-tour"><Photo src={r.image.src} alt={MBMT("")} sizes="100px"/><div><strong>{MBMT(r.title)}</strong><span>{MBMT(e?.duration || "Dates by arrangement")}</span></div></div><EnquiryForm compact defaults={{ tour: r.title, style, destination: region }}/><BrandTextLink href={MBMH(contact)}>{MBMT("Full enquiry form")}</BrandTextLink></div><div className="migration-dark-card"><span className="brand-kicker">{MBMT("Speak to our local team")}</span><h3>{MBMT("Questions before you ride?")}</h3><p>{MBMT(company.phone)}</p><a className="brand-button gold" href={MBMH(whatsapp("Hello Mountain Bike Morocco, I am interested in " + r.title + ". Could we discuss dates and arrangements?"))} target="_blank" rel="noopener noreferrer">{MBMT("Ask on WhatsApp ")}<Arrow /></a></div></TourBookingAside></div></section>
  <section className="brand-section migration-related"><div className="wrap"><div className="migration-section-head"><div><span className="brand-kicker">{MBMT("More group rides")}</span><h2>{MBMT("Explore other events.")}</h2></div><BrandTextLink href={MBMH("/events")}>{MBMT("All events")}</BrandTextLink></div><div className="editorial-card-grid">{MBMT(related.map(x => <EventCard key={x.path} article={asArticle(x)}/>))}</div></div></section>
  <BrandClosing title={MBMT(<>{MBMT("Bring your group. ")}<em>{MBMT("Discover Morocco.")}</em></>)} description="Contact us to discuss your preferred dates, the programme and practical arrangements." href={MBMH(contact)} label="Enquire about this event"/>
 </div>;
}
function GuideSection({ section: s, index }: {
    section: ContentSection;
    index: number;
}) {
    const pictures = s.blocks.filter(b => b.kind === "image");
    const split = pictures.length === 1 && !s.blocks.some(b => b.kind === "card" || b.kind === "tour" || b.kind === "faq");
    const title = <h2>{MBMT(s.title)}</h2>;
    const content = <ContentBlocks blocks={split ? s.blocks.filter(b => b.kind !== "image") : s.blocks}/>;
    return <section id={s.id} className={"brand-section migration-guide-section" + (s.tone === "dark" ? " migration-band" : index % 2 === 1 ? " migration-sand" : "")}><div className="wrap">{split ? MBMT(<div className={"migration-split" + (index % 2 ? " reverse" : "")}><div>{MBMT(title)}{MBMT(content)}</div><PictureBlock picture={pictures[0] as Picture}/></div>) : MBMT(<><div className="migration-guide-heading">{MBMT(title)}</div>{MBMT(content)}</>)}</div></section>;
}
export function GuideDetail({ record: r }: {
    record: GuideRecord;
}) {
    const destination = r.path.startsWith("/destinations/");
    const related = [...guideRecords.filter(x => x.path !== r.path && x.topic === r.topic), ...guideRecords.filter(x => x.path !== r.path)].filter((x, i, a) => a.findIndex(y => y.path === x.path) === i).slice(0, 3);
    return <div className="brand-page migrated-page migration-guide">
  <CollectionHero image={r.image.src} title={MBMT(r.title)} description={r.description} facts={[{ label: "Focus", value: r.topic }, { label: "In this guide", value: r.sections.slice(1).find(s => s.title.length <= 76 && s.title.length > 8)?.title || r.sections[0]?.title || r.title }, { label: "Planning", value: "Private rides by enquiry" }]} eyebrow="Mountain Bike Morocco · Local expertise" crumbs={[{ label: destination ? "Destinations" : "Cycling guides", href: destination ? "/destinations" : "/guides" }, { label: r.title }]} action={{ href: "#" + r.sections[0].id, label: "Explore the experience" }} secondary={{ href: contactUrl({ tour: r.title }), label: "Plan a private ride" }}/>
  <GuideChapterLayout locale="fr" chapters={r.sections.map(s=>({id:s.id,title:MBMT(s.title)}))}>{MBMT(r.sections.map((s, i) => <GuideSection key={s.id} section={s} index={i}/>))}</GuideChapterLayout>
  <section className="brand-section migration-related"><div className="wrap"><div className="migration-section-head"><div><span className="brand-kicker">{MBMT("More local knowledge")}</span><h2>{MBMT("Discover more ways to ride.")}</h2></div><BrandTextLink href={MBMH("/guides")}>{MBMT("All cycling guides")}</BrandTextLink></div><div className="migration-guide-grid">{MBMT(related.map(x => <GuideCard key={x.path} record={x}/>))}</div></div></section>
  <BrandClosing title={MBMT(<>{MBMT("Discover Morocco ")}<em>{MBMT("your way.")}</em></>)} description="Tell us your preferred dates, riding style and destinations. Let’s discuss a private cycling trip." href={MBMH(contactUrl({ tour: r.title }))}/>
 </div>;
}
function GuideCard({ record: r }: {
    record: GuideRecord;
}) {
    return <article className="migration-guide-card"><Link href={MBMH(r.path)} className="migration-guide-card-image"><Photo src={r.image.src} alt={MBMT("")} sizes="(max-width:580px) 92vw, (max-width:1000px) 45vw, 32vw"/><span>{MBMT(r.topic)}</span></Link><div><h3><Link href={MBMH(r.path)}>{MBMT(r.title)}</Link></h3><p>{guideCardDescription("fr",r.path,MBMT(r.description))}</p><BrandTextLink href={MBMH(r.path)}>{MBMT("Read the guide")}</BrandTextLink></div></article>;
}
export function GuidesIndex() {
    const groups = ["Mountain bike", "E-MTB", "Gravel", "Road cycling", "Cycling holidays", "Destinations"];
    return <div className="brand-page migrated-page migration-guides-index"><CollectionHero image={pic("mountain-bike-morocco-hero")} title={MBMT("The local guide to cycling Morocco.")} description="Explore mountain trails, routes, riding disciplines and detailed planning advice from our local team." facts={[{ label: "Guide collection", value: guideRecords.length + " specialist guides" }, { label: "Ride styles", value: "MTB, E-MTB, gravel & road" }, { label: "Discover", value: "Trails, regions & trip planning" }]} eyebrow="Specialist cycling guides" crumbs={[{ label: "Cycling guides" }]} action={{ href: "#guide-collection", label: "Explore the guides" }} secondary={{ href: "/journal", label: "Visit the journal" }}/>
  <GuideCollectionIntroduction locale="fr"/>
  <section id="guide-collection" className="brand-section migration-guide-index"><div className="wrap">{MBMT(groups.map(topic => { const records = guideRecords.filter(x => x.topic === topic); return !!records.length && <div className="migration-guide-topic" key={topic}><span className="brand-kicker">{MBMT("Explore Morocco")}</span><h2>{MBMT(topic)}</h2><p className="guide-topic-description">{guideTopicDescription("fr",topic)}</p><div className="migration-guide-grid">{MBMT(records.map(r => <GuideCard key={r.path} record={r}/>))}</div></div>; }))}</div></section>
  <BrandClosing title={MBMT(<>{MBMT("Ready to ride ")}<em>{MBMT("with us?")}</em></>)} description="Share your plans with our local team and discover the experience that suits you."/>
 </div>;
}
