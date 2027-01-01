import React, { useState } from 'react';
import { CERTIFICATIONS } from '../constants';
import { Award, ZoomIn, X, CheckCircle2 } from 'lucide-react';
import { Certification } from '../types';
import FadeIn from './FadeIn';
import { useLanguage } from '../context/LanguageContext';

const Certifications: React.FC = () => {
  const [activeCert, setActiveCert] = useState<Certification | null>(null);
  const { t } = useLanguage();

  return (
    <section id="certifications" className="py-24 bg-[#0B0D10] text-[#F7F7F5] relative scroll-mt-16 border-t border-[#202633]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with FadeIn */}
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F7F7F5]">
            {t.certifications.title} <span className="text-[#C8FF3D]">{t.certifications.official}</span>
          </h2>
          <div className="w-16 h-1 bg-[#C8FF3D] mx-auto rounded-full mt-4"></div>
          <p className="mt-4 text-[#A6A9AD] max-w-2xl mx-auto text-base sm:text-lg">
            {t.certifications.subtitle}
          </p>
        </FadeIn>

        {/* Counter Badge with FadeIn */}
        <FadeIn delay={0.1} className="flex justify-end mb-8">
          <span className="text-xs font-mono text-[#C8FF3D] bg-[#12151B] px-4 py-2 rounded-xl border border-[#202633] inline-flex items-center gap-2">
            <CheckCircle2 size={14} className="text-[#C8FF3D]" />
            {CERTIFICATIONS.length} {t.certifications.badgeActive}
          </span>
        </FadeIn>

        {/* Grid with Visible Certificate Images & Staggered FadeIn */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {CERTIFICATIONS.map((cert, index) => (
            <FadeIn 
              key={cert.id}
              delay={0.1 + (index % 3) * 0.12}
              direction="up"
            >
              <div 
                onClick={() => setActiveCert(cert)}
                className="h-full bg-[#12151B] border border-[#202633] rounded-2xl overflow-hidden hover:border-[#C8FF3D] transition-all duration-300 group flex flex-col cursor-pointer shadow-lg hover:shadow-[0_0_25px_rgba(200,255,61,0.12)]"
              >
                {/* Visual Image Container */}
                <div className="relative aspect-[16/10] bg-[#0B0D10] overflow-hidden p-3 border-b border-[#202633] flex items-center justify-center">
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    className="w-full h-full object-contain rounded-lg filter group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  
                  {/* Subtle overlay on hover with Zoom button */}
                  <div className="absolute inset-0 bg-[#0B0D10]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B0D10]/95 border border-[#C8FF3D] text-xs font-mono font-medium text-[#C8FF3D] shadow-lg">
                      <ZoomIn size={14} />
                      {t.certifications.zoom}
                    </span>
                  </div>

                  {/* Date badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-2.5 py-1 rounded-md bg-[#0B0D10]/85 border border-[#202633] text-xs font-mono font-bold text-[#C8FF3D] backdrop-blur-sm">
                      {cert.date}
                    </span>
                  </div>
                </div>

                {/* Certificate Details */}
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#C8FF3D] mb-1.5">
                      <Award size={14} />
                      <span>{cert.issuer}</span>
                    </div>
                    <h3 className="text-[#F7F7F5] font-bold text-base line-clamp-2 group-hover:text-[#C8FF3D] transition-colors leading-snug">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#202633] flex items-center justify-between text-xs text-[#A6A9AD]">
                    <span className="font-mono">{t.certifications.officialDoc}</span>
                    <span className="text-[#C8FF3D] flex items-center gap-1 group-hover:underline font-mono">
                      {t.certifications.inspect} &rarr;
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>

      {/* Lightbox / Modal for detailed certificate view */}
      {activeCert && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0D10]/95 backdrop-blur-md"
          onClick={() => setActiveCert(null)}
        >
          <div 
            className="bg-[#12151B] border border-[#C8FF3D]/80 rounded-2xl shadow-2xl max-w-4xl w-full p-2 sm:p-4 relative overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 border-b border-[#202633]">
              <div>
                <span className="text-xs font-mono text-[#C8FF3D] uppercase tracking-wider">
                  {activeCert.issuer} &bull; {activeCert.date}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F7F7F5] mt-0.5">
                  {activeCert.title}
                </h3>
              </div>
              <button 
                onClick={() => setActiveCert(null)}
                className="p-2.5 rounded-xl text-[#A6A9AD] hover:text-[#0B0D10] hover:bg-[#C8FF3D] transition-colors cursor-pointer"
                title="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Image View */}
            <div className="p-4 sm:p-6 bg-[#0B0D10] flex justify-center items-center min-h-[350px] max-h-[72vh] overflow-auto rounded-xl mt-3">
              <img 
                src={activeCert.image} 
                alt={activeCert.title} 
                className="max-h-[68vh] max-w-full rounded-lg object-contain border border-[#202633] shadow-2xl"
              />
            </div>
            
            <div className="p-3 text-center text-xs font-mono text-[#A6A9AD]">
              {t.certifications.closeHint}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
