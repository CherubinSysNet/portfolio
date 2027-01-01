import React from 'react';
import { PROFILE, getLocalizedExperiences } from '../constants';
import { Briefcase, Calendar } from 'lucide-react';
import FadeIn from './FadeIn';
import { useLanguage } from '../context/LanguageContext';

const About: React.FC = () => {
  const { language, t } = useLanguage();
  const experiences = getLocalizedExperiences(language);

  return (
    <section id="about" className="py-24 bg-[#0B0D10] text-[#F7F7F5] relative scroll-mt-16 border-t border-[#202633]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Fade In */}
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F7F7F5]">
            {t.about.title} <span className="text-[#C8FF3D]">{t.about.experienceHighlight}</span>
          </h2>
          <div className="w-16 h-1 bg-[#C8FF3D] mx-auto rounded-full mt-4"></div>
          <p className="mt-4 text-[#A6A9AD] max-w-2xl mx-auto text-base sm:text-lg">
            {t.about.subtitle}
          </p>
        </FadeIn>

        {/* Fluid Layout: Bio Profile (Left) + Work Experience Timeline (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column (5 cols): Profile & Bio */}
          <FadeIn delay={0.1} direction="right" className="lg:col-span-5 flex flex-col space-y-6">
            <div className="flex flex-col items-center sm:items-start sm:flex-row gap-6">
              {/* Profile Avatar Encerclé & Moyen */}
              <div className="relative shrink-0">
                <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-tr from-[#C8FF3D] via-[#8cb820] to-[#202633] shadow-[0_0_30px_rgba(200,255,61,0.2)]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#0B0D10] border-2 border-[#0B0D10]">
                    <img 
                      src={PROFILE.avatar} 
                      alt={PROFILE.name} 
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              {/* Identity */}
              <div className="text-center sm:text-left flex-1 self-center">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F7F7F5] tracking-tight">{PROFILE.name}</h3>
                <p className="text-sm sm:text-base font-semibold text-[#C8FF3D] font-mono mt-1.5">
                  {language === 'en' && PROFILE.roleEn ? PROFILE.roleEn : PROFILE.role}
                </p>
              </div>
            </div>

            {/* Bio Body */}
            <div className="pt-2 space-y-4 text-base leading-relaxed text-[#A6A9AD]">
              {language === 'en' ? (
                <>
                  <p>
                    There are people who like to build, others who like to repair. For me, what I'm passionate about is understanding what happens behind the screens and making sure systems work, often without anyone thinking about it.
                  </p>
                  <p>
                    That's what naturally led me toward <span className="text-[#F7F7F5] font-medium">system and network administration, IT</span>, and, more broadly, everything related to computer technology. I enjoy configuring, experimenting, solving problems, and automating whatever can be automated. My playground ranges from <span className="text-[#F7F7F5] font-medium">Windows Server and Linux to virtualization, networking, programming</span>, and the tools that make infrastructures more reliable.
                  </p>
                  <p>
                    At the same time, I continue to learn and challenge myself through projects and training programs. Winner of the Networking Academy Learn-A-Thon 2025 and Learn-A-Thon 2026 awards. Two experiences that illustrate something essential to me: learning never stops.
                  </p>
                  <p>
                    <span className="text-[#F7F7F5] font-medium">Welcome to my portfolio. I'm Cherubin Tshienda, also known as MANDRIVA.</span>
                  </p>
                  </>
              ) : (
                <>
                  <p>
                    Il y a des gens qui aiment construire, d’autres qui aiment réparer. Moi, ce qui me passionne, c’est de comprendre ce qui se passe derrière les écrans et de faire en sorte que les systèmes fonctionnent, souvent sans qu’on y pense. 
                  </p>
                  <p>
                   C’est ce qui m’a naturellement conduit vers <span className="text-[#F7F7F5] font-medium">l’administration systèmes et réseaux, l’IT</span>, et, plus largement, tout ce qui touche aux technologies informatiques. J’aime configurer, expérimenter, résoudre des problèmes et automatiser ce qui peut l’être. Mon terrain de jeu va de <span className="text-[#F7F7F5] font-medium"> Windows Server et Linux à la virtualisation, aux réseaux, à la programmation</span> et aux outils qui rendent les infrastructures plus fiables.
                  </p>
                  <p>
                    En parallèle, je continue à apprendre et à me challenger à travers des projets et des formations. Lauréat du prix Networking Academy Learn-A-Thon 2025 et Learn-A-Thon 2026. Deux expériences qui illustrent une chose essentielle pour moi : l’apprentissage ne s’arrête jamais.
                  </p>
                  <p>
                    <span className="text-[#F7F7F5] font-medium">Bienvenue sur mon portfolio. Je suis Cherubin Tshienda, alias MANDRIVA.</span>
                  </p>
                </>
              )}
            </div>
          </FadeIn>

          {/* Right Column (7 cols): Work Experience */}
          <FadeIn delay={0.2} direction="left" className="lg:col-span-7 flex flex-col space-y-6 lg:pl-4">
            <div className="flex items-center justify-between pb-4 border-b border-[#202633]">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[#12151B] border border-[#202633] text-[#C8FF3D]">
                  <Briefcase size={20} />
                </div>
                <h3 className="text-2xl font-bold text-[#F7F7F5] tracking-tight">
                  {t.about.experienceTitle}
                </h3>
              </div>
              <span className="text-xs font-mono text-[#C8FF3D] bg-[#12151B] px-3 py-1.5 rounded-lg border border-[#202633]">
                {t.about.experienceBadge}
              </span>
            </div>

            {/* Timeline with staggered fade in for each experience item */}
            <div className="relative pl-6 sm:pl-8 border-l-2 border-[#202633] space-y-10 pt-2">
              {experiences.map((exp, idx) => (
                <FadeIn key={exp.id} delay={0.15 + idx * 0.1} direction="up" className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#0B0D10] border-2 border-[#C8FF3D] group-hover:scale-125 transition-transform duration-300"></div>

                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h4 className="text-lg font-bold text-[#F7F7F5] group-hover:text-[#C8FF3D] transition-colors">
                      {exp.role}
                    </h4>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C8FF3D] bg-[#12151B] px-2.5 py-1 rounded-md border border-[#202633] w-fit">
                      <Calendar size={12} />
                      {exp.period}
                    </span>
                  </div>

                  {/* Company */}
                  <div className="text-sm font-semibold text-[#A6A9AD] mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF3D]"></span>
                    <span>{exp.company}</span>
                  </div>

                  {/* Responsibilities list */}
                  <ul className="space-y-2.5 text-sm text-[#A6A9AD]">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-[#C8FF3D] mt-1 text-xs">&#9656;</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              ))}
            </div>
          </FadeIn>

        </div>

      </div>
    </section>
  );
};

export default About;
