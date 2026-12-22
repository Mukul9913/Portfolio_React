import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, BookOpen } from 'lucide-react';

const EducationCertifications: React.FC = () => {
  return (
    <section
      id="education"
      className="py-24 bg-[var(--bg-secondary)] transition-colors duration-300"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.15 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-cyan-400">
              Credentials
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-slate-900 dark:text-white">
              Education &amp; Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, amount: 0.2 }}
              className="glass-card rounded-2xl p-8 hover:border-sky-600/40 dark:hover:border-cyan-400/40 transition-colors"
            >
              <div className="flex items-center gap-3.5 mb-6">
                <div className="p-3 rounded-xl bg-sky-500/15 dark:bg-cyan-400/15 text-sky-600 dark:text-cyan-400">
                  <GraduationCap className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Education
                </h3>
              </div>

              <div className="relative pl-6 border-l-2 border-sky-600 dark:border-cyan-400">
                <div
                  aria-hidden="true"
                  className="absolute w-3 h-3 bg-sky-600 dark:bg-cyan-400 rounded-full -left-[7px] top-1.5"
                />
                <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Bachelor of Science (Electronics)
                </h4>
                <p className="text-sky-600 dark:text-cyan-400 font-medium text-sm mt-1">
                  Devi Ahilya Vishwavidyalaya (DAVV)
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-2 flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1.5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
                  2019 – 2021
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1.5 flex items-center">
                  <BookOpen className="w-3.5 h-3.5 mr-1.5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
                  Indore, Madhya Pradesh
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="glass-card rounded-2xl p-8 hover:border-sky-600/40 dark:hover:border-cyan-400/40 transition-colors"
            >
              <div className="flex items-center gap-3.5 mb-6">
                <div className="p-3 rounded-xl bg-sky-500/15 dark:bg-cyan-400/15 text-sky-600 dark:text-cyan-400">
                  <Award className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Certifications &amp; Achievements
                </h3>
              </div>

              <div className="space-y-6">
                <div className="relative pl-6 border-l-2 border-sky-600 dark:border-cyan-400">
                  <div
                    aria-hidden="true"
                    className="absolute w-3 h-3 bg-sky-600 dark:bg-cyan-400 rounded-full -left-[7px] top-1.5"
                  />
                  <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Best Team Lead Award
                  </h4>
                  <p className="text-sky-600 dark:text-cyan-400 font-medium text-sm mt-1">
                    InfoBeans Foundation Training Program
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-1.5 flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1.5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
                    2022
                  </p>
                </div>

                <div className="relative pl-6 border-l-2 border-sky-600 dark:border-cyan-400">
                  <div
                    aria-hidden="true"
                    className="absolute w-3 h-3 bg-sky-600 dark:bg-cyan-400 rounded-full -left-[7px] top-1.5"
                  />
                  <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    TCS iON Career Edge – Young Professional Certification
                  </h4>
                  <p className="text-sky-600 dark:text-cyan-400 font-medium text-sm mt-1">TCS iON</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationCertifications;
