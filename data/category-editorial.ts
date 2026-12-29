type Experience = {title:string;description:string;image:string};
export type CategoryEditorial = {
  headline:string;
  intro:string;
  highlights:string[];
  pair:string;
  experiences:Experience[];
  planningImages:[string,string];
  collectionTitle:string;
  collectionDescription:string;
  planning:string;
  review:number;
};
const ride=(title:string,description:string,image:string):Experience=>({title,description,image});

export const categoryEditorial:Record<string,CategoryEditorial>={
  mtb:{
    headline:"Follow the trails, not the crowds.",
    planningImages:["atlas-mountains-cycling-expedition","atlas-mtb-tour-6"],
    intro:"From ancient village tracks to technical High Atlas singletrack, discover Morocco from the saddle. We bring local trail knowledge together with a private itinerary shaped around your experience, ambitions and riding style.",
    highlights:["Natural trails & singletrack","Local mountain guides","Routes matched to your ability","Bike & support arrangements"],
    pair:"atlas-mountains-singletrack",
    experiences:[
      ride("Discover the trails","A first taste of Morocco’s mountain paths, village tracks and sweeping views.","atlas-valley-cycling-morocco"),
      ride("Explore further","Link remote valleys and mountain villages on a rewarding multi-day adventure.","8-day-morocco-cycling-tour-atlas-mountains"),
      ride("Technical terrain","Discuss challenging descents, rocky singletrack and enduro-focused itineraries with your guide.","enduro-cycling-holiday-morocco"),
    ],
    collectionTitle:"Find your mountain adventure.",
    collectionDescription:"From shorter escapes in the Atlas to longer expeditions into southern Morocco, find a mountain bike journey that matches your ambitions.",
    planning:"Share your trail experience, preferred daily distances and the kind of descents you enjoy. We’ll discuss an itinerary with the right balance of challenge, scenery and time to recover.",
    review:1,
  },
  "e-mtb":{
    headline:"Go further. Discover more.",
    planningImages:["ebike-riders-mountain-dirt-road","ebike-riders-passing-red-hills"],
    intro:"Electric-assisted mountain biking opens up rewarding climbs, remote villages and vast desert scenery. Discover Morocco with a local guide and an itinerary adapted to your riding experience and the capabilities of your bike.",
    highlights:["Electric-assisted exploration","Local route knowledge","Pace & battery planning","Private guided options"],
    pair:"ebike-team-high-atlas-valley-view",
    experiences:[
      ride("A relaxed introduction","Explore beautiful valley tracks and quiet village trails with electric assistance.","e-bike-day-tour-atlas-morocco"),
      ride("High Atlas adventures","Make more of mountain scenery and longer climbs on a guided multi-day ride.","atlas-mountains-ebike-tour"),
      ride("Mountains to desert","Follow changing landscapes from mountain villages to open, sun-filled southern tracks.","ebike-team-agafay-desert-track"),
    ],
    collectionTitle:"More mountains, more possibilities.",
    collectionDescription:"Discover our electric mountain bike collection, from accessible day rides to multi-day Atlas and desert journeys.",
    planning:"Tell us about your usual rides and the e-bike you prefer. We’ll discuss terrain, appropriate assistance, charging and support for your chosen itinerary.",
    review:4,
  },
  gravel:{
    headline:"Where the tarmac ends.",
    planningImages:["gravel-adventure-bike-trip-morocco","gravel-atlas-to-sahara-desert-mtb-tour"],
    intro:"Morocco’s quiet pistes, open landscapes and mountain roads reward curiosity. Ride a gravel journey that balances exploration and endurance, with local knowledge to help you choose the right terrain and pace.",
    highlights:["Remote tracks & quiet roads","Mixed-surface itineraries","Local guides & route planning","Private expedition options"],
    pair:"gravel-biking-atlas-morocco",
    experiences:[
      ride("First gravel escapes","Enjoy scenic tracks and discover the rhythm of riding away from busy roads.","gravel-bike-atlas-mountains"),
      ride("Mountain traverses","Ride across the Atlas through changing terrain, valleys and remote settlements.","gravel-cycling-atlas-mountains"),
      ride("Desert expeditions","Make the journey itself the adventure on longer, open pistes in southern Morocco.","gravel-desert-cycling-morocco"),
    ],
    collectionTitle:"Take the road less travelled.",
    collectionDescription:"Explore a collection of gravel rides across the Atlas, Sahara and Atlantic, from short discoveries to longer traverses.",
    planning:"Tell us your typical mileage and preferred mix of paved roads and gravel. We’ll discuss surface conditions, tyres, daily distances and suitable support.",
    review:2,
  },
  road:{
    headline:"Every climb. A new horizon.",
    planningImages:["road-cycling-morocco","adventure-road-cycling-morocco"],
    intro:"Explore Morocco’s quiet paved roads, mountain passes and dramatic changes of scenery. Whether you love long climbs or a more relaxed day in the saddle, our local team can help design a road cycling adventure around you.",
    highlights:["Scenic paved roads","Mountain passes & coast","Distance & elevation planning","Private guided options"],
    pair:"atlas-mountains-road-cycling-tour",
    experiences:[
      ride("Scenic road rides","Take time to enjoy rolling roads, changing views and quiet stops along the way.","road-cycling-tour-morocco"),
      ride("Mountain challenges","Discuss memorable Atlas climbs and descents suited to your experience.","road-bike-tour-morocco"),
      ride("Long-distance discovery","Connect different regions on a multi-day road cycling journey.","road-cycling-holiday-morocco"),
    ],
    collectionTitle:"The road is yours to discover.",
    collectionDescription:"Choose from our road cycling itineraries, including short getaways, mountain circuits and journeys across Morocco.",
    planning:"Share your usual distance, climbing experience and preferred bike setup. We’ll work through daily stages, gradients, stops and support arrangements together.",
    review:2,
  },
  luxury:{
    headline:"Extraordinary rides. Beautiful stays.",
    planningImages:["morocco-luxury-bike-tour","luxury-biking-ebike-tours-morocco"],
    intro:"Enjoy the freedom of cycling with time to slow down and experience Moroccan hospitality. Let us help plan a private journey with considered accommodation, inspiring roads and the little details that make a holiday memorable.",
    highlights:["Thoughtful accommodation","Private itinerary planning","A pace that suits you","Local hospitality"],
    pair:"luxury-cycling-morocco",
    experiences:[
      ride("Slow travel","Balance rewarding time on the bike with peaceful moments and time to explore.","luxury-cycling-morocco"),
      ride("Scenic private rides","Discover memorable landscapes, with routes chosen around your group's ambitions.","8-day-morocco-cycling-tour-atlas-mountains"),
      ride("A taste of Morocco","Enjoy local flavours, village life and the chance to unwind between riding days.","lunch-spot-cycling-morocco"),
    ],
    collectionTitle:"Ride well. Rest beautifully.",
    collectionDescription:"Discover carefully planned cycling escapes and longer holidays with accommodation and arrangements discussed for your group.",
    planning:"Share the kind of accommodation, riding time and extras that make a holiday special for you. We’ll discuss availability and the right combination for your journey.",
    review:0,
  },
  "private-groups":{
    headline:"Your group. Your Morocco.",
    planningImages:["group-morocco-cycling","cycling-group-events-morocco"],
    intro:"Bring your friends, club or riding partners together for an adventure designed around you. Choose your riding style, travel dates and the places you want to discover, with local guidance on the practical details.",
    highlights:["Private groups & clubs","Flexible itinerary planning","Routes for your group","Coordinated support"],
    pair:"morocco-group-cycling-adventure",
    experiences:[
      ride("Friends on two wheels","Share scenery, memorable rides and time together away from the usual routine.","group-cycling-morocco"),
      ride("Cycling clubs","Discuss distances, terrain and challenges that work for your riding group.","group-adventure-cycling-morocco"),
      ride("A celebration of travel","Combine cycling, local food and new experiences on a private group adventure.","morocco-group-cycling-adventure"),
    ],
    collectionTitle:"Make the journey your own.",
    collectionDescription:"Browse private cycling ideas and use them as a starting point for a route tailored to your group.",
    planning:"Tell us your group size, mix of riding abilities and dates. We’ll discuss guides, bike setup, support and the arrangements that suit everyone.",
    review:1,
  },
  "family-mtb":{
    headline:"Share the joy of exploring.",
    planningImages:["atlas-berber-valley-bike","morocco-berber-valley"],
    intro:"Create space for family time, discovery and an adventure at a pace that works for your group. Our local team can discuss suitable routes, bike fit and the practical details of riding together in Morocco.",
    highlights:["Family-focused planning","Suitable distances & terrain","Time for scenic stops","Bike fit & support discussions"],
    pair:"atlas-valley-cycling-morocco",
    experiences:[
      ride("Short discoveries","Find a gentler introduction to cycling through Morocco’s valleys and villages.","atlas-berber-valley-bike"),
      ride("Explore together","Plan a few rewarding riding days with room for pauses and discoveries.","group-cycling-tour-morocco"),
      ride("Beyond the bike","Combine riding with time to enjoy village life, local flavours and the landscapes.","berber-villages-cycling-expeditions"),
    ],
    collectionTitle:"Little discoveries. Lasting memories.",
    collectionDescription:"Explore family-oriented cycling ideas and discuss age, experience, bike sizing and the pace that works for your family.",
    planning:"Share riders’ ages, heights, cycling experience and any specific requirements. We’ll discuss appropriate bike availability and routes before confirming your itinerary.",
    review:5,
  },
  "from-marrakech":{
    headline:"Beyond the city, a different Morocco.",
    planningImages:["atlas-marrakech-cycling-tour","desert-cycling-expeditions"],
    intro:"Start in or near Marrakech and head towards valleys, foothills and open desert landscapes. Choose a short ride or a longer guided adventure, with local advice on routes and transfer arrangements.",
    highlights:["Marrakech departure options","Atlas & desert landscapes","Short & extended rides","Private itinerary planning"],
    pair:"agafay-desert-morocco",
    experiences:[
      ride("A day beyond the city","Discover quiet scenery within reach of Marrakech on a short escape.","desert-agafay-morocco"),
      ride("Into the mountains","Ride into mountain villages and dramatic Atlas valleys over several days.","atlas-mountains-bike-trip-from-marrakech"),
      ride("Further south","Connect the mountain landscapes with the open spaces of southern Morocco.","atlas-to-desert-biking-tour"),
    ],
    collectionTitle:"Your adventure starts here.",
    collectionDescription:"Discover trips with an arrival or starting point in or near Marrakech.",
    planning:"Tell us where you’re staying, available dates and preferred cycling style. We’ll discuss pickup, transfer arrangements and routes that suit your schedule.",
    review:2,
  },
  "high-atlas":{
    headline:"A mountain world, made for discovery.",
    planningImages:["atlas-mountains-cycling-tour","atlas-berber-valley-bike"],
    intro:"Ride beneath dramatic peaks, through remote valleys and along the village routes of the High Atlas. Based in Imlil, our local team helps you explore the region with an itinerary adapted to your experience and chosen cycling style.",
    highlights:["High Atlas mountain routes","Local knowledge from Imlil","Different riding styles","Private guided options"],
    pair:"8-day-morocco-cycling-tour-atlas-mountains",
    experiences:[
      ride("Valleys & village life","Discover the rhythm of the mountains on scenic tracks and village roads.","atlas-valley-cycling-morocco"),
      ride("High mountain adventures","Discuss more challenging routes, climbs and remote mountain terrain.","atlas-mountains-cycling-expedition"),
      ride("A longer Atlas journey","Link landscapes, villages and rewarding days in the saddle.","8-day-morocco-cycling-tour-atlas-mountains"),
    ],
    collectionTitle:"Find your way into the Atlas.",
    collectionDescription:"Choose from guided journeys through the High Atlas, including mountain, electric, gravel and road cycling options.",
    planning:"Share your cycling style, the amount of climbing you enjoy and your preferred season. We’ll discuss conditions, altitude, daily stages and support.",
    review:3,
  },
};
