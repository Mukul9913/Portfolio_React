import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2, Calendar, Building2 } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const isPlaceholder = (value: string) => value.startsWith('[PLACEHOLDER');

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0d1424] border border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            <div className="relative h-56 sm:h-64 overflow-hidden">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

              {project.isPlaceholderImage && (
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/90 text-slate-950">
                  [PLACEHOLDER] Replace Screenshot
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200 mb-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-500/20 dark:bg-cyan-400/20 text-sky-600 dark:text-cyan-400 border border-sky-600/30 dark:border-cyan-400/30 font-medium">
                    <Building2 className="w-3 h-3" aria-hidden="true" />
                    {project.organization}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-900/70">
                    <Calendar className="w-3 h-3 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
                    {project.year}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white"
                >
                  {project.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-2">
                  Overview
                </h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                  {project.shortDescription}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-2.5">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                {isPlaceholder(project.links.live) ? (
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    Live URL: {project.links.live}
                  </span>
                ) : (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-sky-600 hover:bg-sky-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    Live Demo
                  </a>
                )}

                {isPlaceholder(project.links.github) ? (
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    GitHub: {project.links.github}
                  </span>
                ) : (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold glass-card text-slate-800 dark:text-slate-200 hover:border-sky-600/60 dark:hover:border-cyan-400/60 transition-colors"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    Code Base
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
