import React from 'react';
import { Github, Linkedin, Mail, MessageCircle, ArrowUp, Phone } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PROFILE } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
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

  const quickLinks = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.certifications, href: '#certifications' },
    { name: t.nav.skills, href: '#skills' },
    { name: t.nav.projects, href: '#projects' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const domainSkills = [
    'Windows Server & Active Directory',
    'Linux Ubuntu & Debian',
    language === 'en' ? 'Ansible Automation & Shell Scripting' : 'Automatisation Ansible & Scripts',
    language === 'en' ? 'Zabbix & Grafana Observability' : 'Supervision Zabbix & Grafana',
    language === 'en' ? 'Docker Containerization' : 'Conteneurisation Docker',
    language === 'en' ? 'Cisco Routing & Switching' : 'Routage & Commutation Cisco',
  ];

  const socialChannels = [
    {
      name: 'LinkedIn',
      handle: 'in/chérubin-tshienda',
      href: PROFILE.linkedin,
      icon: <Linkedin size={18} />,
    },
    {
      name: 'GitHub',
      handle: '@CherubinSysNet',
      href: PROFILE.github,
      icon: <Github size={18} />,
    },
    {
      name: 'WhatsApp',
      handle: '+243 975 130 019',
      href: 'https://wa.me/243975130019',
      icon: <MessageCircle size={18} />,
    },
    {
      name: language === 'en' ? 'Phone' : 'Téléphone',
      handle: '+243 839 498 963',
      href: 'tel:+243839498963',
      icon: <Phone size={18} />,
    },
    {
      name: 'Email Pro',
      handle: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: <Mail size={18} />,
    },
  ];

  return (
    <footer className="bg-[#07090C] text-[#F7F7F5] border-t border-[#202633] relative overflow-hidden">
      {/* Subtle top lime glow line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C8FF3D]/40 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#202633]">
          
          {/* Col 1 (5 cols): Identity & About */}
          <div className="lg:col-span-5 space-y-5">
            <div 
              className="cursor-pointer group w-fit"
              onClick={scrollToTop}
            >
              <span className="text-[#F7F7F5] font-mono text-xl sm:text-2xl font-extrabold tracking-tight group-hover:text-[#C8FF3D] transition-colors">
                CHERUBIN<span className="text-[#C8FF3D]">.TS</span>
              </span>
            </div>

            <p className="text-sm text-[#A6A9AD] leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
          </div>

          {/* Col 2 (2 cols): Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#C8FF3D] uppercase tracking-wider">
              {t.footer.navigation}
            </h4>
            <ul className="space-y-2.5 text-sm font-mono">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-[#A6A9AD] hover:text-[#C8FF3D] transition-colors inline-block hover:translate-x-1 duration-150 cursor-pointer"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 (2 cols): Domains & Tech */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#C8FF3D] uppercase tracking-wider">
              {t.footer.specialties}
            </h4>
            <ul className="space-y-2 text-xs font-mono text-[#A6A9AD]">
              {domainSkills.map((skill) => (
                <li key={skill} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#C8FF3D]"></span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 (3 cols): Connect & Socials */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#C8FF3D] uppercase tracking-wider">
              {t.footer.networks}
            </h4>
            <div className="space-y-2.5">
              {socialChannels.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#12151B] border border-[#202633] hover:border-[#C8FF3D] text-[#A6A9AD] hover:text-[#F7F7F5] transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-[#C8FF3D] group-hover:scale-110 transition-transform">
                      {social.icon}
                    </span>
                    <span className="text-xs font-mono font-medium">{social.name}</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#A6A9AD] group-hover:text-[#C8FF3D] transition-colors truncate max-w-[130px]">
                    {social.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright, Tech Mention & Back-to-Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#A6A9AD]">
          
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
            <p>
              &copy; {new Date().getFullYear()} <strong className="text-[#F7F7F5] font-semibold">{PROFILE.name}</strong>. {t.footer.allRightsReserved}
            </p>
          </div>

          {/* Back to Top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#12151B] border border-[#202633] text-[#A6A9AD] hover:text-[#0B0D10] hover:bg-[#C8FF3D] hover:border-[#C8FF3D] transition-all cursor-pointer group shadow-sm"
            title={t.footer.backToTop}
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
