import React, { useEffect, useState } from 'react';
import { Project } from '../types';
import { X, Github, ExternalLink, CheckCircle2, Server, Layers, BarChart2, Play, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  const { language, t } = useLanguage();
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        // Si la vidéo est ouverte, ESC ferme d'abord la vidéo
        if (showVideo) {
          setShowVideo(false);
        } else {
          onClose();
        }
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, showVideo]);

  // Reset la vidéo quand on ferme / change de projet
  useEffect(() => {
    setShowVideo(false);
  }, [project?.id, isOpen]);

  if (!project) return null;

  const currentTitle = (language === 'en' && project.titleEn) ? project.titleEn : project.title;
  const currentCategory = (language === 'en' && project.categoryEn) ? project.categoryEn : project.category;
  const currentFullDesc = (language === 'en' && project.fullDescriptionEn)
    ? project.fullDescriptionEn
    : (project.fullDescription || project.description);
  const currentFeatures = (language === 'en' && project.featuresEn) ? project.featuresEn : project.features;
  const currentArchitecture = (language === 'en' && project.architectureEn) ? project.architectureEn : project.architecture;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
          aria-labelledby="modal-project-title"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#0B0D10]/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`relative w-full max-h-[92vh] flex flex-col bg-[#12151B] border border-[#202633] hover:border-[#C8FF3D]/50 rounded-2xl shadow-2xl overflow-hidden z-10 my-auto transition-all duration-300 ${
              showVideo ? 'max-w-6xl' : 'max-w-4xl'
            }`}
          >
            {/* Modal Header Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#202633] bg-[#0E1116] sticky top-0 z-20">
              <div className="flex items-center gap-3">
                {showVideo ? (
                  <button
                    type="button"
                    onClick={() => setShowVideo(false)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#181D26] hover:bg-[#C8FF3D] text-[#F7F7F5] hover:text-[#0B0D10] border border-[#202633] hover:border-[#C8FF3D] text-xs font-mono font-semibold transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                    <span>Retour au projet</span>
                  </button>
                ) : (
                  <>
                    {currentCategory && (
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#181D26] text-[#C8FF3D] border border-[#202633]">
                        {currentCategory}
                      </span>
                    )}
                    <span className="text-xs font-mono text-[#A6A9AD] hidden sm:inline">
                      {t.projects.modalDetails}
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-[#181D26] hover:bg-[#C8FF3D] text-[#A6A9AD] hover:text-[#0B0D10] border border-[#202633] hover:border-[#C8FF3D] transition-colors cursor-pointer"
                aria-label="Fermer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-8 custom-scrollbar">

              {/* ==================== MODE VIDÉO ==================== */}
              {showVideo && project.video ? (
                <div className="space-y-6">
                  {/* Lecteur vidéo plein largeur, ratio 16:9 */}
                  <div className="relative w-full h-[80vh] bg-black rounded-xl overflow-hidden border border-[#202633]">
                    <iframe
                      src={project.video}
                      title={`${currentTitle} - Vidéo`}
                      className="absolute inset-0 w-full h-full"
                      allow="autoplay; encrypted-media; fullscreen"
                      allowFullScreen
                      style={{ border: 0 }}
                    />
                  </div>

                  {/* Titre + description courte sous la vidéo */}
                  <div className="space-y-3">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#F7F7F5] tracking-tight">
                      {currentTitle}
                    </h2>
                    <p className="text-[#A6A9AD] text-sm sm:text-base leading-relaxed">
                      {currentFullDesc}
                    </p>
                  </div>
                </div>
              ) : (
                /* ==================== MODE NORMAL ==================== */
                <>
                  {/* Project Image Banner */}
                  <div className="relative rounded-xl overflow-hidden border border-[#202633] bg-[#0B0D10]">
                    <img
                      src={project.image}
                      alt={currentTitle}
                      className="w-full h-64 sm:h-80 md:h-96 object-contain bg-[#0B0D10]/80 p-2"
                    />
                  </div>

                  {/* Title & Quick Actions */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#202633]">
                    <div className="space-y-1">
                      <h2
                        id="modal-project-title"
                        className="text-2xl sm:text-3xl font-extrabold text-[#F7F7F5] tracking-tight"
                      >
                        {currentTitle}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      {/* Bouton Vidéo */}
                      {project.video && (
                        <button
                          type="button"
                          onClick={() => setShowVideo(true)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C8FF3D] text-[#0B0D10] hover:bg-[#B5F025] text-xs font-mono font-bold transition-all shadow-[0_0_15px_rgba(200,255,61,0.2)] cursor-pointer"
                        >
                          <Play size={16} />
                          <span>Voir la démo</span>
                        </button>
                      )}

                      {project.github && project.github !== '#' && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#181D26] hover:bg-[#C8FF3D] text-[#F7F7F5] hover:text-[#0B0D10] border border-[#202633] hover:border-[#C8FF3D] text-xs font-mono font-bold transition-all"
                        >
                          <Github size={16} />
                          <span>{t.projects.sourceCode}</span>
                        </a>
                      )}

                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#181D26] text-[#C8FF3D] hover:bg-[#C8FF3D] hover:text-[#0B0D10] border border-[#202633] hover:border-[#C8FF3D] text-xs font-mono font-bold transition-all"
                        >
                          <ExternalLink size={16} />
                          <span>{t.projects.liveDemo}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Overview / Full Description */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-mono uppercase tracking-wider text-[#C8FF3D] font-bold flex items-center gap-2">
                      <Layers size={16} />
                      {t.projects.overviewTitle}
                    </h3>
                    <p className="text-[#A6A9AD] text-sm sm:text-base leading-relaxed">
                      {currentFullDesc}
                    </p>
                  </div>

                  {/* Metrics Grid */}
                  {project.metrics && project.metrics.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-mono uppercase tracking-wider text-[#C8FF3D] font-bold flex items-center gap-2">
                        <BarChart2 size={16} />
                        {t.projects.keyMetrics}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {project.metrics.map((metric, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-xl bg-[#0B0D10] border border-[#202633] flex flex-col justify-center"
                          >
                            <span className="text-xs font-mono text-[#A6A9AD] uppercase tracking-wide">
                              {language === 'en' && metric.labelEn ? metric.labelEn : metric.label}
                            </span>
                            <span className="text-base sm:text-lg font-bold text-[#C8FF3D] mt-1 font-mono">
                              {language === 'en' && metric.valueEn ? metric.valueEn : metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Features */}
                  {currentFeatures && currentFeatures.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-mono uppercase tracking-wider text-[#C8FF3D] font-bold flex items-center gap-2">
                        <CheckCircle2 size={16} />
                        {t.projects.techFeatures}
                      </h3>
                      <div className="grid grid-cols-1 gap-2.5">
                        {currentFeatures.map((feature, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 p-3 rounded-lg bg-[#0B0D10]/60 border border-[#202633]/60 text-sm text-[#F7F7F5]"
                          >
                            <CheckCircle2 size={16} className="text-[#C8FF3D] shrink-0 mt-0.5" />
                            <span className="text-sm text-[#A6A9AD] leading-relaxed">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Architecture */}
                  {currentArchitecture && currentArchitecture.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-mono uppercase tracking-wider text-[#C8FF3D] font-bold flex items-center gap-2">
                        <Server size={16} />
                        {t.projects.techArchitecture}
                      </h3>
                      <div className="p-4 rounded-xl bg-[#0B0D10] border border-[#202633] space-y-2 font-mono text-xs text-[#A6A9AD]">
                        {currentArchitecture.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <span className="text-[#C8FF3D] font-bold">&bull;</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tech Stack Tags */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-[#A6A9AD]">
                      {t.projects.techStack}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-mono font-medium text-[#C8FF3D] bg-[#181D26] rounded-lg border border-[#202633]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}

            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-[#202633] bg-[#0E1116] flex items-center justify-end sticky bottom-0 z-20">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-[#181D26] hover:bg-[#202633] text-[#F7F7F5] border border-[#202633] text-xs font-mono font-semibold transition-colors cursor-pointer"
              >
                {t.projects.close}
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;