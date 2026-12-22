import React, { useEffect, useState } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Download } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { PROFILE } from '../data/portfolioData';

const MENU_ITEMS = [
  { name: 'Home', to: 'home' },
  { name: 'Experience', to: 'experience' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Education', to: 'education' },
  { name: 'Contact', to: 'contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-[#070b14]/80 backdrop-blur-md border-b border-slate-200/70 dark:border-slate-800/80 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav aria-label="Primary navigation" className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white cursor-pointer flex items-center gap-1.5"
          >
            <span>{PROFILE.shortBrand}</span>
            <span className="w-2 h-2 rounded-full bg-sky-600 dark:bg-cyan-400 inline-block" aria-hidden="true" />
          </Link>

          <div className="hidden md:flex items-center space-x-7">
            {MENU_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                activeClass="!text-sky-600 dark:text-cyan-400 font-semibold"
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-cyan-400 dark:hover:text-cyan-400 cursor-pointer transition-colors"
              >
                {item.name}
              </Link>
            ))}

            <a
              href={PROFILE.resumeUrl}
              download="Mukul_Dixit_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-sky-600 hover:bg-sky-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Resume
            </a>

            <ThemeToggle />
          </div>

          <div className="md:hidden flex items-center space-x-3">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-4 pt-2 border-t border-slate-200/70 dark:border-slate-800/80 glass-card rounded-2xl p-4 space-y-1">
            {MENU_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                activeClass="!text-sky-600 dark:text-cyan-400 font-semibold"
                className="block py-2.5 px-3 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-sky-600 dark:hover:text-cyan-400 cursor-pointer transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <a
              href={PROFILE.resumeUrl}
              download="Mukul_Dixit_Resume.pdf"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-sky-600 hover:bg-sky-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
