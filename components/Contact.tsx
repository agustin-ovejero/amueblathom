import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, Loader2 } from 'lucide-react';
import { SectionTitle } from './ui/SectionTitle';
import { ContactFormData, FormStatus } from '../types';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  
  const [status, setStatus] = useState<FormStatus>(FormStatus.IDLE);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(FormStatus.SUBMITTING);

    // Simulate backend call
    setTimeout(() => {
      // Save to local storage for "demo" purposes
      const existingSubmissions = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
      localStorage.setItem('contact_submissions', JSON.stringify([...existingSubmissions, { ...formData, date: new Date().toISOString() }]));
      
      setStatus(FormStatus.SUCCESS);
      setFormData({ name: '', phone: '', email: '', message: '' });
      
      // Reset success message after a few seconds
      setTimeout(() => setStatus(FormStatus.IDLE), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-brand-dark relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-gray/30 -skew-x-12 transform translate-x-1/4 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <SectionTitle title="Hablemos de tu Proyecto" subtitle="Contacto" />

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-8">
            <p className="text-gray-300 leading-relaxed mb-8">
              ¿Listo para transformar tu espacio? Contanos tu idea y te asesoramos para hacerla realidad con la calidad que nos caracteriza.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Teléfono / WhatsApp</h4>
                  <p className="text-gray-400 hover:text-brand-gold transition-colors">+54 9 11 1234-5678</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Email</h4>
                  <p className="text-gray-400 hover:text-brand-gold transition-colors">contacto@amueblathom.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Taller</h4>
                  <p className="text-gray-400">Buenos Aires, Argentina<br /><span className="text-xs text-gray-500">(Visitas con cita previa)</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3 bg-brand-gray p-8 md:p-10 rounded-sm border border-white/5 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-400 mb-2 uppercase tracking-wide">Nombre</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-brand-dark border border-gray-800 focus:border-brand-gold text-white px-4 py-3 outline-none transition-colors"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm text-gray-400 mb-2 uppercase tracking-wide">Teléfono</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-brand-dark border border-gray-800 focus:border-brand-gold text-white px-4 py-3 outline-none transition-colors"
                    placeholder="+54 ..."
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm text-gray-400 mb-2 uppercase tracking-wide">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-brand-dark border border-gray-800 focus:border-brand-gold text-white px-4 py-3 outline-none transition-colors"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-gray-400 mb-2 uppercase tracking-wide">Mensaje / Detalle del Proyecto</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-brand-dark border border-gray-800 focus:border-brand-gold text-white px-4 py-3 outline-none transition-colors resize-none"
                  placeholder="Contanos qué estás buscando..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === FormStatus.SUBMITTING || status === FormStatus.SUCCESS}
                className={`w-full py-4 uppercase font-bold tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${
                  status === FormStatus.SUCCESS 
                    ? 'bg-green-600 text-white cursor-default' 
                    : 'bg-brand-gold text-brand-dark hover:bg-white hover:text-black'
                }`}
              >
                {status === FormStatus.SUBMITTING && <Loader2 className="animate-spin" />}
                {status === FormStatus.SUCCESS ? 'Enviado con Éxito' : 'Enviar Consulta'}
                {status === FormStatus.IDLE && <Send size={18} />}
              </button>

              {status === FormStatus.SUCCESS && (
                <p className="text-green-500 text-center text-sm mt-4 animate-pulse">
                  Gracias por contactarnos. Te responderemos a la brevedad.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};