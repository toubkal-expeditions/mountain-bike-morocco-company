// Keep the complete tour catalogue on the server. Client components receive only
// the fields needed for cards and interactive features.
import toursData from "./tours.json";
import destinationData from "./destinations.json";
import journalData from "./journal.json";
import eventsData from "./events.json";
import aliasData from "./aliases.json";
import type { Tour, TourSummary, Destination, Article } from "./types";
import {tourMetrics} from "./tour-metrics";

export const tours: Tour[] = toursData;
export const destinations: Destination[] = destinationData;
export const journal: Article[] = journalData;
export const events: Article[] = eventsData;
export const aliases: Record<string,string> = aliasData;
export const tourById = (id:string) => tours.find(t=>t.id===(aliases[id]||id));
export const destinationById = (id:string) => destinations.find(d=>d.id===id);
export function summarize(t:Tour):TourSummary {
  const {id,name,categories,image,description,lead,destination,duration,difficulty,tourType}=t;
  return {id,name,categories,image,description,lead,destination,duration,difficulty,tourType,metrics:tourMetrics(t)};
}
export const tourSummaries=tours.map(summarize);
