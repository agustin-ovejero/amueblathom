import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
          alt="Mobiliario de diseño y carpintería de alta gama"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay with brand tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-brand-dark"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-block border border-brand-gold/50 px-4 py-2 rounded-full mb-6 backdrop-blur-sm animate-fade-in-up">
            <span className="text-brand-gold text-xs md:text-sm font-bold tracking-widest uppercase">
                Diseño & Carpintería de Autor
            </span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white font-bold leading-tight mb-6 drop-shadow-lg">
          Creamos Espacios <br />
          <span className="text-brand-gold italic font-light">Extraordinarios</span>
        </h1>
        
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Fusionamos la artesanía tradicional con el diseño moderno para crear muebles y cocinas que transforman tu hogar en una obra de arte.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a
            href="#contact"
            className="bg-brand-gold text-brand-dark hover:bg-white hover:text-black px-8 py-4 rounded-none font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            Solicitar Presupuesto
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#gallery"
            className="border border-white text-white hover:bg-white hover:text-brand-dark px-8 py-4 rounded-none font-bold tracking-widest uppercase transition-all duration-300"
          >
            Ver Proyectos
          </a>
        </div>
      </div>
      
      {/* Decorative element at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-brand-dark to-transparent"></div>
    </section>
  );
};