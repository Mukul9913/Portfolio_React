import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-scroll';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Download,
  ArrowDownRight,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

/**
 * Magnetic wrapper that subtly pulls CTA buttons toward the cursor on desktop.
 */
const MagneticButton: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setPos({ x, y });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Animated number counter that counts up when first scrolled into view.
 */
const AnimatedCounter: React.FC<{ target: number; suffix?: string; label: string }> = ({
  target,
  suffix = '',
  label,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frame = 0;
    const totalFrames = 28;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      setCount(Math.round(target * progress));
      if (frame >= totalFrames) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref} className="glass-card rounded-2xl px-5 py-4">
      <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
        {count}
        <span className="text-sky-600 dark:text-cyan-400">{suffix}</span>
      </div>
      <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">{label}</div>
    </div>
  );
};

const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter / rotating role effect
  useEffect(() => {
    const currentRole = PROFILE.rotatingRoles[roleIndex];
    const speed = isDeleting ? 36 : 68;

    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.slice(0, displayedRole.length + 1);
        setDisplayedRole(next);
        if (next === currentRole) {
          window.setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        const next = currentRole.slice(0, displayedRole.length - 1);
        setDisplayedRole(next);
        if (next === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timeout);
  }, [displayedRole, isDeleting, roleIndex]);

  const nameWords = PROFILE.name.split(' ');

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Animated gradient mesh background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 35, 0], y: [0, -25, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-sky-500/15 dark:bg-cyan-400/15 blur-[110px]"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full bg-indigo-500/15 blur-[120px]"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          {/* Left column */}
          <div className="lg:w-7/12 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 mb-6"
            >
              <MapPin className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
              <span>{PROFILE.location}</span>
              <span className="text-slate-400 dark:text-slate-600">•</span>
              <span className="text-sky-600 dark:text-cyan-400 font-semibold">{PROFILE.experienceLabel}</span>
            </motion.div>

            {/* Split-text headline reveal */}
            <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-4 leading-[1.05]">
              {nameWords.map((word, wIdx) => (
                <span key={word} className="inline-block mr-3 sm:mr-4 overflow-hidden align-bottom">
                  <motion.span
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 * wIdx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Typing / rotating role text */}
            <div className="min-h-[2.5rem] flex items-center justify-center lg:justify-start mb-6">
              <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold text-sky-600 dark:text-cyan-400">
                {displayedRole}
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-6 sm:h-7 bg-sky-600 dark:bg-cyan-400 ml-1 align-middle animate-pulse"
                />
              </h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <MagneticButton>
                <Link
                  to="projects"
                  smooth={true}
                  offset={-80}
                  duration={500}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-semibold text-sm sm:text-base transition-colors cursor-pointer shadow-lg shadow-cyan-500/25"
                >
                  Explore Projects
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={PROFILE.resumeUrl}
                  download="Mukul_Dixit_Resume.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass-card font-semibold text-sm sm:text-base text-slate-800 dark:text-white hover:border-sky-600/60 dark:hover:border-cyan-400/60 transition-colors"
                >
                  <Download className="w-4 h-4 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
                  Download Resume
                </a>
              </MagneticButton>

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mukul Dixit GitHub profile"
                  className="p-3 rounded-full glass-card text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-cyan-400 hover:border-sky-600/50 dark:hover:border-cyan-400/50 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mukul Dixit LinkedIn profile"
                  className="p-3 rounded-full glass-card text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-cyan-400 hover:border-sky-600/50 dark:hover:border-cyan-400/50 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Mukul Dixit"
                  className="p-3 rounded-full glass-card text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-cyan-400 hover:border-sky-600/50 dark:hover:border-cyan-400/50 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href={PROFILE.phoneHref}
                  aria-label="Call Mukul Dixit"
                  className="p-3 rounded-full glass-card text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-cyan-400 hover:border-sky-600/50 dark:hover:border-cyan-400/50 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Animated counters */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-xl mx-auto lg:mx-0">
              <AnimatedCounter target={PROFILE.experienceYears} suffix="+" label="Years Experience" />
              <AnimatedCounter target={PROJECTS.length} label="Projects Delivered" />
              <div className="col-span-2 sm:col-span-1 glass-card rounded-2xl px-5 py-4 flex flex-col justify-center">
                <div className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  MERN + SaaS
                </div>
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                  Multi-Tenant Focus
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Profile avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:w-5/12 flex justify-center"
          >
            <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-gradient-to-tr from-cyan-400/30 via-indigo-500/20 to-transparent blur-2xl"
              />
              <div className="relative w-full h-full rounded-full p-1.5 glass-card">
                <img
                  src="/profile.jpg"
                  alt="Mukul Dixit - Full Stack MERN Developer"
                  width={320}
                  height={320}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-2 rounded-full border border-dashed border-sky-600/40 dark:border-cyan-400/40 pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
