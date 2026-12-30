import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/es/translation";
import { GuidesIndex } from "@/generated-i18n/es/components/migrated-content";
import { pageMetadata } from "@/lib/seo";
import { pic } from "@/data/site";
import "@/app/brand-editorial.css";
import "@/app/migrated-content.css";
export const metadata = pageMetadata("Cycling Guides to Morocco", "Specialist cycling guides for Morocco: mountain biking, E-MTB, road cycling, gravel, destinations and private cycling holidays.", "/guides", pic("mountain-bike-morocco-hero"));
export default function Page() { return <GuidesIndex />; }
