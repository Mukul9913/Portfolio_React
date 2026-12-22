import React from 'react';
import { motion } from 'framer-motion';
import SkillCard from './SkillCard';
import { SKILL_GROUPS } from '../data/portfolioData';

const MARQUEE_ITEMS = [
  'React.js',
  'Next.js',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'MongoDB',
  'MySQL',
  'Multi-Tenant Architecture',
  'Stripe',
  'Socket.IO',
  'Docker',
  'AWS S3 & EC2',
  'Cursor & Windsurf',
  'Google Antigravity',
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-[var(--bg-primary)] transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.15 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-cyan-400">
            Tech Stack
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-slate-900 dark:text-white">
            Technical Skills
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3">
            Full-stack technologies, multi-tenant database architectures, cloud tooling, and AI-assisted workflows.
          </p>
        </motion.div>

        {/* Animated Marquee */}
        <div
          aria-hidden="true"
          className="relative overflow-hidden py-4 mb-12 border-y border-slate-200/70 dark:border-slate-800/80"
        >
          <div className="animate-marquee gap-4">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="mx-2 px-4 py-1.5 rounded-full glass-card text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Grouped Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, index) => (
            <SkillCard
              key={group.category}
              category={group.category}
              skills={group.skills}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
