import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/de/translation";
import { notFound } from "next/navigation";
import { destinationById, destinations, tourSummaries } from "@/data/catalog";
import { destinationUrl } from "@/data/site";
import { destinationHero } from "@/data/destination-editorial";
import { DestinationDetail } from "@/generated-i18n/de/components/destination-editorial";
import { pageMetadata } from "@/lib/seo";
type Props = {
    params: Promise<{
        slug: string;
    }>;
};
export function generateStaticParams() { return destinations.map(d => ({ slug: d.id })); }
export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const d = destinationById(slug);
    if (!d)
        notFound();
    return pageMetadata("Cycling in " + d.name, d.description, destinationUrl(d.id), destinationHero(d));
}
export default async function DestinationPage({ params }: Props) {
    const { slug } = await params;
    const d = destinationById(slug);
    if (!d)
        notFound();
    return <DestinationDetail destination={d} destinations={destinations} tours={tourSummaries}/>;
}
