import React, { useState, useEffect } from 'react';
import { GraduationCap, Menu, X, Check, ChevronRight, BookOpen, Award, Users, TrendingUp, Mail, Phone, MapPin } from 'lucide-react';

function App() {  // ← Changement ici
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const achievements = [
    "1er de la CEDEAO - Concours HUAWEI ICT",
    "1er aux examens nationaux depuis 1992",
    "Prix d'excellence GAB School Award 2015",
    "Réseau d'alumni sur 5 continents"
  ];

  const faculties = [
    { 
      name: "Sciences Techniques", 
      fields: ["Systèmes Industriels", "Réseaux & Télécoms", "IA & Robotique", "Énergies Renouvelables"],
      icon: <TrendingUp className="w-8 h-8" />
    },
    { 
      name: "Sciences de Gestion", 
      fields: ["Finance & Audit", "Marketing Digital", "RH & Management", "Transport & Logistique"],
      icon: <Users className="w-8 h-8" />
    },
    { 
      name: "Sciences Juridiques", 
      fields: ["Droit des Affaires", "Relations Internationales", "E-commerce", "Diplomatie"],
      icon: <Award className="w-8 h-8" />
    },
    { 
      name: "Sciences Agronomiques", 
      fields: ["Production Animale", "Agrobusiness", "Biotechnologie", "Cultures Innovantes"],
      icon: <BookOpen className="w-8 h-8" />
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-xl text-gray-900">UATM GASA Formation</h1>
                <p className="text-sm text-gray-500">Le générateur d'avenir</p>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-10">
              <a href="#accueil" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Accueil</a>
              <a href="#filieres" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Filières</a>
              <a href="#apropos" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">À Propos</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Contact</a>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-6 py-4 space-y-3">
              <a href="#accueil" className="block text-gray-700 hover:text-blue-600 font-medium">Accueil</a>
              <a href="#filieres" className="block text-gray-700 hover:text-blue-600 font-medium">Filières</a>
              <a href="#apropos" className="block text-gray-700 hover:text-blue-600 font-medium">À Propos</a>
              <a href="#contact" className="block text-gray-700 hover:text-blue-600 font-medium">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="pt-32 pb-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-block">
                <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold">
                  Notre Différence
                </span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Une formation qui fait{' '}
                <span className="text-blue-600">vraiment la différence</span>
              </h1>

              <div className="space-y-6">
                <p className="text-lg text-gray-600 leading-relaxed">
                  Dans un monde où de nombreux diplômés peinent à trouver leur place, 
                  nous avons fait un choix radical : confier chaque enseignement à des 
                  professionnels qui exercent activement dans leur domaine.
                </p>
                
                <p className="text-lg text-gray-600 leading-relaxed">
                  Le résultat ? Nos étudiants acquièrent des compétences directement 
                  alignées avec les besoins réels du marché, enseignées par ceux qui 
                  connaissent les défis du terrain.
                </p>
              </div>

              {/* Achievements List */}
              <div className="space-y-4 pt-4">
                {achievements.map((achievement, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center mt-0.5">
                      <Check className="w-4 h-4 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-gray-800 font-medium">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image with Overlay */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" 
                  alt="Formation UATM GASA"
                  className="w-full h-[600px] object-cover"
                />
                {/* Overlay Card */}
                <div className="absolute bottom-8 left-8 right-8 bg-amber-400 rounded-2xl p-8 shadow-xl">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Formation Pratique
                  </h3>
                  <p className="text-gray-800">
                    Certifications HUAWEI, projets réels, stages en entreprise
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">33+</div>
              <div className="text-blue-100">ans d'excellence</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">2000+</div>
              <div className="text-blue-100">étudiants actifs</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">23</div>
              <div className="text-blue-100">filières agréées</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">14</div>
              <div className="text-blue-100">nationalités</div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculties Section */}
      <section id="filieres" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Nos Filières
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              23 filières agréées dans 4 grands domaines. Toutes enseignées par des professionnels actifs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {faculties.map((faculty, idx) => (
              <div 
                key={idx} 
                className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-blue-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="text-blue-600">
                    {faculty.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {faculty.name}
                  </h3>
                </div>
                
                <ul className="space-y-3">
                  {faculty.fields.map((field, i) => (
                    <li key={i} className="flex items-start">
                      <ChevronRight className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{field}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  En savoir plus
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="apropos" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80" 
                alt="Campus UATM GASA"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                UATM GASA Formation
              </h2>
              <h3 className="text-2xl text-blue-600 font-semibold">
                Votre Partenaire de Réussite
              </h3>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Depuis plus de 33 ans, UATM/GASA Formation s'impose comme un leader dans le domaine 
                de la formation professionnelle au Bénin. Notre mission est de fournir des formations 
                de qualité qui répondent aux besoins réels du marché du travail.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Nous croyons fermement que chaque individu possède un potentiel unique. Notre rôle est 
                de vous accompagner dans le développement de vos compétences et la concrétisation de 
                vos ambitions professionnelles à travers une pédagogie pratique et innovante.
              </p>

              <div className="pt-4">
                <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center">
                  Découvrir notre histoire
                  <ChevronRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Contactez-nous
            </h2>
            <p className="text-xl text-gray-600">
              Notre équipe est à votre disposition pour répondre à toutes vos questions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Adresse</h3>
                  <p className="text-gray-600">Cotonou, Bénin</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Téléphone</h3>
                  <p className="text-gray-600">+229 65 78 77 21</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Email</h3>
                  <p className="text-gray-600">info@uatm-gasa.com</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="+229 XX XX XX XX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea 
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
                    placeholder="Votre message..."
                  ></textarea>
                </div>

                <button 
                  onClick={() => alert('Merci ! Nous vous contacterons bientôt.')}
                  className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Envoyer le message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <GraduationCap className="w-8 h-8" />
                <span className="font-bold text-lg">UATM GASA</span>
              </div>
              <p className="text-gray-400 text-sm">Le générateur d'avenir depuis 1992</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Formations</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Sciences Techniques</li>
                <li>Sciences de Gestion</li>
                <li>Sciences Juridiques</li>
                <li>Sciences Agronomiques</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Liens Rapides</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#accueil" className="hover:text-white transition-colors">Accueil</a></li>
                <li><a href="#filieres" className="hover:text-white transition-colors">Filières</a></li>
                <li><a href="#apropos" className="hover:text-white transition-colors">À propos</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Cotonou, Bénin</li>
                <li>+229 65 78 77 21</li>
                <li>info@uatm-gasa.com</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2025 UATM GASA Formation. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;  // ← Ajout de l'export