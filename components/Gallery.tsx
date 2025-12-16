import React from 'react';
import { SectionTitle } from './ui/SectionTitle';
import { PORTFOLIO } from '../constants';
import { ExternalLink } from 'lucide-react';

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <SectionTitle title="Proyectos Recientes" subtitle="Portfolio" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO.map((project) => (
            <div key={project.id} className="group relative overflow-hidden cursor-pointer aspect-[4/3]">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-90 group-hover:brightness-100"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center border-4 border-transparent group-hover:border-brand-gold/30 m-4">
                <span className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {project.category}
                </span>
                <h3 className="text-2xl font-serif text-white mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {project.title}
                </h3>
                <button className="text-white border-b border-brand-gold pb-1 text-sm uppercase tracking-wider hover:text-brand-gold transition-colors flex items-center gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  Ver Detalles <ExternalLink size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
            <button className="text-gray-400 hover:text-white transition-colors uppercase text-sm tracking-widest border-b border-gray-700 hover:border-white pb-1">
                Ver más en Instagram
            </button>
        </div>
      </div>
    </section>
  );
};