import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Globe,
  Server,
  Cloud,
  Wrench,
  Sparkles,
} from 'lucide-react';

interface SkillCardProps {
  category: string;
  skills: string[];
  index: number;
}

const getIconForCategory = (category: string) => {
  switch (category) {
    case 'Frontend':
      return <Globe className="w-5 h-5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />;
    case 'Backend':
      return <Server className="w-5 h-5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />;
    case 'Databases':
      return <Database className="w-5 h-5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />;
    case 'Cloud & DevOps':
      return <Cloud className="w-5 h-5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />;
    case 'Tools & Integrations':
      return <Wrench className="w-5 h-5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />;
    case 'AI-Assisted Development':
      return <Sparkles className="w-5 h-5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />;
    default:
      return <Code2 className="w-5 h-5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />;
  }
};

const getLogoForSkill = (skill: string): string | null => {
  const logos: Record<string, string> = {
    HTML5: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    CSS3: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    'JavaScript (ES6+)':
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    'React.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    'Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    'Vue.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
    'Redux Toolkit': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg',
    'Tailwind CSS':
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    Bootstrap: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
    'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    'Express.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    PostgreSQL:
      'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    MongoDB: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    MySQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    Docker: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    Git: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    GitHub: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    Postman: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
    Swagger: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg',
  };

  return logos[skill] || null;
};

const SkillCard: React.FC<SkillCardProps> = ({ category, skills, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      viewport={{ once: true, amount: 0.15 }}
      className="glass-card rounded-2xl p-6 hover:border-sky-600/40 dark:hover:border-cyan-400/40 transition-colors"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 rounded-xl bg-sky-500/15 dark:bg-cyan-400/15">{getIconForCategory(category)}</div>
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          {category}
        </h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => {
          const logo = getLogoForSkill(skill);
          return (
            <motion.div
              key={skill}
              whileHover={{ y: -2, scale: 1.03 }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/75 border border-slate-200/70 dark:border-slate-700/60 hover:border-sky-600/50 dark:hover:border-cyan-400/50 transition-colors"
            >
              {logo ? (
                <img
                  src={logo}
                  alt=""
                  aria-hidden="true"
                  width={18}
                  height={18}
                  loading="lazy"
                  decoding="async"
                  className="w-4 h-4 object-contain"
                />
              ) : (
                <Code2 className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
              )}
              <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                {skill}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default SkillCard;
