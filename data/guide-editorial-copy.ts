export type GuideEditorialLocale = "en" | "fr" | "es" | "it" | "de";
type Copy = readonly [string,string,string,string,string];
const languageIndex:Record<string,number>={en:0,fr:1,es:2,it:3,de:4};
const cards:Record<string,Copy>={
 "/atlas-mountain-bike-trails":[
 "Follow the natural trails of the Atlas, from red-earth descents and high mountain passes to Amazigh villages. Find routes that suit your technical level.",
 "Suivez les sentiers naturels de l’Atlas, entre descentes de terre rouge, cols d’altitude et villages amazighs. Trouvez les parcours adaptés à votre niveau technique.",
 "Recorre los senderos naturales del Atlas, entre descensos de tierra roja, puertos de montaña y pueblos amazighs. Encuentra rutas adaptadas a tu nivel técnico.",
 "Segui i sentieri naturali dell’Atlante, tra discese di terra rossa, passi montani e villaggi amazigh. Trova i percorsi adatti al tuo livello tecnico.",
 "Entdecke die natürlichen Trails des Atlas mit rotbraunen Abfahrten, hohen Pässen und Amazigh-Dörfern. Finde Strecken, die zu deinem technischen Können passen."],
 "/atlas-mountains-mtb-tours":[
 "Plan a guided MTB escape into the High Atlas. Compare riding regions, singletrack adventures and multi-day tours for different experience levels.",
 "Préparez une escapade VTT guidée dans le Haut Atlas. Comparez les régions, les aventures sur sentiers et les circuits de plusieurs jours selon votre expérience.",
 "Prepara una escapada guiada de MTB por el Alto Atlas. Compara las zonas, los senderos y las rutas de varios días según tu experiencia.",
 "Organizza un’avventura MTB guidata nell’Alto Atlante. Confronta zone, singletrack e tour di più giorni in base alla tua esperienza.",
 "Plane eine geführte MTB-Reise in den Hohen Atlas. Vergleiche Regionen, Singletrails und Mehrtagestouren für unterschiedliche Erfahrungsstufen."],
 "/atlas-mountains-road-cycling-tour":[
 "Explore the High Atlas on paved mountain roads, through scenic passes and traditional valleys. Discover road rides and practical advice for planning your climbs.",
 "Explorez le Haut Atlas par ses routes de montagne, ses cols panoramiques et ses vallées traditionnelles. Retrouvez des circuits sur route et des conseils pour préparer les ascensions.",
 "Explora el Alto Atlas por carreteras de montaña, puertos panorámicos y valles tradicionales. Descubre rutas de carretera y consejos para preparar las subidas.",
 "Esplora l’Alto Atlante lungo strade montane, passi panoramici e valli tradizionali. Scopri itinerari su strada e consigli per preparare le salite.",
 "Erkunde den Hohen Atlas auf asphaltierten Bergstraßen durch aussichtsreiche Pässe und traditionelle Täler. Entdecke Rennradtouren und Tipps zur Planung der Anstiege."],
 "/beginner-mountain-biking-morocco":[
 "Start your mountain biking adventure with approachable trails and guided rides around Marrakech. Learn how to choose terrain and a pace that build confidence.",
 "Commencez le VTT sur des sentiers accessibles autour de Marrakech, avec un guide. Apprenez à choisir un terrain et un rythme qui vous mettent en confiance.",
 "Iníciate en la bicicleta de montaña con senderos accesibles y rutas guiadas cerca de Marrakech. Aprende a elegir terreno y ritmo para ganar confianza.",
 "Inizia ad andare in mountain bike su sentieri accessibili e percorsi guidati vicino a Marrakech. Scegli il terreno e il ritmo per acquisire sicurezza.",
 "Starte mit zugänglichen Trails und geführten MTB-Touren rund um Marrakesch. Erfahre, wie du Gelände und Tempo passend für einen sicheren Einstieg wählst."],
 "/cycling-holiday-morocco":[
 "Find the cycling holiday that fits your group: MTB, electric mountain bikes, gravel or road. Compare regions, riding styles and ways to plan a private journey.",
 "Trouvez les vacances à vélo adaptées à votre groupe : VTT, VTT électrique, gravel ou route. Comparez les régions, les pratiques et les possibilités de voyage privé.",
 "Encuentra las vacaciones en bicicleta adecuadas para tu grupo: MTB, e-MTB, gravel o carretera. Compara regiones, modalidades y opciones de viaje privado.",
 "Trova la vacanza in bici adatta al tuo gruppo: MTB, e-MTB, gravel o strada. Confronta regioni, stili di guida e opzioni per un viaggio privato.",
 "Finde den passenden Radurlaub für deine Gruppe: MTB, E-MTB, Gravel oder Rennrad. Vergleiche Regionen, Fahrstile und Möglichkeiten für eine private Reise."],
 "/destinations/imlil":[
 "Discover Imlil, the gateway to the Toubkal region, through village paths, mountain roads and valley trails. Choose a ride suited to MTB, e-MTB, gravel or road.",
 "Découvrez Imlil, porte d’entrée du Toubkal, par les chemins de villages, les routes de montagne et les sentiers des vallées. Choisissez votre parcours en VTT, VTTAE, gravel ou route.",
 "Descubre Imlil, puerta de entrada al Toubkal, por caminos de pueblos, carreteras de montaña y senderos de los valles. Elige entre MTB, e-MTB, gravel o carretera.",
 "Scopri Imlil, porta d’accesso al Toubkal, tra sentieri dei villaggi, strade montane e percorsi di valle. Scegli MTB, e-MTB, gravel o strada.",
 "Entdecke Imlil, das Tor zur Toubkal-Region, auf Dorfwegen, Bergstraßen und Taltrails. Wähle eine passende MTB-, E-MTB-, Gravel- oder Rennradtour."],
 "/e-bike-tour-atlas-mountains":[
 "Explore Imlil, Ouirgane and the Atlas valleys with electric assistance. Compare guided day rides and longer journeys, with terrain and pace tailored to your group.",
 "Explorez Imlil, Ouirgane et les vallées de l’Atlas avec l’assistance électrique. Comparez les sorties guidées à la journée et les séjours adaptés à votre groupe.",
 "Explora Imlil, Ouirgane y los valles del Atlas con asistencia eléctrica. Compara salidas guiadas de un día y viajes más largos adaptados a tu grupo.",
 "Esplora Imlil, Ouirgane e le valli dell’Atlante con l’assistenza elettrica. Confronta escursioni guidate giornaliere e viaggi più lunghi adatti al tuo gruppo.",
 "Erkunde Imlil, Ouirgane und die Atlas-Täler mit elektrischer Unterstützung. Vergleiche geführte Tagesausflüge und längere Reisen passend zu deiner Gruppe."],
 "/enduro-mtb-biking-tour-morocco":[
 "Discover the technical side of the Atlas: natural singletrack, demanding descents and varied mountain terrain. Find enduro routes matched to your riding skills.",
 "Découvrez le côté technique de l’Atlas : singletracks naturels, descentes exigeantes et terrains variés. Trouvez des parcours enduro adaptés à votre maîtrise du VTT.",
 "Descubre el lado técnico del Atlas: senderos naturales, descensos exigentes y terrenos variados. Encuentra rutas de enduro adaptadas a tu técnica.",
 "Scopri il lato tecnico dell’Atlante: singletrack naturali, discese impegnative e terreni vari. Trova percorsi enduro adatti alle tue capacità.",
 "Entdecke die technische Seite des Atlas: natürliche Singletrails, anspruchsvolle Abfahrten und vielseitiges Berggelände. Finde Enduro-Strecken passend zu deinem Können."],
 "/gravel-bike-tour-in-the-high-atlas-mountains":[
 "Leave the main roads for remote tracks, mountain passes and village connections in the High Atlas. Explore gravel itineraries and guidance on mixed surfaces.",
 "Quittez les grands axes pour les pistes isolées, les cols et les chemins entre villages du Haut Atlas. Découvrez les itinéraires gravel et les conseils pour les terrains mixtes.",
 "Deja las vías principales por pistas remotas, puertos y caminos entre pueblos del Alto Atlas. Descubre itinerarios gravel y consejos para superficies mixtas.",
 "Lascia le strade principali per piste remote, passi e collegamenti tra villaggi dell’Alto Atlante. Scopri itinerari gravel e consigli sui fondi misti.",
 "Verlasse die Hauptstraßen für abgelegene Pisten, Bergpässe und Dorfverbindungen im Hohen Atlas. Entdecke Gravel-Routen und Tipps zu wechselnden Untergründen."],
 "/gravel-bike-tours-morocco":[
 "Discover Morocco beyond the asphalt, with gravel journeys spanning mountain tracks, southern landscapes and rural roads. Compare tour options for your preferred distance and terrain.",
 "Découvrez le Maroc au-delà de l’asphalte, entre pistes de montagne, paysages du Sud et routes rurales. Comparez les circuits selon la distance et le terrain souhaités.",
 "Descubre Marruecos más allá del asfalto, entre pistas de montaña, paisajes del sur y caminos rurales. Compara rutas según la distancia y el terreno deseados.",
 "Scopri il Marocco oltre l’asfalto, tra piste montane, paesaggi del sud e strade rurali. Confronta i tour in base a distanza e terreno preferiti.",
 "Entdecke Marokko abseits des Asphalts auf Bergpisten, in südlichen Landschaften und auf Landstraßen. Vergleiche Touren nach gewünschter Distanz und Gelände."],
 "/guided-mountain-bike-holidays-morocco":[
 "Compare guided MTB holidays across the High Atlas, Anti-Atlas and Saghro, from singletrack to multi-day mountain adventures. Find a journey for your group’s ambitions.",
 "Comparez les séjours VTT guidés dans le Haut Atlas, l’Anti-Atlas et le Saghro, du singletrack aux aventures de plusieurs jours. Trouvez le voyage qui correspond à votre groupe.",
 "Compara vacaciones guiadas de MTB en el Alto Atlas, Anti-Atlas y Saghro, desde senderos hasta aventuras de varios días. Encuentra el viaje que encaja con tu grupo.",
 "Confronta vacanze MTB guidate tra Alto Atlante, Anti Atlante e Saghro, dai singletrack alle avventure di più giorni. Trova il viaggio adatto al tuo gruppo.",
 "Vergleiche geführte MTB-Reisen im Hohen Atlas, Anti-Atlas und Saghro – von Singletrails bis zu Mehrtagesabenteuern. Finde eine Reise passend zu den Zielen deiner Gruppe."],
 "/luxury-mountain-biking-tour":[
 "Combine rewarding mountain rides with thoughtful hospitality and private planning. Discover how a tailored MTB holiday can balance trail time, comfort and Moroccan culture.",
 "Associez des sorties VTT enrichissantes à une hospitalité soignée et une organisation privée. Découvrez comment un séjour sur mesure équilibre sentiers, confort et culture marocaine.",
 "Combina rutas de montaña con una hospitalidad cuidada y organización privada. Descubre cómo un viaje MTB a medida equilibra senderos, comodidad y cultura marroquí.",
 "Abbina emozionanti uscite in montagna a un’ospitalità curata e a un’organizzazione privata. Scopri come un viaggio MTB su misura unisce sentieri, comfort e cultura marocchina.",
 "Verbinde lohnende Bergtouren mit sorgfältig ausgewählter Gastfreundschaft und privater Planung. Entdecke, wie ein maßgeschneiderter MTB-Urlaub Trailzeit, Komfort und marokkanische Kultur vereint."],
 "/morocco-cycling-holidays-2027-2028":[
 "Explore cycling holiday ideas for 2027 and 2028 across MTB, e-MTB, gravel, road and multi-activity journeys. Compare itineraries before enquiring about your preferred dates.",
 "Explorez les idées de séjours vélo pour 2027 et 2028 : VTT, VTTAE, gravel, route et voyages multiactivités. Comparez les itinéraires avant de demander vos dates.",
 "Explora ideas de vacaciones en bicicleta para 2027 y 2028: MTB, e-MTB, gravel, carretera y viajes multiactividad. Compara itinerarios antes de consultar fechas.",
 "Scopri idee per vacanze in bici nel 2027 e 2028: MTB, e-MTB, gravel, strada e viaggi multiattività. Confronta gli itinerari prima di richiedere le tue date.",
 "Entdecke Radurlaubsideen für 2027 und 2028: MTB, E-MTB, Gravel, Rennrad und kombinierte Aktivurlaube. Vergleiche Routen und frage deine Wunschtermine an."],
 "/mountain-bike-tours-from-marrakech":[
 "Use Marrakech as your starting point for guided mountain bike rides into Imlil, the Atlas and Agafay. Compare short escapes and longer adventures beyond the city.",
 "Partez de Marrakech pour des sorties VTT guidées vers Imlil, l’Atlas et Agafay. Comparez les escapades courtes et les aventures plus longues hors de la ville.",
 "Sal de Marrakech en rutas guiadas de MTB hacia Imlil, el Atlas y Agafay. Compara escapadas cortas y aventuras más largas fuera de la ciudad.",
 "Parti da Marrakech per itinerari MTB guidati verso Imlil, l’Atlante e Agafay. Confronta brevi escursioni e avventure più lunghe fuori città.",
 "Nutze Marrakesch als Ausgangspunkt für geführte MTB-Touren nach Imlil, in den Atlas und nach Agafay. Vergleiche kurze Ausflüge und längere Abenteuer außerhalb der Stadt."],
 "/mountain-biking-atlas-mountains":[
 "Get to know the Atlas as a mountain biking destination, from traditional valley paths to higher mountain trails. Learn how to choose the right region and tour.",
 "Découvrez l’Atlas comme destination VTT, des chemins de vallée aux sentiers d’altitude. Apprenez à choisir la région et le circuit qui vous conviennent.",
 "Conoce el Atlas como destino de MTB, desde caminos de valle hasta senderos de altura. Aprende a elegir la región y la ruta adecuadas.",
 "Conosci l’Atlante come meta MTB, dai sentieri di valle ai percorsi d’alta quota. Scopri come scegliere la regione e il tour adatti a te.",
 "Lerne den Atlas als MTB-Ziel kennen – von Talwegen bis zu hohen Bergtrails. Erfahre, wie du die passende Region und Tour auswählst."],
 "/one-day-mtb-trips-from-marrakech":[
 "Make the most of one day outside Marrakech with a guided MTB ride in the surrounding mountains or countryside. Choose a route according to your time and level.",
 "Profitez d’une journée hors de Marrakech pour une sortie VTT guidée dans les montagnes ou la campagne environnante. Choisissez un parcours selon votre temps et votre niveau.",
 "Aprovecha un día fuera de Marrakech con una ruta guiada de MTB por las montañas o el campo cercano. Elige según tu tiempo y nivel.",
 "Sfrutta una giornata fuori Marrakech con un’escursione MTB guidata tra montagne e campagne vicine. Scegli il percorso secondo il tempo e il livello.",
 "Nutze einen Tag außerhalb Marrakeschs für eine geführte MTB-Tour in den Bergen oder auf dem Land. Wähle eine Strecke nach Zeit und Fahrkönnen."],
 "/private-mountain-bike-tours-morocco":[
 "Plan a mountain bike adventure around your own group, dates and riding preferences. Explore private routes, pacing and support arrangements for an individual journey.",
 "Organisez une aventure VTT autour de votre groupe, de vos dates et de vos envies. Découvrez les itinéraires privés, le rythme et l’assistance pour un voyage personnalisé.",
 "Organiza una aventura de MTB según tu grupo, fechas y preferencias. Descubre rutas privadas, ritmos y opciones de asistencia para un viaje personalizado.",
 "Organizza un’avventura MTB secondo il tuo gruppo, le date e le preferenze. Scopri percorsi privati, ritmi e modalità di assistenza per un viaggio su misura.",
 "Plane ein MTB-Abenteuer nach deiner Gruppe, deinen Terminen und Fahrwünschen. Entdecke private Strecken, individuelles Tempo und Unterstützung für eine persönliche Reise."],
 "/road-cycling-tours-morocco":[
 "Discover road cycling from Atlas passes to southern valleys and the Atlantic coast. Compare routes, climbing profiles and regions for your next guided road holiday.",
 "Découvrez le vélo de route, des cols de l’Atlas aux vallées du Sud et à la côte Atlantique. Comparez itinéraires, ascensions et régions pour votre prochain séjour guidé.",
 "Descubre el ciclismo de carretera, desde los puertos del Atlas hasta los valles del sur y la costa atlántica. Compara rutas, subidas y regiones para tu próximo viaje guiado.",
 "Scopri il ciclismo su strada dai passi dell’Atlante alle valli del sud e alla costa atlantica. Confronta percorsi, salite e regioni per la prossima vacanza guidata.",
 "Entdecke Rennradfahren von Atlaspässen bis zu südlichen Tälern und der Atlantikküste. Vergleiche Strecken, Anstiege und Regionen für deinen nächsten geführten Radurlaub."],
 "/singletrack-mtb-atlas-mountains":[
 "Delve into the natural singletrack of Imlil, Azzaden and Ouirgane. See trail examples and riding photos, and compare guided tours for a more technical Atlas experience.",
 "Plongez dans les singletracks naturels d’Imlil, Azzaden et Ouirgane. Découvrez des exemples de sentiers, des photos et des circuits guidés pour un Atlas plus technique.",
 "Adéntrate en los senderos naturales de Imlil, Azzaden y Ouirgane. Descubre ejemplos de rutas, fotos y tours guiados para una experiencia más técnica en el Atlas.",
 "Immergiti nei singletrack naturali di Imlil, Azzaden e Ouirgane. Scopri esempi di sentieri, foto e tour guidati per un’esperienza più tecnica nell’Atlante.",
 "Tauche ein in die natürlichen Singletrails von Imlil, Azzaden und Ouirgane. Entdecke Streckenbeispiele, Trailfotos und geführte Touren für ein technisches Atlas-Erlebnis."],
};
const topics:Record<string,Copy>={
 "Mountain bike":["From approachable valley tracks to technical enduro and high-altitude singletrack, discover the Atlas and Morocco’s mountain biking possibilities at your own level.","Des chemins de vallée accessibles aux descentes enduro et singletracks d’altitude, découvrez les possibilités du VTT dans l’Atlas et au Maroc selon votre niveau.","Desde caminos accesibles por los valles hasta enduro técnico y senderos de altura, descubre el MTB en el Atlas y Marruecos según tu nivel.","Dai sentieri di valle accessibili all’enduro tecnico e ai singletrack in quota, scopri le possibilità MTB dell’Atlante e del Marocco al tuo livello.","Von zugänglichen Talwegen bis zu technischem Enduro und alpinen Singletrails: Entdecke die MTB-Möglichkeiten des Atlas und Marokkos auf deinem Niveau."],
 "E-MTB":["Explore further with electric assistance, from mountain villages to sweeping Atlas valleys. Find guidance on routes, riding pace and e-bike adventures.","Explorez davantage avec l’assistance électrique, des villages de montagne aux grandes vallées de l’Atlas. Découvrez itinéraires, rythme et aventures en VTTAE.","Explora más lejos con asistencia eléctrica, desde pueblos de montaña hasta los grandes valles del Atlas. Descubre rutas, ritmos y aventuras e-MTB.","Esplora più lontano con l’assistenza elettrica, dai villaggi montani alle ampie valli dell’Atlante. Scopri percorsi, ritmo e avventure e-MTB.","Erkunde mit elektrischer Unterstützung mehr – von Bergdörfern bis zu weiten Atlas-Tälern. Finde Hinweise zu Strecken, Tempo und E-MTB-Abenteuern."],
 "Gravel":["Link secluded mountain tracks, rural roads and wide-open landscapes. These guides help you choose mixed-surface adventures and plan your gravel journey.","Reliez pistes isolées, routes rurales et grands espaces. Ces guides vous aident à choisir et préparer vos aventures gravel sur terrains mixtes.","Enlaza pistas remotas, caminos rurales y paisajes abiertos. Estas guías te ayudan a elegir y preparar aventuras gravel sobre terrenos mixtos.","Collega piste isolate, strade rurali e grandi spazi. Queste guide ti aiutano a scegliere e pianificare avventure gravel su fondi misti.","Verbinde abgelegene Pisten, Landstraßen und weite Landschaften. Diese Guides helfen dir, Gravel-Abenteuer auf gemischten Untergründen zu planen."],
 "Road cycling":["From scenic mountain passes to the open roads of southern Morocco, explore guided road rides and choose climbs and distances that suit you.","Des cols panoramiques aux routes du sud marocain, explorez les sorties guidées sur route et choisissez les ascensions et distances qui vous conviennent.","Desde puertos panorámicos hasta las carreteras del sur de Marruecos, explora rutas guiadas y elige subidas y distancias adecuadas.","Dai passi panoramici alle strade del sud del Marocco, esplora i tour guidati su strada e scegli salite e distanze adatte a te.","Von aussichtsreichen Pässen bis zu den Straßen Südmarokkos: Entdecke geführte Rennradtouren und wähle passende Anstiege und Distanzen."],
 "Cycling holidays":["Compare Morocco’s cycling experiences across disciplines and seasons, with guidance on choosing an itinerary, a region and preferred travel dates.","Comparez les expériences cyclistes au Maroc selon les pratiques et les saisons, avec des conseils pour choisir votre itinéraire, votre région et vos dates.","Compara experiencias ciclistas en Marruecos según modalidad y temporada, con consejos para elegir itinerario, región y fechas.","Confronta le esperienze ciclistiche in Marocco per disciplina e stagione, con consigli per scegliere itinerario, regione e date.","Vergleiche Marokkos Raderlebnisse nach Disziplin und Reisezeit, mit Tipps zur Wahl von Route, Region und Reisedaten."],
 "Destinations":["Get to know the mountain villages and riding areas that make Morocco special, with local insights into terrain and regional cycling journeys.","Découvrez les villages et régions de montagne qui font la richesse du Maroc, avec des conseils locaux sur le terrain et les circuits à vélo.","Conoce los pueblos y zonas de montaña que hacen especial a Marruecos, con consejos locales sobre terrenos y viajes en bicicleta.","Conosci i villaggi e le regioni montane che rendono speciale il Marocco, con consigli locali su terreni e viaggi in bici.","Lerne die Bergdörfer und Regionen kennen, die Marokko besonders machen, mit lokalen Einblicken in Gelände und regionale Radreisen."]
};
const guideLabels:Copy=["In this guide","Dans ce guide","En esta guía","In questa guida","In diesem Guide"];
export function guideCardDescription(locale:string,path:string,fallback:string){return cards[path]?.[languageIndex[locale]??0]||fallback;}
export function guideTopicDescription(locale:string,topic:string){return topics[topic]?.[languageIndex[locale]??0]||"";}
export function guideChapterLabel(locale:string){return guideLabels[languageIndex[locale]??0];}
