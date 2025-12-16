import React from 'react';
import { Instagram, Facebook } from 'lucide-react';
import { INSTAGRAM_URL } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 border-t border-gray-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-[0.2em] uppercase mb-2">
              Amuebla<span className="text-brand-gold">thom</span>
            </h2>
            <p className="text-gray-500 text-sm">
              Diseño, calidad y distinción en cada mueble.
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-gold transition-colors">
              <Instagram size={24} />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-gold transition-colors">
              <Facebook size={24} />
            </a>
          </div>
        </div>

        <div className="border-t border-gray-900 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} Amueblathom. Todos los derechos reservados.</p>
          <div className="mt-4 md:mt-0 space-x-4">
             {/* Simulating legal links */}
            <span className="cursor-pointer hover:text-gray-400">Privacidad</span>
            <span className="cursor-pointer hover:text-gray-400">Términos</span>
          </div>
        </div>
      </div>
    </footer>
  );
};