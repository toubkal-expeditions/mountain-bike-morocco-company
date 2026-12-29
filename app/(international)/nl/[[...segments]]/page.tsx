import {LocalizedPage,localizedMetadata,localizedStaticParams,type LocalizedParams} from "@/components/localized-site";
export const dynamicParams=false;
export function generateStaticParams(){return localizedStaticParams()}
export async function generateMetadata(props:LocalizedParams){return localizedMetadata("nl",props)}
export default function Page({params}:LocalizedParams){return <LocalizedPage locale="nl" params={params}/>}
