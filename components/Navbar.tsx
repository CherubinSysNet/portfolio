import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Globe } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { language, setLanguage, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    if (href.startsWith('#')) {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const element = document.querySelector(href);
          element?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.certifications, href: '#certifications' },
    { name: t.nav.skills, href: '#skills' },
    { name: t.nav.projects, href: '#projects' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0B0D10]/95 backdrop-blur-md shadow-2xl border-b border-[#202633]' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer group" 
            onClick={() => {
              if (location.pathname !== '/') navigate('/');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="text-[#F7F7F5] font-mono text-xl sm:text-2xl font-extrabold tracking-tight group-hover:text-[#C8FF3D] transition-colors">
              CHERUBIN<span className="text-[#C8FF3D]">.TS</span>
            </span>
          </div>
          
          {/* Desktop Nav Items */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavigation(e, link.href)}
                  className="text-[#A6A9AD] hover:text-[#C8FF3D] hover:bg-[#12151B] px-3 py-2 rounded-xl text-sm font-mono font-medium transition-all duration-200 cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
              
              {/* Language Toggle Button (FR / EN) */}
              <div className="pl-2 border-l border-[#202633] ml-1 flex items-center">
                <div 
                  id="language-toggle-desktop"
                  className="inline-flex items-center bg-[#12151B] border border-[#202633] rounded-xl p-0.5 shadow-inner"
                  role="group"
                  aria-label="Language selector"
                >
                  <button
                    type="button"
                    onClick={() => setLanguage('fr')}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all duration-200 cursor-pointer ${
                      language === 'fr'
                        ? 'bg-[#C8FF3D] text-[#0B0D10] shadow-[0_0_12px_rgba(200,255,61,0.35)]'
                        : 'text-[#A6A9AD] hover:text-[#F7F7F5] hover:bg-[#181D26]'
                    }`}
                    aria-pressed={language === 'fr'}
                  >
                    <span>FR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all duration-200 cursor-pointer ${
                      language === 'en'
                        ? 'bg-[#C8FF3D] text-[#0B0D10] shadow-[0_0_12px_rgba(200,255,61,0.35)]'
                        : 'text-[#A6A9AD] hover:text-[#F7F7F5] hover:bg-[#181D26]'
                    }`}
                    aria-pressed={language === 'en'}
                  >
                    <span>EN</span>
                  </button>
                </div>
              </div>

              {/* CV Download button */}
              <div className="pl-2">
                <a 
                  href="/assets/cv/CHERUBIN_TSHIENDA_CV_2026.pdf"
                  download="CHERUBIN_TSHIENDA_CV.pdf"
                  className="inline-flex items-center gap-2 bg-[#C8FF3D] hover:bg-[#b8ee2f] text-[#0B0D10] px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all shadow-[0_0_15px_rgba(200,255,61,0.25)] hover:shadow-[0_0_25px_rgba(200,255,61,0.4)] cursor-pointer"
                >
                  <Download size={14} />
                  <span>{t.nav.cv}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile header controls: Language switcher & hamburger button */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Quick Language Switcher for Mobile Header */}
            <div 
              id="language-toggle-mobile-header"
              className="inline-flex items-center bg-[#12151B] border border-[#202633] rounded-xl p-0.5"
            >
              <button
                type="button"
                onClick={() => setLanguage('fr')}
                className={`px-2 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  language === 'fr'
                    ? 'bg-[#C8FF3D] text-[#0B0D10]'
                    : 'text-[#A6A9AD] hover:text-[#F7F7F5]'
                }`}
                aria-label="Français"
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  language === 'en'
                    ? 'bg-[#C8FF3D] text-[#0B0D10]'
                    : 'text-[#A6A9AD] hover:text-[#F7F7F5]'
                }`}
                aria-label="English"
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl text-[#A6A9AD] hover:text-[#F7F7F5] bg-[#12151B] border border-[#202633] focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} className="text-[#C8FF3D]" /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-[#0B0D10]/98 border-b border-[#202633] px-4 pt-3 pb-6 space-y-3 backdrop-blur-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavigation(e, link.href)}
              className="text-[#F7F7F5] hover:text-[#C8FF3D] hover:bg-[#12151B] block px-4 py-2.5 rounded-xl text-base font-mono font-medium cursor-pointer"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-2 border-t border-[#202633]/80 flex flex-col gap-3">
            {/* Language toggle inside drawer with descriptive label */}
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#12151B] border border-[#202633]">
              <span className="text-xs font-mono text-[#A6A9AD] flex items-center gap-2">
                <Globe size={15} className="text-[#C8FF3D]" />
                <span>Langue / Language</span>
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setLanguage('fr')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                    language === 'fr'
                      ? 'bg-[#C8FF3D] text-[#0B0D10]'
                      : 'text-[#A6A9AD] hover:text-[#F7F7F5]'
                  }`}
                >
                  FR
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                    language === 'en'
                      ? 'bg-[#C8FF3D] text-[#0B0D10]'
                      : 'text-[#A6A9AD] hover:text-[#F7F7F5]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <a 
              href="/assets/cv/CHERUBIN_TSHIENDA_CV_2026.pdf"
              download="CHERUBIN_TSHIENDA_CV.pdf"
              className="flex items-center justify-center gap-2 w-full bg-[#C8FF3D] text-[#0B0D10] px-4 py-3 rounded-xl text-sm font-mono font-bold transition-colors cursor-pointer"
            >
              <Download size={16} />
              <span>{t.nav.cv}</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
