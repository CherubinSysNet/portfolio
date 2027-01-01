import React, { useState } from 'react';
import { getLocalizedProjects } from '../constants';
import { Github, ExternalLink, Eye, Layers } from 'lucide-react';
import { Project } from '../types';
import FadeIn from './FadeIn';
import ProjectModal from './ProjectModal';
import { useLanguage } from '../context/LanguageContext';

const Projects: React.FC = () => {
  const { language, t } = useLanguage();
  const projects = getLocalizedProjects(language);

  const [selectedCategoryKey, setSelectedCategoryKey] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const categoryOptions = [
    { key: 'all', label: t.projects.all },
    { key: 'system', label: language === 'en' ? 'Systems & Networks' : 'Systèmes & Réseaux', matchFr: 'Systèmes & Réseaux' },
    { key: 'devops', label: language === 'en' ? 'Automation & DevOps' : 'Automatisation & DevOps', matchFr: 'Automatisation & DevOps' },
    { key: 'monitoring', label: language === 'en' ? 'Observability & Monitoring' : 'Supervision & Monitoring', matchFr: 'Supervision & Monitoring' },
  ];

  const filteredProjects = selectedCategoryKey === 'all'
    ? projects
    : projects.filter((p) => {
        const selectedOpt = categoryOptions.find(opt => opt.key === selectedCategoryKey);
        if (!selectedOpt) return true;
        return p.category === selectedOpt.matchFr || p.categoryEn === selectedOpt.matchFr || p.category === selectedOpt.label;
      });

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section id="projects" className="py-24 bg-[#0B0D10] text-[#F7F7F5] relative scroll-mt-16 border-t border-[#202633]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F7F7F5]">
            {t.projects.title} <span className="text-[#C8FF3D]">{t.projects.realizedHighlight}</span>
          </h2>
          <div className="w-16 h-1 bg-[#C8FF3D] mx-auto rounded-full mt-4"></div>
          <p className="mt-4 text-[#A6A9AD] max-w-2xl mx-auto text-base sm:text-lg">
            {t.projects.subtitle}
          </p>
        </FadeIn>

        {/* Category Filter Pills */}
        <FadeIn delay={0.1} className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categoryOptions.map((option) => {
            const count = option.key === 'all'
              ? projects.length
              : projects.filter((p) => p.category === option.matchFr || p.categoryEn === option.matchFr || p.category === option.label).length;
            const isActive = selectedCategoryKey === option.key;

            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setSelectedCategoryKey(option.key)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-200 border flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#C8FF3D] text-[#0B0D10] border-[#C8FF3D] shadow-[0_0_15px_rgba(200,255,61,0.25)]'
                    : 'bg-[#12151B] text-[#A6A9AD] border-[#202633] hover:border-[#C8FF3D]/50 hover:text-[#F7F7F5]'
                }`}
              >
                <span>{option.label}</span>
                <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                  isActive ? 'bg-[#0B0D10] text-[#C8FF3D]' : 'bg-[#181D26] text-[#A6A9AD]'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </FadeIn>

        {/* All Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => (
            <FadeIn 
              key={project.id}
              delay={0.05 * (index + 1)}
              direction="up"
              className="h-full"
            >
              <div 
                className="group bg-[#12151B] rounded-2xl overflow-hidden border border-[#202633] hover:border-[#C8FF3D] transition-all duration-300 hover:shadow-[0_0_25px_rgba(200,255,61,0.12)] flex flex-col h-full cursor-pointer"
                onClick={() => handleOpenModal(project)}
              >
                {/* Project Image Banner */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-[#0B0D10] border-b border-[#202633]">
                  <div className="absolute inset-0 bg-[#0B0D10]/20 group-hover:bg-transparent transition-all z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category Pill Overlay */}
                  {project.category && (
                    <div className="absolute top-3 left-3 z-20">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[#0B0D10]/85 backdrop-blur-md text-[#C8FF3D] border border-[#202633]">
                        {language === 'en' && project.categoryEn ? project.categoryEn : project.category}
                      </span>
                    </div>
                  )}
                  {/* View Details Hint on hover */}
                  <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-[#0B0D10]/40 backdrop-blur-xs pointer-events-none">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0B0D10]/90 text-[#C8FF3D] text-xs font-mono font-bold border border-[#C8FF3D]/50 shadow-lg">
                      <Eye size={14} />
                      <span>{t.projects.viewDetails}</span>
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-3 gap-3">
                    <h3 className="text-lg font-bold text-[#F7F7F5] group-hover:text-[#C8FF3D] transition-colors leading-snug">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-[#A6A9AD] text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#202633]/80 mb-5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span 
                        key={tag} 
                        className="px-2.5 py-0.5 text-[11px] font-mono font-medium text-[#C8FF3D] bg-[#181D26] rounded-md border border-[#202633]"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-0.5 text-[11px] font-mono text-[#A6A9AD] bg-[#181D26] rounded-md border border-[#202633]">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Action Bar */}
                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenModal(project);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#C8FF3D] hover:text-white transition-colors cursor-pointer"
                    >
                      <Layers size={14} />
                      <span>{t.projects.viewArchitecture}</span>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                      {project.github && project.github !== '#' && (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="p-2 rounded-lg bg-[#181D26] border border-[#202633] text-[#A6A9AD] hover:text-[#0B0D10] hover:bg-[#C8FF3D] hover:border-[#C8FF3D] transition-colors" 
                          title="Code Source"
                        >
                          <Github size={15} />
                        </a>
                      )}
                      {project.link && (
                        <a 
                          href={project.link} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="p-2 rounded-lg bg-[#181D26] border border-[#202633] text-[#A6A9AD] hover:text-[#0B0D10] hover:bg-[#C8FF3D] hover:border-[#C8FF3D] transition-colors" 
                          title="Démonstration"
                        >
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>

      {/* Project Details Inspection Modal */}
      <ProjectModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default Projects;
