export interface TourDay {
  day: string;
  title: string;
  place?: string;
  description: string;
  stats: string[];
  activities: string[];
  image?: string;
}
export interface RideRange {min:number;max:number;optional?:boolean}
export interface TourMetrics {distance?:RideRange;ascent?:RideRange;highPoint?:number}
export interface TourSummary {
  id: string;
  name: string;
  categories: string[];
  image: string;
  description: string;
  lead?: string;
  destination: string;
  duration: string;
  difficulty?: string;
  tourType?: string;
  metrics?: TourMetrics;
}
export interface Tour extends TourSummary {
  hero?: string;
  difficulty?: string;
  tourType?: string;
  overview?: string[];
  highlights?: string[];
  days?: TourDay[];
  included?: string[];
  excluded?: string[];
  faq?: { question: string; answer: string }[];
  gallery?: string[];
  // Optional actual route image or GPS-based map, supplied by the company.
  routeMap?: string;
  source: string;
}
export interface Destination {
  id: string;
  name: string;
  image: string;
  hero?: string;
  description: string;
  tag: string;
  introTitle?: string;
  overview?: string[];
  source: string;
}
export interface Article {
  name: string;
  image: string;
  description: string;
  source: string;
}
export interface CyclingStyle {
  id: string;
  name: string;
  image: string;
  desc: string;
}
