import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, FolderGit2, Briefcase, Star } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  skills: string[];
  year: string;
  role: string;
  image: string;
  type: 'experience' | 'notable';
  links: {
    github: string;
  };
}

const Projects = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'experience' | 'notable'>('all');

  const projects: Project[] = [
    {
      title: "TripBuddy – Property & Car Rental Platform",
      description: "Developed a multi-role rental marketplace (Guests, Hosts, Car Hosts, Admins, Super Admins) supporting property and vehicle rentals. Built end-to-end booking workflows (reservations, driver assignments, wishlists), integrated OTP authentication, Google OAuth, RBAC, and Stripe PaymentIntent APIs. Created real-time Socket.IO chat and geolocation-based search.",
      skills: ["React.js", "Node.js", "MongoDB", "Redux Toolkit", "Socket.IO", "Stripe"],
      year: "2023 - Present",
      role: "Full Stack Developer",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
      type: "experience",
      links: {
        github: "https://github.com/Mukul9913"
      }
    },
    {
      title: "N8N Multi-Tenant Automation SaaS",
      description: "Transformed N8N Community Edition into a scalable multi-tenant SaaS platform with tenant-based data isolation. Developed user invitation workflows, execution tracking, usage limits, and subscription features with scalable PostgreSQL schemas.",
      skills: ["Node.js", "PostgreSQL", "n8n", "SaaS Automation"],
      year: "2024",
      role: "Full Stack Developer",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      type: "experience",
      links: {
        github: "https://github.com/Mukul9913"
      }
    },
    {
      title: "Gondli Wellness Platform",
      description: "Developed a wellness platform connecting 500+ service providers with Google Maps-based location search and AWS S3 media storage. Built optimized, responsive UIs using Next.js with server-side rendering for improved SEO and performance.",
      skills: ["Next.js", "React.js", "AWS S3", "Google Maps API", "Tailwind CSS"],
      year: "2023 - 2024",
      role: "Full Stack Developer",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
      type: "experience",
      links: {
        github: "https://github.com/Mukul9913"
      }
    },
    {
      title: "ABDM Healthcare Integration",
      description: "Developed secure APIs for ABDM Milestone 2 & 3 healthcare integrations with encrypted health record linking. Implemented consent management workflows, Fedilus CLI encryption, and Swagger API documentation aligned with ABDM standards.",
      skills: ["Node.js", "PostgreSQL", "Swagger", "Fedilus CLI", "API Security"],
      year: "2023 - 2024",
      role: "Full Stack Developer",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      type: "experience",
      links: {
        github: "https://github.com/Mukul9913"
      }
    },
    {
      title: "Hair Treatment CMS",
      description: "Role-based CMS for Admins, Doctors, and Patients with blog management, support ticket workflows, and patient interaction features. Developed secure databases using PostgreSQL.",
      skills: ["React.js", "Node.js", "PostgreSQL", "CMS Dashboard"],
      year: "2024",
      role: "Full Stack Developer",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      type: "notable",
      links: {
        github: "https://github.com/Mukul9913"
      }
    },
    {
      title: "AI Wellbeing & Career Chatbot",
      description: "Intuitive UI for AI-powered wellbeing and career assistance with post-chat recommendations and resource management. Built using conversational state logic and fast response rendering.",
      skills: ["React.js", "Node.js", "AI Chatbot", "UI/UX Design"],
      year: "2023",
      role: "Full Stack Developer",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&w=800&q=80",
      type: "notable",
      links: {
        github: "https://github.com/Mukul9913"
      }
    },
    {
      title: "Salon Management System",
      description: "Appointment management with QR-based booking workflows and dashboard modules for salon owners and staff. Built with robust MERN Stack technologies.",
      skills: ["MERN Stack", "QR Booking", "Dashboard UI"],
      year: "2023",
      role: "Full Stack Developer",
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
      type: "notable",
      links: {
        github: "https://github.com/Mukul9913"
      }
    },
    {
      title: "Import-Export Analytics Platform",
      description: "Developed analytics dashboards, collaboration modules, role-based access management, and Stripe subscription management for global trade metrics.",
      skills: ["MERN Stack", "Stripe", "Data Analytics", "RBAC"],
      year: "2023",
      role: "Full Stack Developer",
      image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80",
      type: "experience",
      links: {
        github: "https://github.com/Mukul9913"
      }
    }
  ];

  const filteredProjects = projects.filter(
    (project) => activeTab === 'all' || project.type === activeTab
  );

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-200">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-6 dark:text-white">Projects</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-xl mx-auto">
            A showcase of enterprise applications, SaaS platforms, and notable projects built across the full stack.
          </p>

          {/* Filter Tabs */}
          <div className="flex justify-center space-x-4 mb-12">
            {[
              { id: 'all', label: 'All Projects', icon: FolderGit2 },
              { id: 'experience', label: 'Experience Projects', icon: Briefcase },
              { id: 'notable', label: 'Notable Projects', icon: Star }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Grid Layout with framer-motion */}
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={project.title}
                  className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col justify-between hover:shadow-xl transition-shadow"
                >
                  <div>
                    {/* Project Image */}
                    <div className="relative h-48 overflow-hidden group">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-gray-700">
                        {project.year}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          project.type === 'experience'
                            ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300'
                            : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300'
                        }`}>
                          {project.type === 'experience' ? 'Web N Soft Solution' : 'Notable'}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 font-medium">
                        {project.role}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-4">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Skills & Action Links */}
                  <div className="p-6 pt-0">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-4">
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-sm font-semibold text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        Code Base
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;