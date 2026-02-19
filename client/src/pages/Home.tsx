import React from "react";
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
        src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663255828755/yjsrItWvwpSMSvvv.webp",
      },
      {
        label: "Implantation finale",
        src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663255828755/nGrvOGTqsdVTcBfi.png",
      },
    ],
    details:
      "Transformation d'une cuisine basique en espace moderne et fonctionnel. Façades gris foncé, plan de travail en bois clair. Équipée d'un évier, plaque de cuisson, four encastré, et espace de tri des déchets et composteur électrique, avec cellier - buanderie attenante.",
  },
  {
    id: "sdb",
    title: "Salle de Bain Principale & Sauna",
    description:
      "Salle de bain transformée en espace bien-être avec sauna et douche à l'italienne.",
    images: [
      {
        label: "État initial",
        src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663255828755/jTOrsiirydhqQUYO.webp",
      },
      {
        label: "Implantation finale",
        src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663255828755/xHxVNNFdjFFFBVxd.png",
      },
    ],
    details:
      "Sauna en bois clair avec douche à l'italienne. Ambiance épurée et relaxante pour une véritable expérience spa.",
  },
  {
    id: "sport",
    title: "Salle de Sport",
    description:
      "Salle de sport équipée pour l'entraînement et le bien-être.",
    images: [
      {
        label: "État initial",
        src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663255828755/zMTVutmeoUTRvhnS.webp",
      },
      {
        label: "Implantation finale",
        src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663255828755/LqzhUvqUZmHNfvCz.png",
      },
    ],
    details:
      "Transformation d'un espace vide en salle de sport complète. Rack de musculation, banc, haltères, vélo d'appartement. Sol en bois clair, bien éclairé par grandes fenêtres et vue sur la terrasse.",
  },
  {
    id: "buanderie",
    title: "Buanderie & Cellier",
    description:
      "Espace de buanderie et cellier optimisé pour le stockage et le nettoyage.",
    images: [
      {
        label: "État initial",
        src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663255828755/mNdvFKpzBIoLVHTu.webp",
      },
      {
        label: "Implantation finale",
        src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663255828755/xHxVNNFdjFFFBVxd.png",
      },
    ],
    details:
      "Transformation d'une buanderie basique en espace optimisé. Machines à laver/sécher et réfrigérateur-congélateur placés en perpendiculaire d'un linéaire d'étagères pour le stockage. Espace fonctionnel et bien organisé.",
  },
];

interface SliderState {
  [key: string]: number;
}

interface DraggingState {
  [key: string]: boolean;
}

export default function Home() {
  const [expandedRoom, setExpandedRoom] = React.useState<string | null>("salon");
  const [sliderPositions, setSliderPositions] = React.useState<SliderState>({
    salon: 50,
    cuisine: 50,
    sdb: 50,
    sport: 50,
    buanderie: 50,
  });
  const [dragging, setDragging] = React.useState<DraggingState>({
    salon: false,
    cuisine: false,
    sdb: false,
    sport: false,
    buanderie: false,
  });

  const handleMouseDown = (roomId: string) => {
    setDragging((prev) => ({ ...prev, [roomId]: true }));
  };

  const handleMouseUp = () => {
    setDragging((prev) => ({
      ...prev,
      salon: false,
      cuisine: false,
      sdb: false,
      sport: false,
      buanderie: false,
    }));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, roomId: string) => {
    if (!dragging[roomId]) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPositions((prev) => ({ ...prev, [roomId]: percentage }));
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>, roomId: string) => {
    if (!dragging[roomId]) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPositions((prev) => ({ ...prev, [roomId]: percentage }));
  };

  React.useEffect(() => {
    window.addEventListener("mouseup", handleMouseUp);
    return () => window.removeEventListener("mouseup", handleMouseUp);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <h1 className="text-2xl font-bold text-foreground">
            Coliving écoresponsable
          </h1>
          <div className="text-sm text-muted-foreground">
            Présentation Interactive
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container max-w-4xl">
            <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-8 leading-tight">
              Un coliving écoresponsable & cosy, au Mans
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12">
              Bienvenue dans un coliving où l'écologie rencontre la convivialité. Un espace pensé pour ceux qui cherchent plus qu'un logement : une communauté, une philosophie de vie, un engagement envers demain. Découvrez comment nous avons transformé chaque recoin en un havre de bien-être, où la technologie durable et l'authenticité cohabitent naturellement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Découvrir
              </button>
              <button className="px-8 py-4 border border-border text-foreground rounded-lg font-semibold hover:bg-secondary/50 transition-colors">
                Project Chambres
              </button>
            </div>
          </div>
        </section>

        {/* Rooms Section */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">
              Les Espaces
            </h2>

            <div className="space-y-6">
              {rooms.map((room) => (
                <div
                  key={room.id}
                  className="border border-border rounded-lg overflow-hidden bg-background hover:shadow-lg transition-shadow"
                >
                  <button
                    onClick={() =>
                      setExpandedRoom(
                        expandedRoom === room.id ? null : room.id
                      )
                    }
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
                  >
                    <div className="text-left">
                      <h3 className="text-2xl font-bold text-foreground">
                        {room.title}
                      </h3>
                      <p className="text-muted-foreground mt-1">
                        {room.description}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-muted-foreground transition-transform ${
                        expandedRoom === room.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expandedRoom === room.id && (
                    <div className="px-6 py-8 border-t border-border space-y-6">
                      {/* Image Comparison Slider */}
                      <div
                        className="relative w-full h-96 rounded-lg overflow-hidden bg-muted select-none"
                        onMouseMove={(e) => dragging[room.id] && handleMouseMove(e, room.id)}
                        onTouchMove={(e) => dragging[room.id] && handleTouchMove(e, room.id)}
                        onMouseUp={handleMouseUp}
                        onTouchEnd={handleMouseUp}
                        style={{ cursor: dragging[room.id] ? "col-resize" : "default" }}
                      >
                        <img
                          // Base image = right side (Implantation finale)
                          src={room.images[1].src}
                          alt={room.images[1].label}
                          className="absolute inset-0 w-full h-full object-cover"
                          style={{
                            width: '100%',
                            height: '100%',
                          }}
                        />
                        {/* Left label - Top */}
                        <div className="absolute left-0 top-0 right-1/2 bg-gradient-to-b from-black/30 to-transparent flex items-start p-4 pointer-events-none z-20">
                          <span className="text-white font-semibold text-lg">
                            {room.images[0].label}
                          </span>
                        </div>
                        {/* Right label - Top */}
                        <div className="absolute right-0 top-0 left-1/2 bg-gradient-to-b from-black/30 to-transparent flex items-start justify-end p-4 pointer-events-none z-20">
                          <span className="text-white font-semibold text-lg">
                            {room.images[1].label}
                          </span>
                        </div>

                        {/* Slider Overlay */}
                        <div
                          className="absolute inset-0 overflow-hidden"
                          style={{
                            left: 0,
                            width: `${sliderPositions[room.id]}%`,
                          }}
                        >
                          <img
                            // Overlay image = left side (État initial)
                            src={room.images[0].src}
                            alt={room.images[0].label}
                            className="absolute inset-0 w-full h-full object-cover"
                            style={{
                              left: 0,
                              width: '100%',
                              height: '100%',
                            }}
                          />
                        </div>

                        {/* Slider Handle + Indicator */}
                        <div
                          className="absolute top-1/2 -translate-y-1/2 flex items-center gap-1 cursor-grab active:cursor-grabbing"
                          style={{
                            left: `${sliderPositions[room.id]}%`,
                            transform: "translate(-50%, -50%)",
                          }}
                          onMouseDown={() => handleMouseDown(room.id)}
                          onTouchStart={() => handleMouseDown(room.id)}
                        >
                          {/* Slider line */}
                          <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-white/80 hover:bg-white transition-colors" />
                          {/* Chevrons */}
                          <span className="text-white drop-shadow-lg text-sm font-semibold relative z-10">◀</span>
                          <span className="text-white drop-shadow-lg text-sm font-semibold relative z-10">▶</span>
                        </div>
                      </div>

                      {/* Details */}
                      {room.details && (
                        <p className="text-muted-foreground text-lg leading-relaxed">
                          {room.details}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Chambres Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
              Suites tout confort
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl">
              Chaque chambre sera transformée en petite suite tout confort avec mobilier escamotable. Destinées aux étudiants, digital nomads, jeunes travailleurs, et autres résidents en quête de vie communautaire responsable.
            </p>
            <div className="bg-secondary/50 border border-border rounded-lg p-6 mb-8">
              <p className="text-muted-foreground italic mb-4">
                Découvrez le concept Ori Living : mobilier escamotable et dressing caché pour optimiser l'espace.
              </p>
              <div className="relative w-full rounded-lg overflow-hidden" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src="https://player.vimeo.com/video/1134768462"
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
            <p className="text-muted-foreground">
              Les visuels d'implantation détaillés pour les chambres sont en cours de développement.
            </p>
          </div>
        </section>

        {/* Avantages du Coliving */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12">
              Avantages du Coliving
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Nettoyage */}
              <div className="bg-background rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  🧹 Nettoyage des Parties Communes
                </h3>
                <p className="text-muted-foreground">
                  Service de ménage professionnel pour les espaces partagés. Vous profitez d'un environnement toujours propre et bien entretenu.
                </p>
              </div>

              {/* Loyer */}
              <div className="bg-background rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  💰 Loyer Tout Inclus
                </h3>
                <p className="text-muted-foreground mb-4">
                  <strong>610€ / mois</strong> incluant eau, électricité, internet, chauffage et nettoyage des parties communes.
                </p>
                <p className="text-muted-foreground text-sm">
                  Aucun frais caché, budget transparent et prévisible.
                </p>
              </div>

              {/* Écologie */}
              <div className="bg-background rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  🌱 Équipements Écologiques
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Logement quasi autosuffisant en eau et électricité avec :
                </p>
                <ul className="text-muted-foreground text-sm space-y-2">
                  <li>• Équipements A++ et panneaux solaires</li>
                  <li>• Générateur atmosphérique d'eau</li>
                  <li>• Récupérateur d'eau de pluie</li>
                  <li>• Douche cyclique (70% d'économie)</li>
                  <li>• Composteur électrique</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Écoresponsabilité & Autosuffisance */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container">
            <div className="max-w-3xl mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Écoresponsabilité & Autosuffisance
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Au cœur de ce projet réside une philosophie simple mais profonde : concilier le confort moderne avec la responsabilité environnementale. Nous avons conçu chaque détail pour maximiser l'autosuffisance énergétique et hydrique, transformant ce coliving en un modèle de vie durable et conscient.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {/* Panneaux Solaires */}
              <div className="space-y-4">
                <div className="w-full h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-5xl mb-2">☀️</p>
                    <p className="font-bold text-lg">Panneaux Solaires</p>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Énergie Solaire
                </h3>
                <p className="text-muted-foreground">
                  Panneaux solaires haute performance générant une électricité propre et renouvelable. Completés par des appareils électroménagers classe A++ pour une consommation énergétique minimale.
                </p>
              </div>

              {/* Générateur Atmosphérique & Récupération d'Eau */}
              <div className="space-y-4">
                <div className="w-full h-64 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-5xl mb-2">💧</p>
                    <p className="font-bold text-lg">Générateur d'Eau</p>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Autosuffisance Hydrique
                </h3>
                <p className="text-muted-foreground">
                  Générateur atmosphérique d'eau, récupérateur d'eau de pluie connecté aux toilettes et machine à laver. Douche cyclique et pommeaux avec mousseurs pour réduire le débit jusqu'à 70%.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Douche Cyclique */}
              <div className="space-y-4">
                <img
                  src="/images/douche-cyclique.jpg"
                  alt="Douche cyclique"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <h3 className="text-2xl font-bold text-foreground">
                  Douche Cyclique
                </h3>
                <p className="text-muted-foreground">
                  Technologie française innovante réduisant la consommation d'eau et d'énergie de 70%. Confort préservé, impact environnemental divisé par trois.
                </p>
              </div>

              {/* Gestion des Déchets */}
              <div className="space-y-4">
                <div className="w-full h-64 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-5xl mb-2">♻️</p>
                    <p className="font-bold text-lg">Gestion Durable</p>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Composteur Électrique
                </h3>
                <p className="text-muted-foreground">
                  Composteur électrique en cuisine pour transformer les déchets organiques en engrais naturel. Espace de tri sélectif pour une gestion responsable des résidus.
                </p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-background rounded-lg border border-border">
              <p className="text-lg text-muted-foreground leading-relaxed">
                <strong>Le résultat :</strong> Un coliving quasi autosuffisant en eau et électricité, où chaque résident contribue naturellement à un mode de vie plus responsable. Pas de compromis sur le confort, mais une conscience claire que chaque geste compte pour demain.
              </p>
            </div>
          </div>
        </section>

        {/* Idéalement Placé */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <div className="max-w-3xl mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Idéalement Placé
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                À moins de 10 minutes de la gare TGV du Mans, à proximité des universités et écoles d'ingénieurs, et entouré de parcs et jardins naturels. Un emplacement stratégique pour les étudiants, digital nomads et jeunes travailleurs.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                <strong>Accès aux études supérieures :</strong> Le coliving est situé à proximité immédiate des principaux établissements d'enseignement supérieur du Mans (Université du Maine, écoles d'ingénieurs, instituts de formation). <strong>Transports :</strong> À seulement 5 minutes à pied du T1 (tramway), offrant une connexion directe vers le centre-ville et les zones d'études, de travail et de loisirs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Lac des Sablons */}
              <div className="group relative overflow-hidden rounded-lg">
                <img
                  src="/images/lac-sablons.webp"
                  alt="Lac des Sablons"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <h3 className="text-white font-bold text-lg">
                    Lac des Sablons
                  </h3>
                </div>
              </div>

              {/* Parc du Mans */}
              <div className="group relative overflow-hidden rounded-lg">
                <img
                  src="/images/parc-mans.webp"
                  alt="Parc du Mans"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <h3 className="text-white font-bold text-lg">Parc du Mans</h3>
                </div>
              </div>

              {/* Gare TGV */}
              <div className="group relative overflow-hidden rounded-lg">
                <img
                  src="/images/gare-tgv-mans.jpg"
                  alt="Gare TGV du Mans"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <h3 className="text-white font-bold text-lg">
                    Gare TGV du Mans
                  </h3>
                </div>
              </div>

              {/* Lycée du Mans Sud */}
              <div className="group relative overflow-hidden rounded-lg">
                <img
                  src="/images/lycee-mans-sud.jpg"
                  alt="Lycée du Mans Sud"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <h3 className="text-white font-bold text-lg">
                    Lycée du Mans Sud
                  </h3>
                </div>
              </div>

              {/* Universités */}
              <div className="group relative overflow-hidden rounded-lg">
                <img
                  src="/images/universite-mans.jpg"
                  alt="Université du Mans"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <h3 className="text-white font-bold text-lg">
                    Université du Mans
                  </h3>
                </div>
              </div>

              {/* Parc des Prairies de Funay */}
              <div className="group relative overflow-hidden rounded-lg">
                <div className="w-full h-64 bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-5xl mb-2">🌳</p>
                    <p className="font-bold text-lg">Parc des Prairies</p>
                    <p className="text-sm">de Funay</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary/30 border-t border-border py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Projet */}
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">Projet</h3>
              <p className="text-muted-foreground">
                Présentation interactive de ce projet immobilier innovant, avec implantations détaillées et comparaisons avant/après.
              </p>
            </div>

            {/* Innovations */}
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">
                Innovations
              </h3>
              <ul className="text-muted-foreground space-y-2">
                <li>Salon et Salle à Manger</li>
                <li>Cuisine</li>
                <li>Salle de Bain & Sauna</li>
                <li>Salle de Sport</li>
                <li>Suites tout confort</li>
                <li>Buanderie & Cellier</li>
              </ul>
            </div>

            {/* Engagement */}
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">
                Engagement
              </h3>
              <ul className="text-muted-foreground space-y-2">
                <li>Écoresponsabilité</li>
                <li>Autosuffisance énergétique</li>
                <li>Autosuffisance hydrique</li>
                <li>Confort & Bien-être</li>
                <li>Communauté responsable</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <p className="text-center text-muted-foreground text-sm">
              © 2025 Coliving Écoresponsable au Mans. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}


