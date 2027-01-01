// Homepage content is based on Mountain Bike Morocco's published homepage.
// The lists point to the current, canonical detail records in tours.json.
import {pic} from "./site";

export const heroSlides = [
 {id:"mtb",label:"Mountain Bike",eyebrow:"Private cycling tours in Morocco",title:"Morocco, beyond",accent:"the ordinary.",description:"Ride the High Atlas, ancient mule tracks and extraordinary mountain landscapes with a local cycling team.",image:pic("oukaimeden-ski-resort-enduro-tour"),alt:"Two mountain bikers on an open rocky High Atlas trail beneath snow-covered peaks",cta:"Explore Mountain Bike"},
 {id:"e-mtb",label:"E-MTB",eyebrow:"Electric mountain adventures",title:"Go further.",accent:"Feel the freedom.",description:"Discover hidden valleys, quiet villages and rewarding climbs with electric mountain bike assistance.",image:pic("e-mtb-tour-from-marrakech"),alt:"E-MTB riders in the mountains near Marrakech",cta:"Explore E-MTB"},
 {id:"gravel",label:"Gravel",eyebrow:"Gravel journeys in Morocco",title:"Chase the road",accent:"less travelled.",description:"Connect remote tracks, quiet roads and wild landscapes across Morocco's changing terrain.",image:pic("gravel-bike-adventure-morocco-tour"),alt:"Gravel cyclists riding through a green mountain valley",cta:"Explore Gravel"},
 {id:"road",label:"Road Cycling",eyebrow:"Road cycling in Morocco",title:"The open road.",accent:"A new horizon.",description:"Experience legendary mountain passes, sweeping descents and a country of remarkable contrasts.",image:pic("atlas-mountains-road-cycling-tour"),alt:"Road cyclists silhouetted against the evening sky",cta:"Explore Road Cycling"},
 {id:"luxury",label:"Luxury Trips",eyebrow:"Considered cycling adventures",title:"Extraordinary rides.",accent:"Exceptional stays.",description:"Pair inspiring days in the saddle with thoughtful accommodation, private support and the pleasures of Moroccan hospitality.",image:pic("luxury-cycling-holiday-trip-morocco"),alt:"A boutique Moroccan retreat with an illuminated pool",cta:"Explore Luxury Cycling"},
 {id:"private-groups",label:"Private Trips",eyebrow:"A journey designed for you",title:"Your group.",accent:"Your Morocco.",description:"Choose the dates, pace, terrain and places that make your private cycling holiday truly yours.",image:pic("8-day-morocco-cycling-tour-atlas-mountains"),alt:"Two cyclists overlooking the Atlas Mountains",cta:"Explore Private Journeys"},
] as const;

export const homeFeatures = [
 {icon:"mountain",title:"Local Atlas expertise",text:"Discover mountain villages, valleys and trail networks with a team that understands the region."},
 {icon:"compass",title:"Knowledgeable local guides",text:"Riding routes are shaped around terrain, weather, your experience and the places you want to explore."},
 {icon:"bike",title:"Bike & mechanical preparation",text:"Discuss bike choice, fit and equipment, with mechanical and support arrangements planned for your tour."},
 {icon:"shield",title:"Safety & thoughtful support",text:"Realistic route choices, practical preparation and agreed support help you know what to expect."},
] as const;

export const popularIds=[
 "atlas-singletrack-mountain-bike-tour-6-day",
 "atlas-mountains-e-bike-tour-4-day",
 "atlas-mountains-gravel-ride-4-day",
 "atlas-mountains-road-cycling-tour-4-day",
 "anti-atlas-mountain-bike-tour-8-day",
 "atlas-and-desert-emtb-tour-8-day",
];

export const collections=[
 {
  id:"mtb",anchor:"mountain-bike-tours",label:"Mountain bike & enduro",title:"The mountains",accent:"are calling.",
  description:"Wild singletrack, ancient village trails and spectacular High Atlas descents. From day rides to week-long mountain expeditions.",
  image:pic("singletrack-mtb-atlas-mountains"),alt:"Mountain bikers on rocky natural singletrack in Morocco",cta:"All Mountain Bike Tours",
  ids:["atlas-mountains-cycling-tour-6-day","atlas-singletrack-mountain-bike-tour-6-day","anti-atlas-mountain-bike-tour-8-day","atlas-cycling-journey-8-day","2-day-atlas-mountains-mtb-tour","atlas-biking-expedition-3-day","imlil-enduro-biking-day-tour","8-day-atlas-mountains-mtb-tour","8-day-luxury-mountain-bike-morocco","7-day-hike-and-bike-morocco","hike-bike-toubkal-agafay-8-day","enduro-3-day-atlas-descent"],
 },
 {
  id:"e-mtb",anchor:"e-mtb-tours",label:"Electric mountain biking",title:"Further into",accent:"the wild.",
  description:"Electric-assisted rides through remote valleys and mountain villages. Explore more with itineraries adapted to your group.",
  image:pic("e-mtb-tour-from-marrakech"),alt:"Electric mountain bikers riding a track above a Moroccan village",cta:"All E-MTB Tours",
  ids:["atlas-mountains-e-bike-tour-4-day","emtb-day-tours-from-marrakech-day-tour","atlas-and-desert-emtb-tour-8-day","6-day-ebike-tour-atlas-mountains","5-day-atlas-villages-by-ebike","atlas-mountains-e-bike-adventure-5-day"],
 },
 {
  id:"gravel",anchor:"gravel-tours",label:"Gravel adventures",title:"Where the",accent:"tarmac ends.",
  description:"Quiet roads, remote tracks and open landscapes. Connect the Atlas, southern Morocco and the Atlantic on a gravel adventure.",
  image:pic("gravel-bike-adventure-morocco-tour"),alt:"Gravel riders following a track across the mountains",cta:"All Gravel Tours",
  ids:["atlas-to-desert-gravel-adventure-ride-5-day","south-morocco-gravel-expedition-5-day","atlas-mountains-gravel-ride-4-day","morocco-gravel-cycling-atlas-to-essaouira-10-day","atlas-mountains-gravel-experience-3-day","marrakech-to-essaouira-gravel-bike-tour-5-day","anti-atlas-gravel-tour-tafraoute-to-legzira-5-day","6-day-gravel-bike-tour-marrakech-to-taroudant","8-day-gravel-cycling-tour-atlas-to-desert","11-day-morocco-gravel-cycling-tour","caravan-road-gravel-bike-tour-8-day"],
 },
 {
  id:"road",anchor:"road-cycling-tours",label:"Road cycling",title:"Every climb.",accent:"A new view.",
  description:"Climb iconic mountain passes, ride quiet paved roads and experience Morocco's dramatic change of landscapes from the mountains to the ocean.",
  image:pic("road-cycling-holiday-tour-morocco"),alt:"Road cyclists on an open road with Atlas mountain views",cta:"All Road Cycling Tours",
  ids:["atlas-mountains-road-cycling-tour-4-day","high-atlas-road-cycling-tour-6-day","magic-of-morocco-road-cycling-adventure-7-day","toubkal-road-circuit-tichka-tizi-ntest-6-day","atlantic-coast-road-cycling-tour-4-day","atlas-to-sahara-road-cycling-expedition-8-day"],
 },
 {
  id:"luxury",anchor:"luxury-cycling-tours",label:"Luxury cycling",title:"Luxury cycling",accent:"in Morocco.",
  description:"Private rides, exceptional accommodation and carefully considered arrangements.",image:pic("luxury-cycling-holiday-trip-morocco"),alt:"Moroccan boutique accommodation",cta:"All Luxury Cycling Tours",
  ids:["high-atlas-luxury-cycling-escape-5-day","ouirgane-boutique-cycling-weekend-2-day","private-luxury-endurance-cycling-camp-7-day","luxury-family-cycling-holiday-6-day","morocco-luxury-cycling-week-7-day","sahara-edge-luxury-cycling-expedition-7-day"],
 },
 {
  id:"private-groups",anchor:"private-group-tours",label:"Private group cycling",title:"Private group cycling",accent:"your way.",
  description:"Shared adventures for friends, clubs and groups with routes tailored to your riding experience.",image:pic("group-cycling-tour-morocco"),alt:"Group cycling adventure in Morocco",cta:"All Private Group Tours",
  ids:["private-atlas-mountain-bike-weekend-2-to-3-days","atlas-cycling-club-tour-4-day","high-atlas-group-mtb-adventure-5-day","atlas-to-desert-group-expedition-6-day","private-emtb-group-holiday-3-to-5-days","morocco-gravel-group-journey-4-to-6-days"],
 },
 {
  id:"family-mtb",anchor:"family-cycling-tours",label:"Family cycling",title:"Family cycling",accent:"together.",
  description:"Relaxed cycling adventures, mountain villages and time to explore Morocco as a family.",image:pic("group-cycling-atlas-mountains"),alt:"Cyclists travelling together in the Atlas Mountains",cta:"All Family Cycling Tours",
  ids:["family-friendly-atlas-mtb-weekend-2-day","marrakech-family-mountain-bike-ride-1-day","ouirgane-valley-family-mtb-escape-2-day","atlas-villages-and-gentle-trails-3-day","family-e-bike-and-mtb-adventure-2-day","four-day-family-atlas-explorer-4-day"],
 },
];

export const homeGallery = [
 {image:pic("singletrack-mtb-atlas-mountains"),alt:"Mountain bikers on a rocky Atlas trail"},
 {image:pic("mountain-bike-morocco-team"),alt:"A guided mountain bike ride in Morocco's high desert"},
 {image:pic("road-cycling-tour-morocco"),alt:"Road cyclists looking out over the Atlas Mountains"},
 {image:pic("e-mtb-tour-morocco"),alt:"A cycling group pausing with their bikes in Morocco"},
 {image:pic("gravel-adventure-bike-morocco"),alt:"A gravel cyclist riding at sunset"},
 {image:pic("atlas-to-desert-biking-tour"),alt:"Mountain bikers crossing a red-earth route towards the desert"},
];

export const planningGuides=[
 {label:"Destination guide",title:"Discover the Atlas Mountains",description:"Explore mountain valleys, traditional villages and the riding possibilities of the High Atlas.",image:pic("atlas-mountains-bike-trip-from-marrakech"),href:"/destinations/atlas-mountains"},
 {label:"Trip planning",title:"Start your ride in Marrakech",description:"Find the cycling adventures and day trips that begin in or near the Red City.",image:pic("cycling-tour-from-marrakech"),href:"/cycling-trips/from-marrakech"},
 {label:"Local experiences",title:"Morocco beyond the trail",description:"Discover the landscapes, food and traditional villages that make the journey memorable.",image:pic("berber-villages-cycling-expeditions"),href:"/journal"},
];

export const tripadvisorUrl="https://www.tripadvisor.com/Attraction_Review-g293734-d7318443-Reviews-Mountain_Bike_Morocco-Marrakech_Marrakech_Safi.html";
// These are published summaries, not verbatim quotations or independently verified ratings.
export const riderReviews=[
 {title:"A week that exceeded expectations",summary:"Chris praised the Imlil-based Atlas week for careful planning, attentive guiding, varied trails and fresh meals prepared along the route.",name:"Chris B",date:"May 2025"},
 {title:"Singletrack, scenery and local hospitality",summary:"Bengt highlighted flexible trip planning, a friendly guide and support crew, memorable singletrack, mountain scenery and local food.",name:"Bengt_10",date:"November 2024"},
 {title:"Three days of views and village trails",summary:"Trail674128 described a well-organized three-day ride, with beautiful villages, mountain views and welcoming support from Marrakech pickup to the finish.",name:"Trail674128",date:"April 2026"},
 {title:"An Atlas week, smoothly organized",summary:"Catherine praised a guided mountain bike week covering Atlas highlights and the thoughtful organization from airport arrival through the end of the trip.",name:"catherine c",date:"April 2026"},
 {title:"A memorable Ouirgane e-bike ride",summary:"Viktorija remembered the Ouirgane Valley ride for its striking views, energetic local guide and stories shared along the route.",name:"Viktorija P",date:"November 2025"},
 {title:"A warm welcome in the mountains",summary:"Lisa valued the friendly local guides and the chance to learn about mountain village life, including local food and farming.",name:"Lisa",date:"October 2025"},
];

export const homeFaq=[
 {question:"When is the best time for cycling in Morocco?",answer:"Spring and autumn are popular periods for many Moroccan cycling routes because temperatures are often more comfortable. Conditions vary by altitude and region, however. Mountain areas can be cold, while lower and desert regions can be hot. We recommend choosing dates according to your destination, riding style and preferred daily distances."},
 {question:"Do I need to be an experienced mountain biker?",answer:"Not for every trip. The technical difficulty and daily effort depend on the itinerary. Some routes suit confident beginners and recreational riders, while remote singletrack and long mountain stages require more experience. Tell us about your riding background so the route can be matched to your abilities."},
 {question:"Can I arrange a private or custom cycling holiday?",answer:"Yes. A private itinerary can be planned around your dates, group size, preferred bike type, accommodation and the places you want to visit. The route and support arrangements should also reflect your experience, fitness and the conditions expected during your trip."},
 {question:"Can cycling tours start from Marrakech?",answer:"Many itineraries can begin in or near Marrakech, depending on the route. The city provides access to the foothills of the Atlas Mountains and other surrounding landscapes. Your proposed itinerary should confirm transfers, meeting points, riding locations and the time needed for each stage."},
 {question:"What should I bring on a cycling tour?",answer:"Bring suitable cycling clothing, gloves, eye protection, comfortable footwear, sun protection and a reusable water bottle or hydration system. Depending on the season and altitude, you may also need warm layers and rain protection. We can provide a more specific equipment list once your route is selected."},
];
