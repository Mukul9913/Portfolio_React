export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  highlights: string[];
  skills: string[];
  year: string;
  role: string;
  image: string;
  isPlaceholderImage?: boolean;
  type: 'experience' | 'notable';
  organization: string;
  links: {
    live: string;
    github: string;
  };
}

export interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  location: string;
  projects: {
    name: string;
    summary: string;
  }[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const PROFILE = {
  name: 'MUKUL DIXIT',
  shortBrand: 'MD',
  title: 'Full Stack MERN Developer',
  experienceYears: 4,
  experienceLabel: '4+ Years Experience',
  location: 'Indore, Madhya Pradesh',
  email: 'mukuldixit931@gmail.com',
  phone: '+91 91316-80911',
  phoneHref: 'tel:+919131680911',
  github: 'https://github.com/Mukul9913',
  linkedin: 'https://www.linkedin.com/in/mukul-dixit-in',
  portfolioUrl: '[PLACEHOLDER_PORTFOLIO_URL]',
  resumeUrl: '/resume.pdf',
  summary:
    'Results-driven Full Stack MERN Developer with 4+ years of experience building scalable multi-tenant SaaS platforms, marketplaces, healthcare solutions, and enterprise web applications. Proficient in React.js, Next.js, Node.js, Express.js, PostgreSQL, MongoDB, and AWS. Experienced in designing secure REST APIs, multi-tenant architectures (database-per-tenant and multi-domain), payment integrations (Stripe), real-time systems (Socket.IO), and performance optimization.',
  rotatingRoles: [
    'Full Stack MERN Developer',
    'Multi-Tenant SaaS Architect',
    'React & Node.js Engineer',
    'API & Payment Systems Builder',
  ],
  aiWorkflow: {
    heading: 'How I work with AI',
    description:
      'I use AI coding agents (Cursor, Windsurf, Google Antigravity, Claude) to move faster across scaffolding, refactoring, and exploration — then I personally review, test, debug, and own every line of production code.',
    tools: ['Cursor', 'Windsurf', 'Google Antigravity', 'Claude'],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'venumaster',
    title: 'VenuMaster – Gaming Venue & Cafe Management SaaS',
    shortDescription:
      'All-in-one multi-tenant SaaS platform for gaming lounges, snooker clubs, sports turfs, and cafes with isolated per-venue databases, multi-domain routing, live session timers, KOT cafe POS, and hardware auto-lock.',
    highlights: [
      'Each venue operates on its own isolated database (database-per-tenant architecture).',
      'Multi-domain support: tenant resolution via custom domains and subdomains, routing each request to the correct tenant database and branding.',
      'Live gamezone and snooker table session timers, advance bookings, and sports turf slot booking with availability management.',
      'KOT-based cafe POS, billing and invoicing, and inventory management modules.',
      'Hardware auto-lock workflows to automatically lock and unlock gaming stations based on session status.',
      'Role-based access control (RBAC) for owners, managers, and staff with secure authentication.',
    ],
    skills: ['Node.js', 'React.js', 'MySQL', 'Multi-Tenant'],
    year: '2025 – Present',
    role: 'Full Stack Developer',
    image:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',
    isPlaceholderImage: true,
    type: 'experience',
    organization: 'Web N Soft Solution',
    links: {
      live: '[PLACEHOLDER_VENUEMASTER_LIVE_URL]',
      github: '[PLACEHOLDER_VENUEMASTER_GITHUB_URL]',
    },
  },
  {
    id: 'amg-axis',
    title: 'AMG Axis – Tax Office Workflow & Operations Management SaaS',
    shortDescription:
      'Multi-tenant SaaS platform streamlining tax office operations, dynamic return pipelines, team collaboration, Stripe billing, CSV client imports, and audit logging.',
    highlights: [
      'Multi-tenant SaaS architecture with role-based access control (Owner, Manager, Preparer) and secure authentication.',
      'Dynamic tax return pipelines, checklist templates, task assignments, threaded notes, and workflow automation.',
      'Integrated Stripe billing, transactional email notifications, CSV client imports, and audit logging.',
      'Team management, reporting, custom fields, and notification preferences.',
    ],
    skills: ['React.js', 'Node.js', 'PostgreSQL', 'Stripe'],
    year: '2024 – 2025',
    role: 'Full Stack Developer',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
    isPlaceholderImage: true,
    type: 'experience',
    organization: 'Web N Soft Solution',
    links: {
      live: '[PLACEHOLDER_AMGAXIS_LIVE_URL]',
      github: '[PLACEHOLDER_AMGAXIS_GITHUB_URL]',
    },
  },
  {
    id: 'hollis-marketplace',
    title: 'Hollis Service Marketplace – Service Booking & Provider Management',
    shortDescription:
      'Multi-role service marketplace connecting customers with service providers through project-based workflows, proposal acceptance, Stripe commissions, and provider payouts.',
    highlights: [
      'Multi-role marketplace with authentication, RBAC, customer/provider profiles, and provider management.',
      'Project-based workflows: provider opportunities, proposal submission, and acceptance.',
      'Integrated Stripe payments, platform commission management, subscriptions, and provider payout modules.',
      'Admin dashboards, provider search, availability management, reviews, and messaging integrations.',
    ],
    skills: ['React.js', 'Node.js', 'MySQL', 'Stripe'],
    year: '2024 – 2025',
    role: 'Full Stack Developer',
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80',
    isPlaceholderImage: true,
    type: 'experience',
    organization: 'Web N Soft Solution',
    links: {
      live: '[PLACEHOLDER_HOLLIS_LIVE_URL]',
      github: '[PLACEHOLDER_HOLLIS_GITHUB_URL]',
    },
  },
  {
    id: 'tripbuddy',
    title: 'TripBuddy – Property & Car Rental Platform',
    shortDescription:
      'Multi-role rental marketplace (Guests, Hosts, Car Hosts, Admins, Super Admins) with end-to-end bookings, Stripe PaymentIntents, Socket.IO real-time chat, and geolocation search.',
    highlights: [
      'End-to-end booking workflows: reservations, driver assignments, cancellations, reviews, wishlists, and booking management.',
      'OTP authentication, Google OAuth, JWT-based sessions, and Role-Based Access Control (RBAC).',
      'Stripe PaymentIntent APIs for payments, refunds, coupon management, extra billing, and automated invoice generation.',
      'Real-time chat and notification systems using Socket.IO with geolocation-based search and availability management.',
      'Admin modules for user management, listing approvals, booking monitoring, commission tracking, and audit logging.',
      'Optimized performance via Redux selectors, lazy loading, memoization, and efficient state management.',
    ],
    skills: ['React.js', 'Node.js', 'MongoDB', 'Redux Toolkit', 'Socket.IO', 'Stripe'],
    year: '2023 – 2024',
    role: 'Full Stack Developer',
    image:
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80',
    type: 'experience',
    organization: 'Web N Soft Solution',
    links: {
      live: '[PLACEHOLDER_TRIPBUDDY_LIVE_URL]',
      github: 'https://github.com/Mukul9913',
    },
  },
  {
    id: 'n8n-saas',
    title: 'N8N Multi-Tenant Automation SaaS',
    shortDescription:
      'Transformed N8N Community Edition into a scalable multi-tenant SaaS platform with tenant-based data isolation, invitation workflows, execution tracking, and usage limits.',
    highlights: [
      'Tenant-based data isolation over N8N Community Edition.',
      'Invitation workflows, execution tracking, usage limits, and subscription features with scalable PostgreSQL schemas.',
    ],
    skills: ['Node.js', 'PostgreSQL', 'N8N', 'Multi-Tenant'],
    year: '2024',
    role: 'Full Stack Developer',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    type: 'experience',
    organization: 'Web N Soft Solution',
    links: {
      live: '[PLACEHOLDER_N8N_LIVE_URL]',
      github: 'https://github.com/Mukul9913',
    },
  },
  {
    id: 'gondli-wellness',
    title: 'Gondli Wellness Platform',
    shortDescription:
      'Wellness platform connecting 500+ service providers with Google Maps-based location search, AWS S3 media storage, and SSR-optimized Next.js pages.',
    highlights: [
      'Connected 500+ service providers with Google Maps location search and AWS S3 media storage.',
      'Responsive UIs built with Next.js server-side rendering for improved SEO and performance.',
    ],
    skills: ['Next.js', 'React.js', 'AWS S3', 'Google Maps API'],
    year: '2023 – 2024',
    role: 'Full Stack Developer',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80',
    type: 'experience',
    organization: 'Web N Soft Solution',
    links: {
      live: '[PLACEHOLDER_GONDLI_LIVE_URL]',
      github: 'https://github.com/Mukul9913',
    },
  },
  {
    id: 'abdm-healthcare',
    title: 'ABDM Healthcare Integration',
    shortDescription:
      'Secure APIs for ABDM Milestone 2 & 3 healthcare integrations featuring encrypted health record linking, consent management workflows, and Swagger documentation.',
    highlights: [
      'ABDM Milestone 2 & 3 healthcare integrations with encrypted health record linking.',
      'Consent management workflows, Fedilus CLI encryption, and Swagger API documentation aligned with ABDM standards.',
    ],
    skills: ['Node.js', 'PostgreSQL', 'Swagger', 'Fedilus CLI'],
    year: '2023 – 2024',
    role: 'Full Stack Developer',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
    type: 'experience',
    organization: 'Web N Soft Solution',
    links: {
      live: '[PLACEHOLDER_ABDM_LIVE_URL]',
      github: 'https://github.com/Mukul9913',
    },
  },
  {
    id: 'import-export-analytics',
    title: 'Import-Export Analytics Platform',
    shortDescription:
      'Analytics dashboards, collaboration modules, role-based access management, and Stripe subscription management built on the MERN stack.',
    highlights: [
      'Interactive trade analytics dashboards and team collaboration modules.',
      'Role-based access management and Stripe subscription billing.',
    ],
    skills: ['MERN Stack', 'Stripe', 'RBAC', 'Analytics'],
    year: '2023',
    role: 'Full Stack Developer',
    image:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=80',
    type: 'experience',
    organization: 'Web N Soft Solution',
    links: {
      live: '[PLACEHOLDER_IMPORT_EXPORT_LIVE_URL]',
      github: 'https://github.com/Mukul9913',
    },
  },
  {
    id: 'hair-treatment-cms',
    title: 'Hair Treatment CMS',
    shortDescription:
      'Role-based CMS for Admins, Doctors, and Patients with blog management, support ticket workflows, and patient interaction features.',
    highlights: [
      'Role-based dashboards for Admins, Doctors, and Patients.',
      'Blog management, support ticket workflows, and PostgreSQL data modeling.',
    ],
    skills: ['React.js', 'Node.js', 'PostgreSQL'],
    year: '2024',
    role: 'Full Stack Developer',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
    type: 'notable',
    organization: 'Notable Project',
    links: {
      live: '[PLACEHOLDER_HAIR_CMS_LIVE_URL]',
      github: 'https://github.com/Mukul9913',
    },
  },
  {
    id: 'ai-wellbeing-chatbot',
    title: 'AI Wellbeing & Career Chatbot',
    shortDescription:
      'Intuitive UI for AI-powered wellbeing and career assistance with post-chat recommendations and resource management.',
    highlights: [
      'Conversational interface for AI-powered wellbeing and career guidance.',
      'Post-chat recommendations and curated resource management.',
    ],
    skills: ['React.js', 'Node.js', 'Conversational UI'],
    year: '2023',
    role: 'Full Stack Developer',
    image:
      'https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&w=900&q=80',
    type: 'notable',
    organization: 'Notable Project',
    links: {
      live: '[PLACEHOLDER_CHATBOT_LIVE_URL]',
      github: 'https://github.com/Mukul9913',
    },
  },
  {
    id: 'salon-management',
    title: 'Salon Management System',
    shortDescription:
      'Appointment management platform with QR-based booking workflows and dashboard modules for salon owners and staff.',
    highlights: [
      'QR-based appointment booking workflows for walk-in and scheduled clients.',
      'Owner and staff management dashboards built with the MERN stack.',
    ],
    skills: ['MERN Stack', 'QR Booking', 'Dashboard'],
    year: '2023',
    role: 'Full Stack Developer',
    image:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80',
    type: 'notable',
    organization: 'Notable Project',
    links: {
      live: '[PLACEHOLDER_SALON_LIVE_URL]',
      github: 'https://github.com/Mukul9913',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Web N Soft Solution, Indore',
    position: 'Full Stack Developer',
    duration: 'July 2023 – Present',
    location: 'Indore, Madhya Pradesh',
    projects: [
      {
        name: 'VenuMaster – Gaming Venue & Cafe Management SaaS',
        summary:
          'Built an all-in-one multi-tenant SaaS with isolated per-venue MySQL databases, custom domain/subdomain routing, live gamezone/snooker session timers, turf slot booking, KOT cafe POS, inventory, hardware auto-lock, and RBAC.',
      },
      {
        name: 'AMG Axis – Tax Office Workflow & Operations Management SaaS',
        summary:
          'Developed a multi-tenant PostgreSQL & React SaaS with RBAC (Owner, Manager, Preparer), dynamic tax return pipelines, checklist templates, task assignments, threaded notes, Stripe billing, CSV client imports, and audit logging.',
      },
      {
        name: 'Hollis Service Marketplace',
        summary:
          'Engineered a multi-role service marketplace with project-based workflows, proposal acceptance, Stripe payments, platform commissions, subscriptions, provider payouts, and admin dashboards.',
      },
      {
        name: 'TripBuddy – Property & Car Rental Platform',
        summary:
          'Built a multi-role rental marketplace with end-to-end bookings, OTP & Google OAuth, RBAC, Stripe PaymentIntent APIs, Socket.IO real-time chat/notifications, geolocation search, and Redux Toolkit optimization.',
      },
      {
        name: 'N8N Multi-Tenant Automation SaaS',
        summary:
          'Transformed N8N Community Edition into a multi-tenant SaaS with tenant isolation, invitation workflows, execution tracking, usage limits, and PostgreSQL subscription schemas.',
      },
      {
        name: 'Gondli Wellness Platform & ABDM Healthcare Integration',
        summary:
          'Delivered a Next.js SSR wellness platform (500+ providers, Google Maps, AWS S3) and ABDM Milestone 2 & 3 healthcare APIs with Fedilus CLI encryption, consent workflows, and Swagger docs.',
      },
      {
        name: 'Import-Export Analytics Platform',
        summary:
          'Built analytics dashboards, collaboration modules, RBAC, and Stripe subscription management.',
      },
    ],
  },
  {
    company: 'InfoBeans Foundation, Indore',
    position: 'Full Stack Developer Intern',
    duration: 'September 2022 – July 2023',
    location: 'Indore, Madhya Pradesh',
    projects: [
      {
        name: 'Multi-Vendor Handicraft Marketplace (MERN)',
        summary:
          'Developed vendor, customer, and admin modules using React.js and Node.js with Redux Toolkit state management. Improved application performance through infinite scrolling and API response optimization.',
      },
      {
        name: 'Single-Vendor E-Commerce Platform',
        summary:
          'Built responsive e-commerce functionality using Express.js, EJS, and MySQL with inventory and order management modules.',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      'React.js',
      'Next.js',
      'Vue.js',
      'JavaScript (ES6+)',
      'Redux Toolkit',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
    ],
  },
  {
    category: 'Backend',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'OAuth 2.0',
      'RBAC',
      'Socket.IO',
      'Multi-Tenant Architecture',
    ],
  },
  {
    category: 'Databases',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Multi-Database Design',
      'Database Design',
      'Query Optimization',
    ],
  },
  {
    category: 'Cloud & DevOps',
    skills: [
      'AWS S3',
      'AWS EC2',
      'Docker',
      'Git',
      'GitHub',
      'CI/CD',
      'Custom Domain & Subdomain Routing',
    ],
  },
  {
    category: 'Tools & Integrations',
    skills: [
      'Stripe',
      'Google Maps API',
      'Swagger',
      'Postman',
      'N8N',
      'Fedilus CLI',
    ],
  },
  {
    category: 'AI-Assisted Development',
    skills: [
      'Cursor',
      'Windsurf',
      'Google Antigravity',
      'Claude',
      'AI agent workflows',
      'Prompt engineering',
    ],
  },
];
