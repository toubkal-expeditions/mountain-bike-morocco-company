export type GuideCollectionLocale = "en" | "fr" | "es" | "it" | "de";

const copy: Record<GuideCollectionLocale, { title: string; paragraphs: [string, string] }> = {
  en: {
    title: "Explore Morocco by bike, with local insight.",
    paragraphs: [
      "From the singletrack of the High Atlas to the quieter roads of southern Morocco, every region offers a different riding experience. Our cycling guides help you explore mountain biking, E-MTB, gravel and road cycling, whether you have a single day or a longer holiday.",
      "Compare terrain, riding levels and regions, discover routes around Marrakech and Imlil, and find practical advice for planning your journey. Our local team can help shape the itinerary, bike choice and support around your experience, preferences and dates."
    ],
  },
  fr: {
    title: "Explorez le Maroc à vélo, avec un regard local.",
    paragraphs: [
      "Des sentiers monotraces du Haut Atlas aux routes tranquilles du sud marocain, chaque région offre une expérience différente. Nos guides cyclistes vous accompagnent dans la découverte du VTT, du VTT électrique, du gravel et du vélo de route, pour une journée ou un séjour plus long.",
      "Comparez les terrains, les niveaux et les régions, découvrez les itinéraires autour de Marrakech et d’Imlil, et retrouvez des conseils pratiques pour préparer votre voyage. Notre équipe locale peut vous aider à adapter l’itinéraire, le choix du vélo et l’assistance à votre expérience, à vos envies et à vos dates."
    ],
  },
  es: {
    title: "Explora Marruecos en bicicleta con una mirada local.",
    paragraphs: [
      "Desde los senderos del Alto Atlas hasta las tranquilas carreteras del sur de Marruecos, cada región ofrece una experiencia diferente. Nuestras guías de ciclismo te ayudan a descubrir el ciclismo de montaña, la bicicleta eléctrica de montaña, el gravel y el ciclismo de carretera, tanto para una jornada como para unas vacaciones más largas.",
      "Compara terrenos, niveles y regiones, descubre rutas alrededor de Marrakech e Imlil y encuentra consejos prácticos para preparar tu viaje. Nuestro equipo local puede ayudarte a adaptar el itinerario, la elección de la bicicleta y la asistencia a tu experiencia, preferencias y fechas."
    ],
  },
  it: {
    title: "Esplora il Marocco in bicicletta, con uno sguardo locale.",
    paragraphs: [
      "Dai singletrack dell’Alto Atlante alle tranquille strade del Marocco meridionale, ogni regione offre un’esperienza diversa. Le nostre guide ciclistiche ti aiutano a scoprire la mountain bike, l’e-MTB, il gravel e il ciclismo su strada, per una sola giornata o per una vacanza più lunga.",
      "Confronta i terreni, i livelli e le regioni, scopri gli itinerari nei dintorni di Marrakech e Imlil e trova consigli pratici per organizzare il viaggio. Il nostro team locale può aiutarti ad adattare l’itinerario, la scelta della bici e l’assistenza alla tua esperienza, alle tue preferenze e alle tue date."
    ],
  },
  de: {
    title: "Marokko mit dem Fahrrad entdecken – mit Ortskenntnis.",
    paragraphs: [
      "Von den Singletrails des Hohen Atlas bis zu den ruhigen Straßen im Süden Marokkos bietet jede Region ein anderes Fahrerlebnis. Unsere Ratgeber helfen dir, Mountainbike-, E-MTB-, Gravel- und Rennradtouren zu entdecken – für einen einzelnen Tag oder einen längeren Urlaub.",
      "Vergleiche Gelände, Schwierigkeitsgrade und Regionen, entdecke Routen rund um Marrakesch und Imlil und finde praktische Tipps für deine Reiseplanung. Unser lokales Team hilft dir, die Route, die Wahl des Fahrrads und die Betreuung auf deine Erfahrung, Wünsche und Reisedaten abzustimmen."
    ],
  },
};

export function GuideCollectionIntroduction({ locale }: { locale: GuideCollectionLocale }) {
  const content = copy[locale];
  return (
    <section className="guide-editorial-intro" aria-labelledby="guide-editorial-heading">
      <div className="wrap guide-editorial-layout">
        <h2 id="guide-editorial-heading">{content.title}</h2>
        <div className="guide-editorial-copy">
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}
