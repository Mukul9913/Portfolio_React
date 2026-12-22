import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 80%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-24 bg-[var(--bg-secondary)] transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.15 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-cyan-400">
            Career Timeline
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-slate-900 dark:text-white">
            Work Experience
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3">
            4+ years of shipping multi-tenant SaaS platforms, marketplaces, and production web applications.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative max-w-4xl mx-auto pl-8 sm:pl-12">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-[2px] bg-slate-200 dark:bg-slate-800"
          />
          {/* Scroll-drawn animated vertical line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-[2px] origin-top bg-sky-600 dark:bg-cyan-400"
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.company}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true, amount: 0.2 }}
                className="relative glass-card rounded-2xl p-6 sm:p-8 shadow-sm hover:border-sky-600/40 dark:hover:border-cyan-400/40 transition-colors"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.15rem] sm:-left-[2.65rem] top-8 w-4 h-4 rounded-full bg-sky-600 dark:bg-cyan-400 ring-4 ring-[var(--bg-secondary)]"
                />

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-sky-500/15 dark:bg-cyan-400/15 text-sky-600 dark:text-cyan-400 shrink-0">
                      <Briefcase className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {exp.position}
                      </h3>
                      <p className="text-sky-600 dark:text-cyan-400 font-medium text-sm sm:text-base">{exp.company}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80">
                      <Calendar className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80">
                      <MapPin className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                  {exp.projects.map((proj) => (
                    <li key={proj.name} className="leading-relaxed flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-600 dark:bg-cyan-400 shrink-0"
                      />
                      <span>
                        <strong className="text-slate-900 dark:text-white font-semibold">
                          {proj.name}:
                        </strong>{' '}
                        {proj.summary}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
