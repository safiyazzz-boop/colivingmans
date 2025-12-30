import { useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Design Philosophy: Scandinavian Minimalism
 * - Clean lines, ample whitespace, purposeful typography
 * - Warm wood tones and sage green accents
 * - Subtle animations and hover effects
 * - Asymmetric layouts with generous spacing
 */

interface Room {
  id: string;
  title: string;
  description: string;
  images: { label: string; src: string }[];
  details?: string;
}

const rooms: Room[] = [
  {
    id: "salon",
    title: "Salon et Salle à Manger",
    description:
      "Espace de vie lumineux combinant salon et salle à manger, conçu pour accueillir famille et amis.",
    images: [
      {
        label: "État initial",
        src: "/images/SALON-avant-99K.webp",
      },
      {
        label: "Implantation finale",
        src: "/images/SALON-apres.jpg",
      },
    ],
    details:
      "Transformation d'un salon vide avec murs beige en un espace lumineux et fonctionnel. Grand canapé d'angle en vert sage, table basse design, espace salle à manger pour 8 personnes. Ambiance moderne avec touches de bois clair et couleurs douces.",
  },
  {
    id: "cuisine",
    title: "Cuisine",
    description:
      "Cuisine fonctionnelle et esthétique intégrant des équipements modernes.",
    images: [
      {
        label: "État initial",
        src: "/images/CUIS-avant.webp",
      },
      {
        label: "Aménagement final",
        src: "/images/CUIS-apres.webp",
      },
    ],
    details:
      "Transformation d'une cuisine basique en espace moderne et fonctionnel. Façades gris foncé, plan de travail en bois clair. Équipée d'un évier, plaque de cuisson, four encastré, et espace pour générateur d'eau atmosphérique.",
  },
  {
    id: "sdb",
    title: "Salle de Bain Principale & Sauna",
    description:
      "Transformation d'une salle de bain classique en espace bien-être avec sauna et douche.",
    images: [
      {
        label: "État initial",
        src: "/images/SDB - salle de bain principale.webp",
      },
      {
        label: "Sauna et douche",
        src: "/images/SDB- implantation salle de bain transformée en sauna.png",
      },
    ],
    details:
      "Sauna en bois clair avec douche à l'italienne. Ambiance épurée et relaxante pour une véritable expérience spa.",
  },
  {
    id: "sport",
    title: "Salle de Sport",
    description:
      "Espace dédié à l'activité physique avec équipements complets et lumière naturelle.",
    images: [
      {
        label: "État initial",
        src: "/images/SPORT-avant.webp",
      },
      {
        label: "Implantation finale",
        src: "/images/SPORT-apres.png",
      },
    ],
    details:
      "Transformation d'un espace vide en salle de sport complète. Rack de musculation, banc, haltères, vélo d'appartement. Sol en bois clair, bien éclairé par grandes fenêtres et vue sur la terrasse.",
  },
  {
    id: "terrasse",
    title: "Balcon Terrasse & Autonomie Énergétique",
    description:
      "Espace optimisé pour l'autonomie énergétique avec panneaux solaires et production d'eau.",
    images: [
      {
        label: "Implantation panneaux solaires",
        src: "/images/SALON - Implantation panneaux solaires.png",
      },
      {
        label: "Vue terrasse",
        src: "/images/vue terrasse.webp",
      },
    ],
    details:
      "Panneaux solaires dissimulés derrière jardinière végétalisée. Générateur atmosphérique d'eau pour autonomie hydrique. Esthétique agréable et fonctionnelle.",
  },
];

const BeforeAfterSlider = ({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const newPosition = ((e.clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, newPosition)));
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-lg bg-gray-200 cursor-col-resize"
      onMouseMove={handleMouseMove}
      style={{ aspectRatio: "16/9" }}
    >
      {/* Before Image */}
      <img
        src={beforeSrc}
        alt={beforeLabel}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* After Image */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={afterSrc}
          alt={afterLabel}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: `calc(100% / ${sliderPosition} * 100)` }}
        />
      </div>

      {/* Slider Handle */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-primary hover:w-2 transition-all"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground rounded-full p-2 shadow-lg">
          <ChevronDown className="w-4 h-4 rotate-90" />
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-black/30 text-white px-3 py-1 rounded text-sm font-medium">
        {beforeLabel}
      </div>
      <div className="absolute top-4 right-4 bg-black/30 text-white px-3 py-1 rounded text-sm font-medium">
        {afterLabel}
      </div>
    </div>
  );
};

const RoomCard = ({ room }: { room: Room }) => {
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  const hasBeforeAfter =
    room.images.length === 2 &&
    room.images[0].label.toLowerCase().includes("initial");

  return (
    <section className="py-16 md:py-24 border-b border-border last:border-b-0">
      <div className="container">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {room.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {room.description}
          </p>
        </div>

        {/* Images Section */}
        <div className="mb-12">
          {hasBeforeAfter ? (
            <BeforeAfterSlider
              beforeSrc={room.images[0].src}
              afterSrc={room.images[1].src}
              beforeLabel={room.images[0].label}
              afterLabel={room.images[1].label}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {room.images.map((image, idx) => (
                <div
                  key={idx}
                  className="group cursor-pointer relative overflow-hidden rounded-lg bg-gray-100"
                  style={{ aspectRatio: "16/9" }}
                  onClick={() => setExpandedImage(image.src)}
                >
                  <img
                    src={image.src}
                    alt={image.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                      Agrandir
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/40 text-white px-3 py-1 rounded text-sm">
                    {image.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        {room.details && (
          <div className="bg-secondary/30 border border-border rounded-lg p-8 md:p-10">
            <p className="text-base text-foreground leading-relaxed">
              {room.details}
            </p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {expandedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setExpandedImage(null)}
        >
          <img
            src={expandedImage}
            alt="Expanded view"
            className="max-w-4xl max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="container py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">
            Projet Immobilier
          </h1>
          <div className="text-sm text-muted-foreground">
            Présentation Interactive
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-background via-background to-secondary/20">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Votre Appartement Transformé
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Découvrez l'implantation complète de votre projet immobilier,
              avec des comparaisons avant/après et des espaces innovants
              combinant bien-être, autonomie énergétique et fonctionnalité.
            </p>
            <div className="flex gap-4">
              <a
                href="#salon"
                className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:shadow-lg transition-shadow"
              >
                Découvrir
              </a>
              <a
                href="#chambres"
                className="inline-block border border-border text-foreground px-8 py-3 rounded-lg font-medium hover:bg-secondary/50 transition-colors"
              >
                Projet Chambres
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Sections */}
      <main>
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </main>

      {/* Chambres Section */}
      <section
        id="chambres"
        className="py-20 md:py-32 bg-secondary/20 border-t border-border"
      >
        <div className="container">
          <div className="max-w-3xl mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Projet des Chambres
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Transformation ambitieuse en mini-studios autonomes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background border border-border rounded-lg p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Concept
              </h3>
              <p className="text-foreground leading-relaxed mb-4">
                Chaque chambre sera transformée en un petit studio indépendant
                et autonome, maximisant la flexibilité de l'appartement.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Que ce soit pour une utilisation personnelle (suite parentale,
                bureau, chambre d'amis) ou pour un potentiel de location
                indépendant.
              </p>
            </div>

            <div className="bg-background border border-border rounded-lg p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Équipements
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Kitchenette :</strong> Coin cuisine compact avec
                    évier, plaques et rangements
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Salle de Bain :</strong> Salle de bain privative
                    dans chaque mini-studio
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">•</span>
                  <span className="text-foreground">
                    <strong>Autonomie :</strong> Chaque espace totalement
                    indépendant
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 p-8 bg-accent/10 border border-accent/30 rounded-lg">
            <p className="text-foreground leading-relaxed">
              <strong className="text-accent">Note :</strong> Les visuels
              d'implantation pour les chambres sont en cours de développement.
              Vous pourrez affiner le projet en fonction de vos besoins
              spécifiques pour les kitchenettes et salles de bain.
            </p>
          </div>
        </div>
      </section>

      {/* Additional Views */}
      <section className="py-20 md:py-32 border-t border-border">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">
            Vues Complémentaires
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group cursor-pointer relative overflow-hidden rounded-lg bg-gray-100">
              <img
                src="/images/SALON - vue salon - salle de sport.webp"
                alt="Vue salon - salle de sport"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                style={{ aspectRatio: "16/9" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <h3 className="text-white text-lg font-semibold">
                  Salon - Salle de Sport
                </h3>
              </div>
            </div>

            <div className="group cursor-pointer relative overflow-hidden rounded-lg bg-gray-100">
              <img
                src="/images/SPORT - vue salle de sport - balcon : terrasse.webp"
                alt="Vue salle de sport - balcon terrasse"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                style={{ aspectRatio: "16/9" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <h3 className="text-white text-lg font-semibold">
                  Salle de Sport - Balcon/Terrasse
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/30 border-t border-border py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-foreground mb-3">Projet</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Présentation interactive de votre projet immobilier avec
                implantations détaillées et comparaisons avant/après.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-3">Caractéristiques</h3>
              <ul className="text-muted-foreground text-sm space-y-2">
                <li>Salon & Salle à Manger</li>
                <li>Cuisine Moderne</li>
                <li>Salle de Bain & Sauna</li>
                <li>Salle de Sport</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-3">Innovations</h3>
              <ul className="text-muted-foreground text-sm space-y-2">
                <li>Panneaux Solaires</li>
                <li>Générateur d'Eau</li>
                <li>Mini-Studios</li>
                <li>Autonomie Énergétique</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>
              © 2025 Présentation Projet Immobilier. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
