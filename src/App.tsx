import { useState, useEffect } from 'react';
import { Wine, Calendar, Award, MapPin, Phone, Mail, ChevronDown, Users, Star, ChevronLeft, ChevronRight, X } from 'lucide-react';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    setIsVisible(true);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappNumber = "33612345678";
  const handleWhatsAppReservation = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=Bonjour, je souhaite réserver une dégustation`, '_blank');
  };

  const wines = [
    {
      name: "Château Margaux 2015",
      region: "Bordeaux",
      type: "Rouge",
      price: "450€",
      description: "Un grand cru d'exception aux arômes subtils",
      year: "2015"
    },
    {
      name: "Domaine Leflaive",
      region: "Bourgogne",
      type: "Blanc",
      price: "180€",
      description: "Élégance et finesse en bouche",
      year: "2018"
    },
    {
      name: "Château d'Yquem",
      region: "Sauternes",
      type: "Liquoreux",
      price: "320€",
      description: "Le nectar doré des connaisseurs",
      year: "2014"
    },
    {
      name: "Côte-Rôtie La Landonne",
      region: "Rhône",
      type: "Rouge",
      price: "280€",
      description: "Puissance et raffinement",
      year: "2016"
    },
    {
      name: "Chablis Grand Cru",
      region: "Bourgogne",
      type: "Blanc",
      price: "145€",
      description: "Minéralité et fraîcheur incomparables",
      year: "2019"
    },
    {
      name: "Châteauneuf-du-Pape",
      region: "Rhône",
      type: "Rouge",
      price: "195€",
      description: "Complexité aromatique exceptionnelle",
      year: "2017"
    }
  ];

  const team = [
    {
      name: "Jean-Pierre Dubois",
      role: "Sommelier en Chef",
      description: "40 ans d'expérience dans les plus grands restaurants étoilés",
      specialty: "Grands crus de Bordeaux"
    },
    {
      name: "Marie Laurent",
      role: "Œnologue",
      description: "Diplômée de l'université de Bordeaux, experte en terroirs",
      specialty: "Vins biologiques et biodynamiques"
    },
    {
      name: "Thomas Mercier",
      role: "Responsable Cave",
      description: "Gardien de notre collection de 10 000 bouteilles",
      specialty: "Conservation et vieillissement"
    },
    {
      name: "Sophie Martin",
      role: "Conseillère Clientèle",
      description: "Passionnée par l'art de l'accord mets et vins",
      specialty: "Service personnalisé"
    }
  ];

  const galleryImages = [
    {
      title: "Notre Cave Prestigieuse",
      description: "Plus de 10 000 bouteilles dans des conditions optimales"
    },
    {
      title: "Salle de Dégustation",
      description: "Un espace élégant pour vos dégustations privées"
    },
    {
      title: "Collection Rare",
      description: "Des millésimes d'exception soigneusement sélectionnés"
    },
    {
      title: "Espace Réception",
      description: "Accueil chaleureux dans un cadre raffiné"
    },
    {
      title: "Vignobles Partenaires",
      description: "Nos domaines viticoles de confiance"
    },
    {
      title: "Événements Privés",
      description: "Organisez vos soirées dégustation exclusives"
    }
  ];

  const nextGalleryImage = () => {
    setCurrentGalleryIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevGalleryImage = () => {
    setCurrentGalleryIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50/30 to-stone-50 overflow-x-hidden">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Wine className="w-8 h-8 text-amber-700" strokeWidth={1.5} />
            <span className="text-xl font-light text-stone-800">Vignoble d'Excellence</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-stone-600 hover:text-amber-800 transition-colors duration-300">Notre Histoire</a>
            <a href="#collection" className="text-stone-600 hover:text-amber-800 transition-colors duration-300">Collection</a>
            <a href="#gallery" className="text-stone-600 hover:text-amber-800 transition-colors duration-300">Galerie</a>
            <a href="#team" className="text-stone-600 hover:text-amber-800 transition-colors duration-300">Notre Équipe</a>
            <button
              onClick={handleWhatsAppReservation}
              className="px-6 py-2 bg-amber-800 text-white rounded-full hover:bg-amber-900 transition-all duration-300 hover:scale-105"
            >
              Réserver
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            background: 'linear-gradient(135deg, rgba(120, 80, 60, 0.05) 0%, rgba(180, 140, 100, 0.08) 100%)'
          }}
        />

        <div className="absolute top-20 right-20 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl animate-pulse"
             style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-rose-200/20 rounded-full blur-3xl animate-pulse"
             style={{ animationDuration: '6s', animationDelay: '1s' }} />

        <div className={`relative z-10 text-center px-6 transition-all duration-1500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-3 mb-6 animate-fade-in">
            <Wine className="w-12 h-12 text-amber-700" strokeWidth={1.5} />
          </div>
          <h1 className="text-7xl md:text-8xl font-light text-stone-800 mb-6 tracking-tight">
            Vignoble d'<span className="font-serif italic text-amber-800">Excellence</span>
          </h1>
          <p className="text-xl md:text-2xl text-stone-600 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
            Une sélection raffinée de vins d'exception pour les palais les plus exigeants
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={handleWhatsAppReservation}
              className="group px-8 py-4 bg-amber-800 text-white rounded-full hover:bg-amber-900 transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-3"
            >
              <Phone className="w-5 h-5" />
              Réserver une dégustation
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
            <button
              onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border-2 border-stone-300 text-stone-700 rounded-full hover:border-amber-800 hover:text-amber-800 transition-all duration-300 hover:scale-105"
            >
              Découvrir la collection
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-stone-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-amber-100 rounded-full text-amber-800 text-sm font-medium mb-4">
                Notre Histoire
              </div>
              <h2 className="text-5xl md:text-6xl font-light text-stone-800 leading-tight">
                L'art de la <span className="font-serif italic text-amber-800">vinification</span>
              </h2>
              <p className="text-lg text-stone-600 leading-relaxed">
                Depuis trois générations, notre passion pour le vin nous guide dans la sélection
                des plus grands crus. Chaque bouteille raconte une histoire, celle d'un terroir,
                d'un vigneron et d'un savoir-faire ancestral.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed">
                Nous parcourons les vignobles les plus prestigieux pour vous offrir une collection
                exclusive de vins d'exception, soigneusement choisis pour leur qualité incomparable.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <Award className="w-12 h-12 text-amber-700 mb-4" strokeWidth={1.5} />
                <h3 className="text-4xl font-light text-stone-800 mb-2">500+</h3>
                <p className="text-stone-600">Références premium</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 mt-8">
                <Wine className="w-12 h-12 text-amber-700 mb-4" strokeWidth={1.5} />
                <h3 className="text-4xl font-light text-stone-800 mb-2">30+</h3>
                <p className="text-stone-600">Domaines partenaires</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <MapPin className="w-12 h-12 text-amber-700 mb-4" strokeWidth={1.5} />
                <h3 className="text-4xl font-light text-stone-800 mb-2">15</h3>
                <p className="text-stone-600">Régions viticoles</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 mt-8">
                <Calendar className="w-12 h-12 text-amber-700 mb-4" strokeWidth={1.5} />
                <h3 className="text-4xl font-light text-stone-800 mb-2">75</h3>
                <p className="text-stone-600">Années d'expertise</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wine Collection */}
      <section id="collection" className="py-32 px-6 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-amber-100 rounded-full text-amber-800 text-sm font-medium mb-4">
              Notre Sélection
            </div>
            <h2 className="text-5xl md:text-6xl font-light text-stone-800 mb-6">
              Collection <span className="font-serif italic text-amber-800">Prestige</span>
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Des vins d'exception soigneusement sélectionnés auprès des meilleurs vignobles
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wines.map((wine, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
              >
                <div className="h-48 bg-gradient-to-br from-amber-100 to-stone-100 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-200/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Wine className="w-20 h-20 text-amber-700 relative z-10" strokeWidth={1} />
                </div>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
                      {wine.type}
                    </span>
                    <span className="inline-block px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-xs font-medium">
                      {wine.year}
                    </span>
                  </div>
                  <h3 className="text-2xl font-light text-stone-800">{wine.name}</h3>
                  <p className="text-stone-500 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {wine.region}
                  </p>
                  <p className="text-stone-600 text-sm leading-relaxed">{wine.description}</p>
                  <div className="pt-4 flex items-center justify-between">
                    <span className="text-2xl font-light text-amber-800">{wine.price}</span>
                    <button
                      onClick={handleWhatsAppReservation}
                      className="text-stone-600 hover:text-amber-800 transition-colors duration-300 font-medium"
                    >
                      Commander →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-amber-100 rounded-full text-amber-800 text-sm font-medium mb-4">
              Découvrez Nos Espaces
            </div>
            <h2 className="text-5xl md:text-6xl font-light text-stone-800 mb-6">
              Notre <span className="font-serif italic text-amber-800">Galerie</span>
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Plongez dans l'univers raffiné de notre cave et de nos espaces de dégustation
            </p>
          </div>

          <div className="relative">
            <div className="relative h-[600px] bg-gradient-to-br from-amber-100 to-stone-100 rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-12">
                  <div className="w-32 h-32 mx-auto mb-8 bg-white/50 rounded-full flex items-center justify-center">
                    <Wine className="w-16 h-16 text-amber-700" strokeWidth={1} />
                  </div>
                  <h3 className="text-4xl font-light text-stone-800 mb-4">
                    {galleryImages[currentGalleryIndex].title}
                  </h3>
                  <p className="text-xl text-stone-600">
                    {galleryImages[currentGalleryIndex].description}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={prevGalleryImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-amber-50 transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6 text-stone-700" />
            </button>
            <button
              onClick={nextGalleryImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-amber-50 transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-6 h-6 text-stone-700" />
            </button>

            <div className="flex justify-center gap-2 mt-8">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentGalleryIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentGalleryIndex ? 'bg-amber-800 w-8' : 'bg-stone-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                onClick={() => setSelectedImage(index)}
                className="h-64 bg-gradient-to-br from-stone-100 to-amber-100 rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-500 shadow-lg hover:shadow-2xl flex items-center justify-center"
              >
                <Wine className="w-16 h-16 text-amber-700/50" strokeWidth={1} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-32 px-6 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-amber-100 rounded-full text-amber-800 text-sm font-medium mb-4">
              Rencontrez Notre Équipe
            </div>
            <h2 className="text-5xl md:text-6xl font-light text-stone-800 mb-6">
              Des Experts à Votre <span className="font-serif italic text-amber-800">Service</span>
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Une équipe passionnée et qualifiée pour vous accompagner dans votre découverte
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
              >
                <div className="h-48 bg-gradient-to-br from-amber-100 to-stone-100 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-200/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Users className="w-20 h-20 text-amber-700 relative z-10" strokeWidth={1} />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-light text-stone-800">{member.name}</h3>
                  <p className="text-amber-700 font-medium">{member.role}</p>
                  <p className="text-stone-600 text-sm leading-relaxed">{member.description}</p>
                  <div className="pt-4 border-t border-stone-100">
                    <p className="text-xs text-stone-500 uppercase tracking-wide">Spécialité</p>
                    <p className="text-stone-700 font-medium mt-1">{member.specialty}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-amber-100 rounded-full text-amber-800 text-sm font-medium mb-4">
              Témoignages
            </div>
            <h2 className="text-5xl md:text-6xl font-light text-stone-800 mb-6">
              Ils Nous Font <span className="font-serif italic text-amber-800">Confiance</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Pierre Durand",
                role: "Chef Étoilé",
                text: "Une sélection exceptionnelle et un service irréprochable. Le conseil personnalisé fait toute la différence."
              },
              {
                name: "Isabelle Moreau",
                role: "Collectionneuse",
                text: "Des millésimes rares et une expertise incomparable. Je recommande vivement cette maison."
              },
              {
                name: "Laurent Petit",
                role: "Amateur Passionné",
                text: "L'équipe prend le temps d'expliquer et de partager sa passion. Une véritable expérience."
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                  ))}
                </div>
                <p className="text-stone-600 leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-medium text-stone-800">{testimonial.name}</p>
                  <p className="text-sm text-stone-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900 to-stone-900 opacity-95" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-500/20 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-light text-white mb-6">
            Prêt pour une <span className="font-serif italic text-amber-300">expérience unique</span> ?
          </h2>
          <p className="text-xl text-amber-100 mb-12 leading-relaxed">
            Réservez dès maintenant votre dégustation privée et laissez-vous guider
            à travers nos plus belles sélections
          </p>
          <button
            onClick={handleWhatsAppReservation}
            className="group px-10 py-5 bg-white text-stone-900 rounded-full hover:bg-amber-50 transition-all duration-300 hover:scale-105 hover:shadow-2xl text-lg font-medium flex items-center gap-3 mx-auto"
          >
            <Phone className="w-6 h-6" />
            Réserver sur WhatsApp
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-300 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Wine className="w-8 h-8 text-amber-500" strokeWidth={1.5} />
                <span className="text-xl font-light text-white">Vignoble d'Excellence</span>
              </div>
              <p className="text-stone-400 leading-relaxed">
                Votre partenaire de confiance pour découvrir les plus grands crus
              </p>
            </div>
            <div>
              <h4 className="text-white text-lg mb-4 font-light">Contact</h4>
              <div className="space-y-3">
                <p className="flex items-center gap-3 text-stone-400">
                  <Phone className="w-5 h-5" />
                  +33 6 12 34 56 78
                </p>
                <p className="flex items-center gap-3 text-stone-400">
                  <Mail className="w-5 h-5" />
                  contact@vignoble-excellence.fr
                </p>
                <p className="flex items-center gap-3 text-stone-400">
                  <MapPin className="w-5 h-5" />
                  Paris, France
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-white text-lg mb-4 font-light">Horaires</h4>
              <div className="space-y-2 text-stone-400">
                <p>Lundi - Vendredi: 9h - 19h</p>
                <p>Samedi: 10h - 18h</p>
                <p>Dimanche: Sur rendez-vous</p>
              </div>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-8 text-center text-stone-500">
            <p>© 2025 Vignoble d'Excellence. Tous droits réservés.</p>
          </div>
        </div>
      </footer>

      {/* Image Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <div className="max-w-5xl w-full h-[80vh] bg-gradient-to-br from-amber-100 to-stone-100 rounded-3xl flex items-center justify-center">
            <Wine className="w-32 h-32 text-amber-700/50" strokeWidth={1} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
