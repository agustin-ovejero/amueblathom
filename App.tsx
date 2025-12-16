import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans selection:bg-brand-gold selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <div className="relative py-20 bg-zinc-900/50">
          <div className="container mx-auto px-6 text-center">
            <p className="text-xl md:text-3xl font-serif italic text-gray-300 max-w-4xl mx-auto leading-relaxed">
              "La calidad no es un acto, es un hábito. En Amueblathom convertimos la madera y el diseño en el alma de tu hogar."
            </p>
            <div className="mt-6 text-brand-gold font-bold tracking-widest uppercase text-sm">
              — Filosofía AMT
            </div>
          </div>
        </div>
        <Gallery />
        <Contact />
      </main>
      <Footer />
      
      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-[#25D366]/40 hover:scale-110 transition-all duration-300 z-50 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        </svg>
      </a>
    </div>
  );
}

export default App;