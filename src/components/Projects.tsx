import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, FolderGit2, Briefcase, Star, ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

/**
 * Project card with subtle 3D hover tilt, image zoom, animated tech chips, and modal trigger.
 */
const ProjectCard: React.FC<{
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}> = ({ project, onSelect }) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 7, rotateY: x * 7 });
  };

  const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 });

  const isPlaceholderGithub = project.links.github.startsWith('[PLACEHOLDER');

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:border-sky-600/50 dark:hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/5"
    >
      <div>
        <div className="relative h-48 overflow-hidden group bg-slate-200 dark:bg-slate-800">
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            width={480}
            height={192}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

          {project.isPlaceholderImage && (
            <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/90 text-slate-950">
              [PLACEHOLDER] Screenshot
            </span>
          )}

          <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-cyan-400 border border-slate-200/70 dark:border-slate-700/70 backdrop-blur-sm">
            {project.year}
          </span>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                project.type === 'experience'
                  ? 'bg-sky-500/15 dark:bg-cyan-400/15 text-slate-800 dark:text-cyan-400'
                  : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
              }`}
            >
              {project.organization}
            </span>
          </div>

          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-1.5 leading-snug">
            {project.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 font-medium">
            {project.role}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>
        </div>
      </div>

      <div className="p-6 pt-0">
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.skills.map((skill) => (
            <motion.span
              key={skill}
              whileHover={{ y: -1 }}
              className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 rounded-md text-xs font-medium border border-slate-200/60 dark:border-slate-700/60"
            >
              {skill}
            </motion.span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200/70 dark:border-slate-800 pt-4 gap-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1 text-sm font-semibold text-sky-600 dark:text-cyan-400 hover:underline"
          >
            View Highlights
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3">
            {!project.links.live.startsWith('[PLACEHOLDER') && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${project.title}`}
                className="text-slate-500 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            {isPlaceholderGithub ? (
              <span
                title={project.links.github}
                className="inline-flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                [PLACEHOLDER]
              </span>
            ) : (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repository for ${project.title}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                Code
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Projects: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'experience' | 'notable'>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = PROJECTS.filter(
    (project) => activeTab === 'all' || project.type === activeTab
  );

  return (
    <section id="projects" className="py-24 bg-[var(--bg-primary)] transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-cyan-400">
              Selected Work
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-slate-900 dark:text-white">
              Projects
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-3">
              Ordered newest first — multi-tenant SaaS platforms, service &amp; rental marketplaces, healthcare integrations, and full-stack products.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12" role="tablist" aria-label="Filter projects">
            {[
              { id: 'all', label: 'All Projects', icon: FolderGit2 },
              { id: 'experience', label: 'Experience Projects', icon: Briefcase },
              { id: 'notable', label: 'Notable Projects', icon: Star },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id as 'all' | 'experience' | 'notable')}
                  className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-sky-600 text-white dark:bg-cyan-400 dark:text-slate-950 font-semibold shadow-md'
                      : 'glass-card text-slate-600 dark:text-slate-300 hover:border-sky-600/50 dark:hover:border-cyan-400/50'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;
