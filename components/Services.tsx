import React from 'react';
import { ChefHat, Archive, Ruler, Home, LucideIcon } from 'lucide-react';
import { SERVICES } from '../constants';
import { SectionTitle } from './ui/SectionTitle';

// Map icon names to components
const iconMap: Record<string, LucideIcon> = {
  ChefHat,
  Archive,
  Ruler,
  Home
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-brand-dark relative">
      <div className="container mx-auto px-6">
        <SectionTitle title="Nuestros Servicios" subtitle="Excelencia en cada detalle" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <div
                key={service.id}
                className="bg-brand-gray p-8 border border-white/5 hover:border-brand-gold/50 transition-all duration-300 group hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-brand-dark rounded-full flex items-center justify-center mb-6 text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors duration-300 shadow-lg border border-white/10">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-serif text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};