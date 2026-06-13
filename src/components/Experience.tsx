import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: "Web N Soft Solution, Indore",
      position: "Full Stack Developer",
      duration: "July 2023 – Present",
      description: [
        "TripBuddy – Property & Car Rental Platform: Developed a multi-role rental marketplace (Guests, Hosts, Car Hosts, Admins, Super Admins) supporting property and vehicle rentals. Built end-to-end booking workflows, OTP authentication, Google OAuth, RBAC, and integrated Stripe PaymentIntent APIs. Built real-time chat and notifications using Socket.IO, geolocation-based search, and optimized state management with Redux Toolkit.",
        "N8N Multi-Tenant Automation SaaS: Transformed N8N Community Edition into a scalable multi-tenant SaaS platform with tenant-based data isolation, user invitation workflows, execution tracking, usage limits, and subscription features.",
        "Gondli Wellness Platform: Developed a wellness platform connecting 500+ service providers with Google Maps-based location search and AWS S3 media storage. Built optimized, responsive UIs using Next.js with server-side rendering for improved SEO and performance.",
        "ABDM Healthcare Integration: Developed secure APIs for ABDM Milestone 2 & 3 healthcare integrations with encrypted health record linking. Implemented consent management workflows, Fedilus CLI encryption, and Swagger API documentation.",
        "Import-Export Analytics Platform: Developed analytics dashboards, collaboration modules, role-based access management, and Stripe subscription management."
      ]
    },
    {
      company: "InfoBeans Foundation, Indore",
      position: "Full Stack Developer Intern",
      duration: "September 2022 – July 2023",
      description: [
        "Multi-Vendor Handicraft Marketplace (MERN): Developed vendor, customer, and admin modules using React.js and Node.js with Redux Toolkit state management. Improved application performance by 30% through infinite scrolling and API response optimization.",
        "Single-Vendor E-Commerce Platform: Built responsive e-commerce functionality using Express.js, EJS, and MySQL with inventory and order management modules."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Work Experience</h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"
              >
                <div className="flex items-start">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg mr-4">
                    <Briefcase className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{exp.company}</h3>
                    <p className="text-blue-600 font-medium dark:text-blue-400">{exp.position}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{exp.duration}</p>
                    <ul className="list-disc ml-5 dark:text-gray-300 text-gray-600 space-y-2">
                      {exp.description.map((item, i) => {
                        const parts = item.split(': ');
                        if (parts.length > 1) {
                          return (
                            <li key={i} className="leading-relaxed">
                              <strong className="text-gray-800 dark:text-gray-200">{parts[0]}</strong>: {parts.slice(1).join(': ')}
                            </li>
                          );
                        }
                        return <li key={i} className="leading-relaxed">{item}</li>;
                      })}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;