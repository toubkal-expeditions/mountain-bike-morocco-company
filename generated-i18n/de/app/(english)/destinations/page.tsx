import { MBMT, MBMF, MBMH, MBMP } from "@/generated-i18n/de/translation";
import { DestinationIndex } from "@/generated-i18n/de/components/destination-editorial";
import { destinations } from "@/data/catalog";
import { pic } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Cycling Destinations in Morocco", "Explore eight cycling regions in Morocco, from the High Atlas and Imlil to the Anti-Atlas, Agafay, Sahara and Atlantic coast.", "/destinations", pic("desert-agafay-morocco"));
export default function Destinations() { return <DestinationIndex destinations={destinations}/>; }
