import type { CyclingStyle } from "./types";

export const company = {
  name: "Mountain Bike Morocco",
  tagline: "Ride deeper. Discover more.",
  email: "mountainbikemorocco@gmail.com",
  phone: "+212 707 22 24 26",
  whatsapp: "212707222426",
  address: "Center Imlil, Asni 42152, Marrakech, Morocco",
  originalWebsite: "https://mountain-bike-morocco.com",
  heroImage: "/assets/images/oukaimeden-ski-resort-enduro-tour.webp",
};
export const pic = (name: string) => "/assets/images/" + name + ".webp";
export const cyclingStyles: CyclingStyle[] = [
  {id:"mtb",name:"Mountain Bike",image:pic("singletrack-mtb-atlas-mountains"),desc:"Natural singletrack, rugged trails and exhilarating Atlas descents."},
  {id:"e-mtb",name:"E-MTB",image:pic("e-mtb-tour-from-marrakech"),desc:"More mountains, more freedom, with electric-assisted adventure."},
  {id:"gravel",name:"Gravel",image:pic("gravel-bike-adventure-morocco-tour"),desc:"Quiet roads, remote tracks and extraordinary open landscapes."},
  {id:"road",name:"Road Cycling",image:pic("road-cycling-holiday-tour-morocco"),desc:"Iconic mountain passes and the beauty of the open road."},
  {id:"luxury",name:"Luxury Cycling",image:pic("luxury-cycling-holiday-trip-morocco"),desc:"Thoughtfully planned adventures and exceptional places to unwind."},
  {id:"private-groups",name:"Private Groups",image:pic("group-cycling-tour-morocco"),desc:"A personal journey for your friends, club or family."},
  {id:"family-mtb",name:"Family Cycling",image:pic("group-cycling-atlas-mountains"),desc:"Time together, at a pace that suits your family."},
];
export const styleName = (id: string) => id === "mixed" ? "Mixed / not sure yet" : cyclingStyles.find(s=>s.id===id)?.name || "Cycling";
export const featureIds = [
  "atlas-singletrack-mountain-bike-tour-6-day",
  "atlas-mountains-e-bike-tour-4-day",
  "atlas-mountains-gravel-ride-4-day",
  "atlas-mountains-road-cycling-tour-4-day",
  "high-atlas-luxury-cycling-escape-5-day",
  "private-cycling-holiday-from-marrakech-custom-itinerary",
];
export function whatsapp(message = "Hello Mountain Bike Morocco, I would like to plan a cycling trip in Morocco.") {
  return "https://wa.me/"+company.whatsapp+"?text="+encodeURIComponent(message);
}
export const tourUrl=(id:string)=>"/cycling-trips/trip/"+encodeURIComponent(id);
export const categoryUrl=(id:string)=>"/cycling-trips/"+encodeURIComponent(id);
export const destinationUrl=(id:string)=>"/destinations/"+encodeURIComponent(id);
export function contactUrl(params?: Record<string,string>) {
  return "/contact"+(params ? "?"+new URLSearchParams(params).toString() : "");
}
export const durationShort=(duration:string)=>duration.split("/")[0].trim().replace(" – set around your available dates","");
export function durationDays(text:string):number|null {
  if(/flexible|custom|ask us|contact/i.test(text))return null;
  const match=text.match(/\d+/);return match?Number(match[0]):null;
}
