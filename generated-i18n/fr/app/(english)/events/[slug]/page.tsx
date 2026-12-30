import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/fr/translation";
import { notFound } from "next/navigation";
import { eventRecords } from "@/data/english-content";
import { EventDetail } from "@/generated-i18n/fr/components/migrated-content";
import { pageMetadata } from "@/lib/seo";
import "@/app/brand-editorial.css";
import "@/app/migrated-content.css";
type Props = {
    params: Promise<{
        slug: string;
    }>;
};
export function generateStaticParams() { return eventRecords.map(r => ({ slug: r.slug })); }
export async function generateMetadata({ params }: Props) { const { slug } = await params; const r = eventRecords.find(x => x.slug === slug); if (!r)
    notFound(); return pageMetadata(r.title, r.description, r.path, r.image.src); }
export default async function Page({ params }: Props) { const { slug } = await params; const r = eventRecords.find(x => x.slug === slug); if (!r)
    notFound(); return <EventDetail record={r}/>; }
