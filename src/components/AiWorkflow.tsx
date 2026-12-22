import React from 'react';
import { motion } from 'framer-motion';
import { Bot, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const AiWorkflow: React.FC = () => {
  return (
    <section
      aria-labelledby="ai-workflow-heading"
      className="py-16 bg-[var(--bg-secondary)] transition-colors duration-300"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.25 }}
          className="max-w-4xl mx-auto glass-card rounded-3xl p-8 sm:p-10 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-sky-500/10 dark:bg-cyan-400/10 blur-3xl pointer-events-none"
          />

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">
            <div className="p-3.5 rounded-2xl bg-sky-500/15 dark:bg-cyan-400/15 text-sky-600 dark:text-cyan-400 shrink-0">
              <Bot className="w-7 h-7" aria-hidden="true" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-cyan-400 mb-1.5">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Engineering Workflow</span>
              </div>
              <h2
                id="ai-workflow-heading"
                className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-2.5"
              >
                {PROFILE.aiWorkflow.heading}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {PROFILE.aiWorkflow.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {PROFILE.aiWorkflow.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-sky-500/15 dark:bg-cyan-400/15 text-slate-800 dark:text-cyan-400 border border-sky-600/25 dark:border-cyan-400/25"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AiWorkflow;
