export type EventFormat={kind:string;duration:string;region:string;group:"day"|"multi"|"custom";type?:string};
export const eventMetadata:Record<string,EventFormat>={
 "atlas-mountains-mtb-gathering":{kind:"Mountain bike · Club ride",duration:"3 days",region:"High Atlas Mountains",group:"multi",type:"mtb"},
 "agafay-desert-cycling-challenge":{kind:"Mountain bike · Desert ride",duration:"1 day",region:"Agafay Desert",group:"day",type:"mtb"},
 "morocco-desert-cycling-expedition":{kind:"Gravel · Expedition",duration:"8 days",region:"Southern Morocco",group:"multi",type:"gravel"},
 "morocco-gravel-bike-caravan":{kind:"Gravel · Group caravan",duration:"10 days",region:"Morocco · cross-country",group:"multi",type:"gravel"},
 "marrakech-to-sahara-e-mtb-caravan":{kind:"E-MTB · Caravan",duration:"9 days",region:"Marrakech to Sahara region",group:"multi",type:"e-mtb"},
 "women-cycling-tour":{kind:"Women’s cycling · Group trip",duration:"8 days",region:"Morocco · route by arrangement",group:"multi"},
 "school-cycling-sahara-expedition":{kind:"School group · Expedition",duration:"9 days",region:"Sahara region",group:"multi"},
 "atlantic-coast-cycling-weekend":{kind:"Coastal cycling · Weekend",duration:"3 days",region:"Essaouira & Atlantic coast",group:"multi"},
 "private-group-team-cycling-event":{kind:"Private groups · Custom event",duration:"Tailor-made",region:"Destination of your choice",group:"custom",type:"private-groups"},
 "winter-cycling-training-camp":{kind:"Road cycling · Training camp",duration:"8 days",region:"Anti-Atlas · base to confirm",group:"multi",type:"road"},
 "marrakech-cycling-retreat-one-day":{kind:"Cycling · Retreat",duration:"1 day",region:"Marrakech · meeting place to agree",group:"day"},
 "morocco-cycling-training-camp":{kind:"Cycling · Team training camp",duration:"Custom multi-day",region:"Region selected with the team",group:"custom",type:"private-groups"},
};
