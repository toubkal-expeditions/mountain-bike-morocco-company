import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/fr/translation";
import { notFound, permanentRedirect } from "next/navigation";
import { journalRecords } from "@/data/english-content";
import { journalAliases } from "@/data/content-links";
import { JournalDetail } from "@/generated-i18n/fr/components/migrated-content";
import { pageMetadata } from "@/lib/seo";
import "@/app/brand-editorial.css";
import "@/app/migrated-content.css";
type Props = {
    params: Promise<{
        slug: string;
    }>;
};
export function generateStaticParams() { return [...journalRecords.map(r => ({ slug: r.slug })), ...Object.keys(journalAliases).map(path => ({ slug: path.split("/").pop()! }))]; }
export async function generateMetadata({ params }: Props) { const { slug } = await params; const path = "/journal/" + slug; const r = journalRecords.find(x => x.path === (journalAliases[path] || path)); if (!r)
    notFound(); return pageMetadata(r.title, r.description, r.path, r.image.src); }
export default async function Page({ params }: Props) { const { slug } = await params; const path = "/journal/" + slug; if (journalAliases[path])
    permanentRedirect(journalAliases[path]); const r = journalRecords.find(x => x.path === path); if (!r)
    notFound(); return <JournalDetail record={r}/>; }
