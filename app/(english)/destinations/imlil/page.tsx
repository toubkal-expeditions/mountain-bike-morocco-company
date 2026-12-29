import {guideRecords} from "@/data/english-content";
import {GuideDetail} from "@/components/migrated-content";
import {pageMetadata} from "@/lib/seo";
import "@/app/brand-editorial.css";
import "@/app/migrated-content.css";
const record=guideRecords.find(x=>x.path==="/destinations/imlil")!;
export const metadata=pageMetadata(record.title,record.description,record.path,record.image.src);
export default function Page(){return <GuideDetail record={record}/>}
