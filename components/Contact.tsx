import React from 'react';
import { Mail, Linkedin, Download, MessageCircle, Phone, MapPin } from 'lucide-react';
import { PROFILE } from '../constants';
import FadeIn from './FadeIn';
import { useLanguage } from '../context/LanguageContext';

const Contact: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section id="contact" className="bg-[#0B0D10] pt-24 pb-20 border-t border-[#202633] scroll-mt-16 text-[#F7F7F5] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Header with FadeIn */}
        <FadeIn className="text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F7F7F5] mb-4">
            {t.contact.title} <span className="text-[#C8FF3D]">{t.contact.togetherHighlight}</span>
          </h2>
          <div className="w-16 h-1 bg-[#C8FF3D] mx-auto rounded-full mb-6"></div>
          <p className="text-[#A6A9AD] max-w-xl mx-auto text-base sm:text-lg mb-12 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </FadeIn>

        {/* Action Buttons Grid with Staggered FadeIn */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {/* Email button */}
          <FadeIn delay={0.1} direction="up">
            <a 
              href={`mailto:${PROFILE.email}`} 
              className="flex items-center justify-center gap-3 p-4 bg-[#12151B] hover:bg-[#181D26] text-[#F7F7F5] rounded-2xl border border-[#202633] hover:border-[#C8FF3D] transition-all group font-mono text-sm shadow-sm h-full"
            >
              <div className="w-10 h-10 rounded-xl bg-[#181D26] border border-[#202633] flex items-center justify-center text-[#C8FF3D] group-hover:scale-110 transition-transform">
                <Mail size={18} />
              </div>
              <div className="text-left">
                <span className="block font-bold text-sm">{t.contact.directEmail}</span>
                <span className="block text-[11px] text-[#A6A9AD]">{t.contact.fastReply}</span>
              </div>
            </a>
          </FadeIn>

          {/* LinkedIn button */}
          <FadeIn delay={0.18} direction="up">
            <a 
              href={PROFILE.linkedin} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center justify-center gap-3 p-4 bg-[#12151B] hover:bg-[#181D26] text-[#F7F7F5] rounded-2xl border border-[#202633] hover:border-[#C8FF3D] transition-all group font-mono text-sm shadow-sm h-full"
            >
              <div className="w-10 h-10 rounded-xl bg-[#181D26] border border-[#202633] flex items-center justify-center text-[#C8FF3D] group-hover:scale-110 transition-transform">
                <Linkedin size={18} />
              </div>
              <div className="text-left">
                <span className="block font-bold text-sm">LinkedIn</span>
                <span className="block text-[11px] text-[#A6A9AD]">{t.contact.verifiedProfile}</span>
              </div>
            </a>
          </FadeIn>

          {/* WhatsApp button */}
          <FadeIn delay={0.26} direction="up">
            <a 
              href="https://wa.me/243975130019" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center justify-center gap-3 p-4 bg-[#12151B] hover:bg-[#181D26] text-[#F7F7F5] rounded-2xl border border-[#202633] hover:border-[#C8FF3D] transition-all group font-mono text-sm shadow-sm h-full"
            >
              <div className="w-10 h-10 rounded-xl bg-[#181D26] border border-[#202633] flex items-center justify-center text-[#C8FF3D] group-hover:scale-110 transition-transform">
                <MessageCircle size={18} />
              </div>
              <div className="text-left">
                <span className="block font-bold text-sm">WhatsApp</span>
                <span className="block text-[11px] text-[#A6A9AD]">{t.contact.instantMessaging}</span>
              </div>
            </a>
          </FadeIn>

          {/* Download CV button */}
          <FadeIn delay={0.34} direction="up">
            <a 
              href="/assets/cv/CHERUBIN_TSHIENDA_CV_2026.pdf" 
              download="CHERUBIN_TSHIENDA_CV.pdf"
              className="flex items-center justify-center gap-3 p-4 bg-[#C8FF3D] hover:bg-[#b8ee2f] text-[#0B0D10] rounded-2xl font-bold transition-all shadow-[0_0_20px_rgba(200,255,61,0.25)] hover:shadow-[0_0_30px_rgba(200,255,61,0.4)] font-mono text-sm h-full"
            >
              <Download size={18} className="text-[#0B0D10]" />
              <span className="font-bold text-sm">CV</span>
            </a>
          </FadeIn>
        </div>

        {/* Location & Contact Details strip with FadeIn */}
        <FadeIn delay={0.3} className="mt-12 inline-flex flex-wrap items-center justify-center gap-6 px-6 py-3 rounded-xl bg-[#12151B] border border-[#202633] text-xs font-mono text-[#A6A9AD]">
          <span className="inline-flex items-center gap-2 text-[#F7F7F5]">
            <MapPin size={14} className="text-[#C8FF3D]" />
            Lubumbashi, Haut-Katanga, {language === 'en' ? 'DRC' : 'RDC'}
          </span>
          <span className="text-[#202633] hidden sm:inline">&bull;</span>
          <span className="inline-flex items-center gap-2 text-[#F7F7F5]">
            <Phone size={14} className="text-[#C8FF3D]" />
            <a href="tel:+243975130019" className="hover:text-[#C8FF3D] transition-colors">+243 975 130 019</a>
            <span className="text-[#202633]">&bull;</span>
            <a href="tel:+243839498963" className="hover:text-[#C8FF3D] transition-colors">+243 839 498 963</a>
          </span>
        </FadeIn>

      </div>
    </section>
  );
};

export default Contact;
