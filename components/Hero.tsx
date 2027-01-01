import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, MessageCircle, ArrowRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
  const { language, t } = useLanguage();

  const titles = language === 'en'
    ? [
        "Systems Administrator",
        "Network Administrator",
        "Automation & DevOps Enthusiast"
      ]
    : [
        "Administrateur Systèmes",
        "Administrateur Réseaux",
        "Passionné d'Automatisation & DevOps"
      ];

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Reset typewriter when language switches
  useEffect(() => {
    setCurrentTitleIndex(0);
    setDisplayText('');
    setIsDeleting(false);
  }, [language]);

  useEffect(() => {
    const typeSpeed = isDeleting ? 40 : 80;
    const currentFullTitle = titles[currentTitleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText(currentFullTitle.substring(0, displayText.length + 1));
        if (displayText.length === currentFullTitle.length) {
          setTimeout(() => setIsDeleting(true), 2200);
        }
      } else {
        setDisplayText(currentFullTitle.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typeSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTitleIndex, titles]);

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#0B0D10]">
      {/* Background Image & Tone Overlay */}
      <div className="absolute inset-0 z-0">
       <img 
          src={PROFILE.avatar2} 
          alt="hero background" 
          loading="eager"
          className="w-full h-full object-cover object-center opacity-100 filter grayscale contrast-125"
        />
        {/* Gradients using #0B0D10 */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D10]/80 via-[#0B0D10]/95 to-[#0B0D10]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(200,255,61,0.12),transparent_70%)]"></div>
      </div>

      {/* Cyber Grid Subtle Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#202633_1px,transparent_1px),linear-gradient(to_bottom,#202633_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_60%,transparent_100%)] opacity-20 pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center w-full">
        
        {/* Hero Name with fade-in and slide-up */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#F7F7F5] tracking-tight uppercase mb-6 leading-none"
        >
          {PROFILE.name}
        </motion.h1>

        {/* Typewriter Title */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-14 sm:h-16 mb-6 flex items-center justify-center w-full"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#12151B] border border-[#202633] text-base sm:text-2xl md:text-3xl font-mono font-bold text-[#F7F7F5] shadow-inner">
            <span className="text-[#C8FF3D]">&gt;</span>
            <span>{displayText}</span>
            <span className="animate-pulse text-[#C8FF3D]">_</span>
          </div>
        </motion.div>

        {/* Bio / Slogan */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg md:text-xl text-[#A6A9AD] mb-10 max-w-2xl mx-auto leading-relaxed font-normal"
        >
          {language === 'en' && PROFILE.sloganEn ? PROFILE.sloganEn : PROFILE.slogan}
        </motion.p>

        
        {/* Social Icons Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 pt-6 border-t border-[#202633]/60"
        >
          <a 
            href={PROFILE.github} 
            target="_blank" 
            rel="noreferrer" 
            className="p-3 rounded-xl border border-[#202633] bg-[#12151B] text-[#A6A9AD] hover:text-[#C8FF3D] hover:border-[#C8FF3D] hover:bg-[#181D26] transition-all duration-200" 
            title="GitHub"
          >
            <Github size={19} />
          </a>
          <a 
            href={PROFILE.linkedin} 
            target="_blank" 
            rel="noreferrer" 
            className="p-3 rounded-xl border border-[#202633] bg-[#12151B] text-[#A6A9AD] hover:text-[#C8FF3D] hover:border-[#C8FF3D] hover:bg-[#181D26] transition-all duration-200" 
            title="LinkedIn"
          >
            <Linkedin size={19} />
          </a>
          <a 
            href={`mailto:${PROFILE.email}`} 
            className="p-3 rounded-xl border border-[#202633] bg-[#12151B] text-[#A6A9AD] hover:text-[#C8FF3D] hover:border-[#C8FF3D] hover:bg-[#181D26] transition-all duration-200" 
            title="Email"
          >
            <Mail size={19} />
          </a>
          <a 
            href="https://wa.me/243975130019" 
            target="_blank" 
            rel="noreferrer" 
            className="p-3 rounded-xl border border-[#202633] bg-[#12151B] text-[#A6A9AD] hover:text-[#C8FF3D] hover:border-[#C8FF3D] hover:bg-[#181D26] transition-all duration-200" 
            title="WhatsApp"
          >
            <MessageCircle size={19} />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
