import intros from "./tour-intros.json";
import type {TourSummary} from "./types";
const descriptions:Record<string,string>=intros;
export function tourIntro(t:TourSummary){return descriptions[t.id]||t.description||t.lead||t.name}
