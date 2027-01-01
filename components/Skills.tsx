import React from 'react';
import { SKILLS } from '../constants';
import { Skill } from '../types';
import { Terminal, Network, Cpu, Activity, Check } from 'lucide-react';
import FadeIn from './FadeIn';
import { useLanguage } from '../context/LanguageContext';

const Skills: React.FC = () => {
  const { language, t } = useLanguage();

  // Group skills by category
  const categories: Record<string, Skill[]> = SKILLS.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const categoryMeta: Record<string, { title: string; subtitle: string; icon: React.ReactNode }> = {
    system: {
      title: language === 'en' ? "Systems & Operating Systems" : "Systèmes & OS",
      subtitle: language === 'en' ? "Windows Server, Linux & Hypervisors" : "Windows Server, Linux & Hyperviseurs",
      icon: <Terminal size={20} className="text-[#C8FF3D]" />
    },
    network: {
      title: language === 'en' ? "Networking & Security" : "Réseaux & Sécurité",
      subtitle: language === 'en' ? "Switching, routing, topology sims & protocols" : "Commutation, routage, simulateurs & protocoles",
      icon: <Network size={20} className="text-[#C8FF3D]" />
    },
    devops: {
      title: language === 'en' ? "DevOps & Automation" : "DevOps & Automation",
      subtitle: language === 'en' ? "Infrastructure as Code & administrative scripting" : "Infrastructure as Code & scripts d'administration",
      icon: <Cpu size={20} className="text-[#C8FF3D]" />
    },
    monitoring: {
      title: language === 'en' ? "Observability & Alerting" : "Supervision & Alerting",
      subtitle: language === 'en' ? "Telemetry, real-time metrics & proactive triggers" : "Observabilité, télémétrie & métriques temps réel",
      icon: <Activity size={20} className="text-[#C8FF3D]" />
    }
  };

  return (
    <section id="skills" className="py-24 bg-[#0B0D10] text-[#F7F7F5] relative scroll-mt-16 border-t border-[#202633]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with FadeIn */}
        <FadeIn className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F7F7F5]">
            {t.skills.title} <span className="text-[#C8FF3D]">{t.skills.expertiseHighlight}</span>
          </h2>
          <div className="w-16 h-1 bg-[#C8FF3D] mx-auto rounded-full mt-4"></div>
          <p className="mt-4 text-[#A6A9AD] max-w-2xl mx-auto text-base sm:text-lg">
            {t.skills.subtitle}
          </p>
        </FadeIn>

        {/* Categories Grid with Staggered FadeIn */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(categories).map(([catKey, skills], index) => {
            const meta = categoryMeta[catKey] || {
              title: catKey,
              subtitle: "Compétences",
              icon: <Terminal size={20} className="text-[#C8FF3D]" />
            };

            return (
              <FadeIn 
                key={catKey}
                delay={0.1 + index * 0.12}
                direction="up"
              >
                <div 
                  className="h-full bg-[#12151B] p-6 sm:p-8 rounded-2xl border border-[#202633] hover:border-[#C8FF3D]/40 transition-all duration-300 shadow-lg flex flex-col justify-between group"
                >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center justify-between pb-5 border-b border-[#202633] mb-6">
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-[#181D26] border border-[#202633] flex items-center justify-center group-hover:border-[#C8FF3D]/40 transition-colors">
                          {meta.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-[#F7F7F5] group-hover:text-[#C8FF3D] transition-colors">
                            {meta.title}
                          </h3>
                          <p className="text-xs text-[#A6A9AD] font-mono mt-0.5">
                            {meta.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-mono text-[#C8FF3D] px-2.5 py-1 rounded-md bg-[#181D26] border border-[#202633]">
                        {skills.length} techs
                      </span>
                    </div>

                    {/* Skills Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {skills.map((skill) => (
                        <div 
                          key={skill.name} 
                          className="flex items-center justify-between p-3.5 rounded-xl bg-[#181D26]/70 border border-[#202633] hover:border-[#C8FF3D]/60 hover:bg-[#181D26] transition-all duration-200"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-[#C8FF3D] shrink-0">
                              {skill.icon}
                            </span>
                            <span className="text-sm font-medium text-[#F7F7F5] truncate">
                              {language === 'en' && skill.nameEn ? skill.nameEn : skill.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 ml-2 shrink-0">
                            <span className="text-xs font-mono text-[#C8FF3D] font-bold">
                              {skill.level}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Level Bar Indicator */}
                  <div className="mt-6 pt-5 border-t border-[#202633] flex items-center justify-between text-xs font-mono text-[#A6A9AD]">
                    <span className="flex items-center gap-1.5">
                      <Check size={14} className="text-[#C8FF3D]" />
                      {t.skills.validated}
                    </span>
                    <span className="text-[#C8FF3D]">Production Ready</span>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
