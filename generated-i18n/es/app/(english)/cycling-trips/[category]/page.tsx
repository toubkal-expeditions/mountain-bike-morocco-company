import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/es/translation";
import { notFound } from "next/navigation";
import { cyclingStyles, categoryUrl, pic } from "@/data/site";
import { tours, tourSummaries, summarize } from "@/data/catalog";
import { CategoryEditorial } from "@/generated-i18n/es/components/category-editorial";
import { categoryEditorial } from "@/data/category-editorial";
import "@/app/(english)/cycling-trips/[category]/category-editorial.css";
import { pageMetadata } from "@/lib/seo";
const regionalCollections = {
    "from-marrakech": { name: "Cycling Tours from Marrakech", desc: "Explore day rides and longer guided cycling trips with an arrival or starting point in or near Marrakech.", image: pic("atlas-mountains-bike-trip-from-marrakech"), match: (t: typeof tours[number]) => /marrakech|marrakesh/i.test([t.name, t.destination, t.days?.[0]?.place, t.days?.[0]?.title].join(" ")) },
    "high-atlas": { name: "High Atlas Cycling Tours", desc: "Discover the mountain passes, remote valleys and village trails of the High Atlas Mountains.", image: pic("singletrack-mtb-atlas-mountains"), match: (t: typeof tours[number]) => /high atlas|(?<!anti[- ])atlas mountains|imlil|toubkal/i.test(t.destination + " " + t.name) },
};
type Props = {
    params: Promise<{
        category: string;
    }>;
};
const regional = (id: string) => Object.hasOwn(regionalCollections, id) ? regionalCollections[id as keyof typeof regionalCollections] : undefined;
export function generateStaticParams() { return [...cyclingStyles.map(s => ({ category: s.id })), ...Object.keys(regionalCollections).map(category => ({ category }))]; }
export async function generateMetadata({ params }: Props) {
    const { category } = await params;
    const r = regional(category);
    if (r)
        return pageMetadata(r.name, r.desc, categoryUrl(category), r.image);
    const s = cyclingStyles.find(s => s.id === category);
    if (!s)
        notFound();
    return pageMetadata(s.name + " Tours in Morocco", s.desc, categoryUrl(s.id), s.image);
}
export default async function CategoryPage({ params }: Props) {
    const { category } = await params;
    const r = regional(category);
    if (r)
        return <CategoryEditorial id={category} name={r.name} title={MBMT(r.name)} description={r.desc} image={r.image} content={categoryEditorial[category]} tours={tours.filter(r.match).map(summarize)}/>;
    const s = cyclingStyles.find(s => s.id === category);
    if (!s)
        notFound();
    return <CategoryEditorial id={s.id} name={s.name} title={MBMT(s.name + " Tours in Morocco")} description={s.desc} image={s.image} content={categoryEditorial[s.id]} tours={tourSummaries.filter(t => t.categories.includes(s.id))}/>;
}
