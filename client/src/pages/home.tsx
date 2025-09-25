import { Card, CardContent } from "@/components/ui/card";
import { 
  Dna, 
  Settings, 
  Cpu, 
  Rocket, 
  Lightbulb,
  Heart,
  Sprout,
  Leaf,
  Microscope,
  Atom,
  FlaskConical,
  CheckCircle,
  Circle
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState('');

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Intersection Observer for active navigation highlighting
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    const sections = ['que-es', 'maquinas', 'electronica', 'aplicaciones', 'conclusion', 'Videos',];
    sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans leading-relaxed">
      {/* Header */}
      <header className="gradient-bg shadow-lg">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-4" data-testid="main-title">
              Biotecnología y Máquinas Moleculares
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto" data-testid="main-subtitle">
              Explorando el futuro de la ciencia molecular y sus aplicaciones revolucionarias
            </p>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95" data-testid="navigation">
        <div className="container mx-auto px-6 py-4">
          <ul className="flex flex-wrap justify-center gap-6 text-sm md:text-base">
            <li>
              <button 
                onClick={() => scrollToSection('que-es')} 
                className={`text-muted-foreground hover:text-primary transition-all duration-300 ${
                  activeSection === 'que-es' ? 'nav-active' : ''
                }`}
                data-testid="nav-que-es"
              >
                ¿Qué es?
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('maquinas')} 
                className={`text-muted-foreground hover:text-primary transition-all duration-300 ${
                  activeSection === 'maquinas' ? 'nav-active' : ''
                }`}
                data-testid="nav-maquinas"
              >
                Máquinas Moleculares
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('electronica')} 
                className={`text-muted-foreground hover:text-primary transition-all duration-300 ${
                  activeSection === 'electronica' ? 'nav-active' : ''
                }`}
                data-testid="nav-electronica"
              >
                Biotecnología y Electrónica
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('aplicaciones')} 
                className={`text-muted-foreground hover:text-primary transition-all duration-300 ${
                  activeSection === 'aplicaciones' ? 'nav-active' : ''
                }`}
                data-testid="nav-aplicaciones"
              >
                Aplicaciones
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('conclusion')} 
                className={`text-muted-foreground hover:text-primary transition-all duration-300 ${
                  activeSection === 'conclusion' ? 'nav-active' : ''
                }`}
                data-testid="nav-conclusion"
              >
                Conclusión
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('videos')} 
                className={`text-muted-foreground hover:text-primary transition-all duration-300 ${
                  activeSection === 'videos' ? 'nav-active' : ''
                }`}
                data-testid="nav-videos"
              >
                Videos
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-12 max-w-4xl">
        {/* ¿Qué es la biotecnología? */}
        <section id="que-es" className="mb-16 fade-in-up" data-testid="section-que-es">
          <Card className="shadow-lg border border-border overflow-hidden interactive-card">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="bg-primary/10 rounded-full p-3 mr-4">
                  <Dna className="w-8 h-8 text-primary icon-bounce" />
                </div>
                <h2 className="text-3xl font-bold text-foreground" data-testid="title-que-es">
                  ¿Qué es la biotecnología?
                </h2>
              </div>
              
              {/* DNA helix visualization */}
              <div className="mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=400" 
                  alt="DNA double helix structure" 
                  className="w-full h-64 object-cover rounded-lg shadow-md"
                  data-testid="img-dna-helix"
                />
              </div>

              <div className="space-y-6 text-lg text-muted-foreground">
                <p data-testid="text-biotechnology-definition">
                  La biotecnología es una disciplina científica que combina sistemas biológicos, organismos vivos o sus derivados para desarrollar productos y procesos que mejoren la vida humana y el medio ambiente. Esta ciencia interdisciplinaria integra biología, química, física, ingeniería y ciencias de la computación.
                </p>
                <p data-testid="text-biotechnology-essence">
                  En su esencia, la biotecnología aprovecha los procesos celulares y biomoleculares para desarrollar tecnologías y productos que ayuden a mejorar nuestras vidas y la salud de nuestro planeta. Desde la producción de medicamentos hasta la creación de biocombustibles, la biotecnología está transformando múltiples sectores.
                </p>
                <p data-testid="text-biotechnology-techniques">
                  Las técnicas modernas de biotecnología incluyen la ingeniería genética, la biología molecular, la bioingeniería y la nanotecnología, permitiendo manipular y modificar organismos a nivel molecular para crear soluciones innovadoras a problemas complejos.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Máquinas Moleculares */}
        <section id="maquinas" className="mb-16 fade-in-up delay-100" data-testid="section-maquinas">
          <Card className="shadow-lg border border-border overflow-hidden interactive-card">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="bg-secondary/10 rounded-full p-3 mr-4">
                  <Settings className="w-8 h-8 text-secondary icon-bounce" />
                </div>
                <h2 className="text-3xl font-bold text-foreground" data-testid="title-maquinas">
                  Máquinas Moleculares
                </h2>
              </div>

              {/* Molecular machines visualization */}
              <div className="mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1628595351029-c2bf17511435?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=400" 
                  alt="Molecular machines and protein structures" 
                  className="w-full h-64 object-cover rounded-lg shadow-md"
                  data-testid="img-molecular-machines"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary" data-testid="subtitle-natural-machines">
                    Máquinas Moleculares Naturales
                  </h3>
                  <p className="text-muted-foreground" data-testid="text-natural-machines-intro">
                    Los organismos vivos poseen máquinas moleculares extraordinariamente sofisticadas que realizan funciones esenciales para la vida:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start" data-testid="item-atp-sintasa">
                      <Circle className="w-3 h-3 text-secondary mt-2 mr-3" />
                      <span><strong>ATP Sintasa:</strong> Produce la energía celular (ATP) mediante rotación molecular</span>
                    </li>
                    <li className="flex items-start" data-testid="item-ribosomas">
                      <Circle className="w-3 h-3 text-secondary mt-2 mr-3" />
                      <span><strong>Ribosomas:</strong> Sintetizan proteínas siguiendo instrucciones del ARN</span>
                    </li>
                    <li className="flex items-start" data-testid="item-adn-polimerasas">
                      <Circle className="w-3 h-3 text-secondary mt-2 mr-3" />
                      <span><strong>ADN Polimerasas:</strong> Replican el material genético con precisión</span>
                    </li>
                    <li className="flex items-start" data-testid="item-motores-kinesina">
                      <Circle className="w-3 h-3 text-secondary mt-2 mr-3" />
                      <span><strong>Motores de Kinesina:</strong> Transportan materiales dentro de las células</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary" data-testid="subtitle-artificial-machines">
                    Máquinas Moleculares Artificiales
                  </h3>
                  <p className="text-muted-foreground" data-testid="text-artificial-machines-intro">
                    Los científicos han desarrollado máquinas moleculares sintéticas inspiradas en sistemas naturales:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start" data-testid="item-catenanos">
                      <Circle className="w-3 h-3 text-primary mt-2 mr-3" />
                      <span><strong>Catenanos:</strong> Anillos moleculares entrelazados que pueden rotar</span>
                    </li>
                    <li className="flex items-start" data-testid="item-rotaxanos">
                      <Circle className="w-3 h-3 text-primary mt-2 mr-3" />
                      <span><strong>Rotaxanos:</strong> Estructuras lineales que actúan como pistones moleculares</span>
                    </li>
                    <li className="flex items-start" data-testid="item-motores-moleculares">
                      <Circle className="w-3 h-3 text-primary mt-2 mr-3" />
                      <span><strong>Motores Moleculares:</strong> Sistemas que convierten energía en movimiento dirigido</span>
                    </li>
                    <li className="flex items-start" data-testid="item-nanorobots">
                      <Circle className="w-3 h-3 text-primary mt-2 mr-3" />
                      <span><strong>Nanorobots:</strong> Dispositivos programables para tareas específicas</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Biotecnología y Electrónica */}
        <section id="electronica" className="mb-16 fade-in-up delay-200" data-testid="section-electronica">
          <Card className="shadow-lg border border-border overflow-hidden interactive-card">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="bg-accent rounded-full p-3 mr-4">
                  <Cpu className="w-8 h-8 text-accent-foreground icon-bounce" />
                </div>
                <h2 className="text-3xl font-bold text-foreground" data-testid="title-electronica">
                  Biotecnología y Electrónica
                </h2>
              </div>

              {/* Bioelectronics circuit board with organic components */}
              <div className="mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1559253664-ca249d4608c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400" 
                  alt="Bioelectronics and integrated circuits" 
                  className="w-full h-64 object-cover rounded-lg shadow-md"
                  data-testid="img-bioelectronics"
                />
              </div>

              <div className="space-y-6 text-lg text-muted-foreground">
                <p data-testid="text-bioelectronics-intro">
                  La convergencia entre biotecnología y electrónica ha dado lugar a la <strong className="text-primary">bioelectrónica</strong>, un campo revolucionario que combina componentes biológicos con sistemas electrónicos para crear dispositivos híbridos únicos.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-muted/50 rounded-lg p-6">
                    <h3 className="text-xl font-semibold text-secondary mb-4" data-testid="subtitle-biosensors">
                      Sensores Biológicos
                    </h3>
                    <ul className="space-y-2">
                      <li className="flex items-start" data-testid="item-glucose-sensors">
                        <CheckCircle className="w-5 h-5 text-secondary mr-2 mt-1" />
                        <span>Biosensores para detección de glucosa</span>
                      </li>
                      <li className="flex items-start" data-testid="item-environmental-detectors">
                        <CheckCircle className="w-5 h-5 text-secondary mr-2 mt-1" />
                        <span>Detectores de contaminantes ambientales</span>
                      </li>
                      <li className="flex items-start" data-testid="item-neural-monitoring">
                        <CheckCircle className="w-5 h-5 text-secondary mr-2 mt-1" />
                        <span>Monitoreo de señales neurales</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-6">
                    <h3 className="text-xl font-semibold text-primary mb-4" data-testid="subtitle-biocomputing">
                      Computación Biológica
                    </h3>
                    <ul className="space-y-2">
                      <li className="flex items-start" data-testid="item-dna-computers">
                        <CheckCircle className="w-5 h-5 text-primary mr-2 mt-1" />
                        <span>Computadoras de ADN</span>
                      </li>
                      <li className="flex items-start" data-testid="item-genetic-circuits">
                        <CheckCircle className="w-5 h-5 text-primary mr-2 mt-1" />
                        <span>Circuitos genéticos programables</span>
                      </li>
                      <li className="flex items-start" data-testid="item-biological-processing">
                        <CheckCircle className="w-5 h-5 text-primary mr-2 mt-1" />
                        <span>Procesamiento de datos biológicos</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <p data-testid="text-bioelectronics-applications">
                  Esta integración permite el desarrollo de dispositivos que pueden interactuar directamente con sistemas biológicos, desde implantes médicos inteligentes hasta interfaces cerebro-computadora, abriendo nuevas posibilidades para el tratamiento médico y la mejora humana.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Aplicaciones */}
        <section id="aplicaciones" className="mb-16 fade-in-up delay-300" data-testid="section-aplicaciones">
          <Card className="shadow-lg border border-border overflow-hidden interactive-card">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="bg-secondary/10 rounded-full p-3 mr-4">
                  <Rocket className="w-8 h-8 text-secondary icon-bounce" />
                </div>
                <h2 className="text-3xl font-bold text-foreground" data-testid="title-aplicaciones">
                  Aplicaciones Actuales y Futuras
                </h2>
              </div>

              {/* Modern laboratory with advanced biotechnology equipment */}
              <div className="mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=400" 
                  alt="Advanced biotechnology laboratory" 
                  className="w-full h-64 object-cover rounded-lg shadow-md"
                  data-testid="img-laboratory"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Current Applications */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold text-primary" data-testid="subtitle-current-applications">
                    Aplicaciones Actuales
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="border-l-4 border-secondary pl-4" data-testid="section-current-medicine">
                      <h4 className="font-semibold text-secondary mb-2">Medicina</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        <li>• Terapias génicas para enfermedades hereditarias</li>
                        <li>• Medicina personalizada basada en genómica</li>
                        <li>• Producción de insulina y hormonas</li>
                        <li>• Vacunas de ADN y ARN mensajero</li>
                      </ul>
                    </div>

                    <div className="border-l-4 border-primary pl-4" data-testid="section-current-agriculture">
                      <h4 className="font-semibold text-primary mb-2">Agricultura</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        <li>• Cultivos resistentes a plagas y sequías</li>
                        <li>• Biofortificación de alimentos</li>
                        <li>• Biofertilizantes y biopesticidas</li>
                        <li>• Agricultura de precisión</li>
                      </ul>
                    </div>

                    <div className="border-l-4 border-secondary pl-4" data-testid="section-current-environment">
                      <h4 className="font-semibold text-secondary mb-2">Medio Ambiente</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        <li>• Biorremediación de suelos contaminados</li>
                        <li>• Biocombustibles sostenibles</li>
                        <li>• Tratamiento de aguas residuales</li>
                        <li>• Captura de CO₂ atmosférico</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Future Applications */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-semibold text-primary" data-testid="subtitle-future-applications">
                    Aplicaciones Futuras
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="border-l-4 border-primary pl-4" data-testid="section-future-medicine">
                      <h4 className="font-semibold text-primary mb-2">Medicina Avanzada</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        <li>• Nanorobots para cirugía molecular</li>
                        <li>• Órganos artificiales biointegrados</li>
                        <li>• Reparación celular automatizada</li>
                        <li>• Interfaces cerebro-máquina avanzadas</li>
                      </ul>
                    </div>

                    <div className="border-l-4 border-secondary pl-4" data-testid="section-future-manufacturing">
                      <h4 className="font-semibold text-secondary mb-2">Manufacturas Biológicas</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        <li>• Biofábricas de materiales avanzados</li>
                        <li>• Producción de materiales auto-reparables</li>
                        <li>• Biomateriales inteligentes</li>
                        <li>• Arquitectura biológica viva</li>
                      </ul>
                    </div>

                    <div className="border-l-4 border-primary pl-4" data-testid="section-future-computing">
                      <h4 className="font-semibold text-primary mb-2">Computación Biológica</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        <li>• Almacenamiento de datos en ADN</li>
                        <li>• Procesadores biológicos híbridos</li>
                        <li>• Redes neuronales orgánicas</li>
                        <li>• Computación cuántica biológica</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Conclusión */}
        <section id="conclusion" className="mb-16 fade-in-up delay-400" data-testid="section-conclusion">
          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg shadow-lg border border-border overflow-hidden interactive-card">
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="bg-gradient-to-r from-primary to-secondary rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Lightbulb className="w-8 h-8 text-white icon-bounce" />
                </div>
                <h2 className="text-3xl font-bold text-foreground" data-testid="title-conclusion">
                  Conclusión
                </h2>
              </div>

              {/* Futuristic biotech laboratory with sustainable technology */}
              <div className="mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=400" 
                  alt="Sustainable biotechnology future vision" 
                  className="w-full h-64 object-cover rounded-lg shadow-md"
                  data-testid="img-future-vision"
                />
              </div>

              <div className="space-y-6 text-lg text-center max-w-3xl mx-auto">
                <p className="text-xl font-medium text-foreground" data-testid="text-conclusion-intro">
                  La biotecnología y las máquinas moleculares representan la frontera más prometedora de la ciencia moderna, donde la innovación técnica se encuentra con la sabiduría milenaria de la naturaleza.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 my-8">
                  <Card className="p-6 shadow-md border border-border interactive-card" data-testid="card-medicine-impact">
                    <Heart className="w-12 h-12 text-secondary mb-3 mx-auto icon-bounce" />
                    <h3 className="font-semibold text-secondary mb-2">Medicina</h3>
                    <p className="text-sm text-muted-foreground">Revolucionando el tratamiento de enfermedades y la medicina personalizada</p>
                  </Card>
                  <Card className="p-6 shadow-md border border-border interactive-card" data-testid="card-agriculture-impact">
                    <Sprout className="w-12 h-12 text-secondary mb-3 mx-auto icon-bounce" />
                    <h3 className="font-semibold text-secondary mb-2">Agricultura</h3>
                    <p className="text-sm text-muted-foreground">Creando sistemas alimentarios sostenibles y resilientes</p>
                  </Card>
                  <Card className="p-6 shadow-md border border-border interactive-card" data-testid="card-environment-impact">
                    <Leaf className="w-12 h-12 text-secondary mb-3 mx-auto icon-bounce" />
                    <h3 className="font-semibold text-secondary mb-2">Medio Ambiente</h3>
                    <p className="text-sm text-muted-foreground">Desarrollando soluciones para la crisis climática y la contaminación</p>
                  </Card>
                </div>

                <p className="text-muted-foreground" data-testid="text-conclusion-details">
                  Estamos en el umbral de una nueva era donde las máquinas moleculares artificiales trabajarán en armonía con los sistemas biológicos naturales, creando soluciones que antes solo existían en la ciencia ficción. La convergencia de la biotecnología con la electrónica, la nanotecnología y la inteligencia artificial promete transformar no solo cómo tratamos las enfermedades, sino cómo vivimos, trabajamos y nos relacionamos con nuestro planeta.
                </p>
                
                <div className="bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg p-6 mt-8" data-testid="conclusion-highlight">
                  <p className="text-lg font-medium">
                    El futuro que estamos construyendo no es solo tecnológicamente avanzado, sino también más humano, sostenible y equitativo. Cada avance en biotecnología molecular nos acerca más a un mundo donde la salud, la alimentación y el medio ambiente prosperan en perfecta armonía.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="gradient-bg mt-16" data-testid="footer">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-primary-foreground">
            <div className="flex justify-center space-x-6 mb-4">
              <Dna className="w-8 h-8" />
              <Microscope className="w-8 h-8" />
              <Atom className="w-8 h-8" />
              <FlaskConical className="w-8 h-8" />
            </div>
            <p className="text-lg opacity-90" data-testid="footer-tagline">
              Explorando las maravillas de la biotecnología molecular
            </p>
            <p className="text-sm opacity-75 mt-2" data-testid="footer-copyright">
              © 2024 - Educación Científica Avanzada
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
