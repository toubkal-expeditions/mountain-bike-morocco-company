import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/fr/translation";
import { notFound } from "next/navigation";
import { guideRecords } from "@/data/english-content";
import { GuideDetail } from "@/generated-i18n/fr/components/migrated-content";
import { pageMetadata } from "@/lib/seo";
import "@/app/brand-editorial.css";
import "@/app/migrated-content.css";
type Props = {
    params: Promise<{
        guide: string;
    }>;
};
const guides = guideRecords.filter(x => x.path.split("/").length === 2);
export function generateStaticParams() { return guides.map(r => ({ guide: r.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) { const { guide } = await params; const r = guides.find(x => x.slug === guide); if (!r)
    notFound(); return pageMetadata(r.title, r.description, r.path, r.image.src); }
export default async function Page({ params }: Props) { const { guide } = await params; const r = guides.find(x => x.slug === guide); if (!r)
    notFound(); return <GuideDetail record={r}/>; }
