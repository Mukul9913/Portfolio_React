import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Top viewport scroll progress indicator.
 */
const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-sky-600 dark:bg-cyan-400 z-[60] pointer-events-none"
    />
  );
};

export default ScrollProgress;
