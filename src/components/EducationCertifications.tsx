import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, BookOpen } from 'lucide-react';

const EducationCertifications = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-200">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 
            className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white"
            variants={cardVariants}
          >
            Education & Certifications
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Education Card */}
            <motion.div
              variants={cardVariants}
              className="bg-white dark:bg-gray-700 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-600 hover:shadow-2xl transition-shadow"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl mr-4">
                  <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">Education</h3>
              </div>

              <div className="space-y-6">
                <div className="relative pl-6 border-l-2 border-blue-500 dark:border-blue-400">
                  <div className="absolute w-3 h-3 bg-blue-500 dark:bg-blue-400 rounded-full -left-[7px] top-1.5" />
                  <h4 className="text-lg font-bold text-gray-800 dark:text-white">
                    Bachelor of Science (Electronics)
                  </h4>
                  <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mt-1">
                    Devi Ahilya Vishwavidyalaya (DAVV)
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-1 flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1" /> 2019 – 2021
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-1 flex items-center">
                    <BookOpen className="w-3.5 h-3.5 mr-1" /> Indore, Madhya Pradesh
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Certifications Card */}
            <motion.div
              variants={cardVariants}
              className="bg-white dark:bg-gray-700 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-600 hover:shadow-2xl transition-shadow"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-indigo-100 dark:bg-indigo-900 rounded-xl mr-4">
                  <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">Certifications & Achievements</h3>
              </div>

              <div className="space-y-6">
                <div className="relative pl-6 border-l-2 border-indigo-500 dark:border-indigo-400">
                  <div className="absolute w-3 h-3 bg-indigo-500 dark:bg-indigo-400 rounded-full -left-[7px] top-1.5" />
                  <h4 className="text-lg font-bold text-gray-800 dark:text-white">
                    Best Team Lead Award
                  </h4>
                  <p className="text-indigo-600 dark:text-indigo-400 font-medium text-sm mt-1">
                    InfoBeans Foundation Training Program
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-1 flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1" /> 2022
                  </p>
                </div>

                <div className="relative pl-6 border-l-2 border-indigo-500 dark:border-indigo-400">
                  <div className="absolute w-3 h-3 bg-indigo-500 dark:bg-indigo-400 rounded-full -left-[7px] top-1.5" />
                  <h4 className="text-lg font-bold text-gray-800 dark:text-white">
                    TCS iON Career Edge – Young Professional Certification
                  </h4>
                  <p className="text-indigo-600 dark:text-indigo-400 font-medium text-sm mt-1">
                    TCS iON
                  </p>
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
