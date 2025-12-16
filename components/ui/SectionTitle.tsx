import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, alignment = 'center' }) => {
  return (
    <div className={`mb-12 ${alignment === 'center' ? 'text-center' : 'text-left'}`}>
      {subtitle && (
        <span className="block text-brand-gold text-sm font-bold tracking-widest uppercase mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-serif text-white font-medium relative inline-block">
        {title}
        <span className="absolute -bottom-4 left-0 w-1/2 h-1 bg-brand-gold rounded-full transform translate-x-1/2"></span>
      </h2>
    </div>
  );
};