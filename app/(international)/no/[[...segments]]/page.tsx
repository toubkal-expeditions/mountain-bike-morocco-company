import {LocalizedPage,localizedMetadata,localizedStaticParams,type LocalizedParams} from "@/components/localized-site";
export const dynamicParams=false;
export function generateStaticParams(){return localizedStaticParams()}
export async function generateMetadata(props:LocalizedParams){return localizedMetadata("no",props)}
export default function Page({params}:LocalizedParams){return <LocalizedPage locale="no" params={params}/>}
