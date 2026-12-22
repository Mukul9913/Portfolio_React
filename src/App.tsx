import React from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import AiWorkflow from './components/AiWorkflow';
import Projects from './components/Projects';
import EducationCertifications from './components/EducationCertifications';
import Contact from './components/Contact';
import { PROFILE } from './data/portfolioData';

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300 bg-grain">
          <ScrollProgress />
          <CustomCursor />
          <Header />

          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <Hero />
            <Experience />
            <Skills />
            <AiWorkflow />
            <Projects />
            <EducationCertifications />
            <Contact />
          </motion.main>

          <footer className="border-t border-slate-200/70 dark:border-slate-800/80 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
            <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
              <p>
                © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
              </p>
              <p>{PROFILE.location}</p>
            </div>
          </footer>
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
