export type SkillIconKey =
  | 'code'
  | 'palette'
  | 'braces'
  | 'layout'
  | 'wind'
  | 'atom'
  | 'layers'
  | 'smartphone'
  | 'globe'
  | 'boxes'
  | 'shoppingBag'
  | 'store'
  | 'fileCode'
  | 'database'
  | 'plug'
  | 'terminal'
  | 'cpu'
  | 'table'
  | 'gitBranch'
  | 'github'
  | 'figma'
  | 'triangle'
  | 'sparkles'
  | 'server'
  | 'gauge'
  | 'search'
  | 'wrench'
  | 'bug'
  | 'bot';

export type ServiceIconKey =
  | 'code'
  | 'globe'
  | 'store'
  | 'shoppingCart'
  | 'figma'
  | 'layoutTemplate'
  | 'wrench'
  | 'trendingUp';

export interface SkillItem {
  name: string;
  icon: SkillIconKey;
}

export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  period: string;
  location: string;
  responsibilities: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const portfolioConfig = {
  personal: {
    fullName: 'Adeel Tarique',
    shortName: 'AT',
    professionalTitle: 'CMS Developer | WordPress Developer',
    heroHeadline: "Hi, I'm Adeel Tarique",
    heroSubheadline: 'Frontend & CMS Developer',
    heroDescription:
      'I build modern, responsive, and high-performance websites that combine clean design, functionality, and exceptional user experiences.',
    animatedTitles: [
      'Frontend Developer',
      'WordPress Developer',
      'CMS Developer',
      'Shopify Developer',
    ],
    experienceYears: '3+ Years',
    availability: 'Open to full-time, remote, freelance, and international opportunities.',
    availabilityShort: 'Available for opportunities',
    location: 'Pakistan',
    email: 'adeel.tariq2k20@gmail.com',
    phoneDisplay: '+92 3131309229',
    whatsappNumber: '923131309229',
    // To use your own photograph: place it in /public/profile.jpg and update this path to '/profile.jpg'.
    profileImage: '/src/assets/images/developer_profile_placeholder_1797675944479.jpg',
    profileImageAlt: 'Studio portrait placeholder for Adeel Tarique — Frontend and CMS Developer',
    portfolioBackdropImage: '/src/assets/images/portfolio_showcase_backdrop_1797675944645.jpg',
    portfolioBackdropAlt: 'Matte black laptop and brass ruler resting on dark slate stone representing WordPress, Shopify, and frontend development',
  },

  seo: {
    title: 'Adeel Tarique | CMS & WordPress Developer in Pakistan',
    shortTitle: 'Adeel Tarique — CMS & WordPress Developer',
    description:
      'Adeel Tarique is a WordPress Developer in Pakistan specializing in CMS development, Elementor Pro, Shopify customization, and fast responsive frontend websites.',
    // Set your live domain here (e.g. 'https://adeeltarique.com') or via VITE_SITE_URL in Vercel.
    siteUrl: '',
    // Paste your Google Search Console verification token here or set VITE_GOOGLE_SITE_VERIFICATION in Vercel.
    googleSiteVerification: '',
    locale: 'en_US',
    ogImage: '/src/assets/images/portfolio_showcase_backdrop_1797675944645.jpg',
    ogImageAlt: 'Adeel Tarique — CMS, WordPress, Elementor Pro, and Shopify Developer portfolio preview',
    lastModified: '2026-12-19',
    keywords: [
      'Adeel Tarique',
      'WordPress Developer in Pakistan',
      'CMS Developer',
      'Elementor Pro Developer',
      'Shopify Developer',
      'Freelance WordPress Developer',
      'Frontend Developer',
      'WooCommerce',
      'Custom WordPress Themes',
      'Technical SEO',
      'Responsive Web Design',
    ],
  },

  cv: {
    // To enable direct PDF download: place your PDF at /public/adeel-tarique-cv.pdf
    // and set isUploaded: true below.
    isUploaded: false,
    filePath: '/adeel-tarique-cv.pdf',
    fileName: 'Adeel-Tarique-CV.pdf',
    whatsappRequestMessage:
      'Hello Adeel, I visited your portfolio website and would like to request a copy of your latest CV.',
  },

  social: {
    // Add your real profile URLs here; icons stay hidden until valid links are supplied.
    linkedin: '',
    github: '',
  },

  navigation: [
    {id: 'home', label: 'Home', href: '#home'},
    {id: 'about', label: 'About', href: '#about'},
    {id: 'skills', label: 'Skills', href: '#skills'},
    {id: 'experience', label: 'Experience', href: '#experience'},
    {id: 'services', label: 'Services', href: '#services'},
    {id: 'projects', label: 'Projects', href: '#projects'},
    {id: 'contact', label: 'Contact', href: '#contact'},
  ] as NavItem[],

  about: {
    paragraphs: [
      'I am a passionate Frontend and CMS Developer with over three years of experience in building responsive, user-friendly, and visually engaging websites. I specialize in WordPress development, Elementor Pro, Shopify customization, and modern frontend technologies.',
      'My expertise includes custom WordPress themes, e-commerce solutions, responsive web design, website optimization, and converting design concepts into functional websites. With an academic background in Information Technology, I continuously explore modern technologies and AI-powered solutions to deliver effective digital experiences.',
    ],
    highlights: [
      {label: 'Experience', value: '3+ Years'},
      {label: 'Primary Focus', value: 'Frontend, WordPress & Shopify'},
      {label: 'Location', value: 'Pakistan (Remote Worldwide)'},
      {label: 'Academic Degree', value: 'BS Information Technology'},
    ],
  },

  education: {
    degree: 'Bachelor of Science in Information Technology (BS IT)',
    institution: 'Shaheed Benazir Bhutto University, Shaheed Benazirabad',
    cgpa: '3.41 / 4.00',
    location: 'Shaheed Benazirabad, Pakistan',
  },

  skills: [
    {
      id: 'frontend',
      label: 'Frontend Development',
      summary: 'Accessible, responsive interfaces built with modern markup, styles, and JavaScript.',
      items: [
        {name: 'HTML5', icon: 'code'},
        {name: 'CSS3', icon: 'palette'},
        {name: 'JavaScript', icon: 'braces'},
        {name: 'Bootstrap', icon: 'layout'},
        {name: 'Tailwind CSS', icon: 'wind'},
        {name: 'React.js', icon: 'atom'},
        {name: 'jQuery', icon: 'layers'},
        {name: 'Responsive Web Design', icon: 'smartphone'},
      ],
    },
    {
      id: 'cms',
      label: 'CMS & E-commerce',
      summary: 'Custom WordPress architectures, WooCommerce stores, and Shopify themes.',
      items: [
        {name: 'WordPress', icon: 'globe'},
        {name: 'Elementor & Elementor Pro', icon: 'boxes'},
        {name: 'WooCommerce', icon: 'shoppingBag'},
        {name: 'Shopify', icon: 'store'},
        {name: 'Custom WordPress Themes', icon: 'fileCode'},
        {name: 'Custom Post Types', icon: 'database'},
        {name: 'Plugin Integration', icon: 'plug'},
      ],
    },
    {
      id: 'backend',
      label: 'Programming & Backend',
      summary: 'Foundational server-side scripting and structured relational databases.',
      items: [
        {name: 'PHP Basics', icon: 'terminal'},
        {name: 'Python Basics', icon: 'cpu'},
        {name: 'MySQL', icon: 'database'},
        {name: 'Database Fundamentals', icon: 'table'},
      ],
    },
    {
      id: 'tools',
      label: 'Development Tools',
      summary: 'Collaborative version control, design handoff, deployment, and local environments.',
      items: [
        {name: 'Git', icon: 'gitBranch'},
        {name: 'GitHub', icon: 'github'},
        {name: 'Figma', icon: 'figma'},
        {name: 'Vercel', icon: 'triangle'},
        {name: 'Google AI Studio', icon: 'sparkles'},
        {name: 'XAMPP', icon: 'server'},
      ],
    },
    {
      id: 'additional',
      label: 'Additional Skills',
      summary: 'Ongoing quality, discoverability, maintenance, and AI-assisted delivery.',
      items: [
        {name: 'Website Performance Optimization', icon: 'gauge'},
        {name: 'Technical SEO', icon: 'search'},
        {name: 'Website Maintenance', icon: 'wrench'},
        {name: 'Bug Fixing', icon: 'bug'},
        {name: 'AI Tools Integration', icon: 'bot'},
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      id: 'designocracy',
      company: 'Designocracy Software House',
      role: 'CMS & WordPress Developer',
      employmentType: 'Internship',
      period: 'Practical Industry Experience',
      location: 'Pakistan',
      responsibilities: [
        'Developed and customized responsive WordPress websites.',
        'Created professional layouts using Elementor and Elementor Pro.',
        'Worked with custom WordPress themes and Custom Post Types.',
        'Integrated WooCommerce and third-party plugins.',
        'Converted design concepts into functional web pages.',
        'Improved website responsiveness, performance, and usability.',
        'Performed website maintenance and troubleshooting.',
        'Used modern AI tools to improve development workflows.',
      ],
    },
  ] as ExperienceItem[],

  services: [
    {
      id: 'frontend-dev',
      number: '01',
      title: 'Frontend Web Development',
      description:
        'Clean, responsive interfaces crafted with HTML5, CSS3, Tailwind CSS, JavaScript, and React.js for fast, accessible user experiences.',
      icon: 'code',
    },
    {
      id: 'wordpress-dev',
      number: '02',
      title: 'WordPress Development',
      description:
        'Custom themes, Elementor Pro builds, Custom Post Types, and tailored plugin integrations designed for effortless content management.',
      icon: 'globe',
    },
    {
      id: 'shopify-custom',
      number: '03',
      title: 'Shopify Store Customization',
      description:
        'Storefront layout refinements, responsive section adjustments, and usability improvements that help online brands convert clearly.',
      icon: 'store',
    },
    {
      id: 'ecommerce-dev',
      number: '04',
      title: 'E-commerce Development',
      description:
        'Structured WooCommerce and Shopify stores featuring smooth navigation, clear product presentation, and dependable checkout flows.',
      icon: 'shoppingCart',
    },
    {
      id: 'figma-to-wp',
      number: '05',
      title: 'Figma to WordPress Conversion',
      description:
        'Pixel-conscious translation of Figma design concepts into responsive, editable WordPress and Elementor Pro pages.',
      icon: 'figma',
    },
    {
      id: 'landing-pages',
      number: '06',
      title: 'Landing Page Development',
      description:
        'Focused marketing and product landing pages built around clear typography, mobile responsiveness, and measurable conversion paths.',
      icon: 'layoutTemplate',
    },
    {
      id: 'maintenance',
      number: '07',
      title: 'Website Maintenance and Bug Fixing',
      description:
        'Reliable troubleshooting, layout fixes, plugin updates, and routine care to keep existing websites stable across devices.',
      icon: 'wrench',
    },
    {
      id: 'performance-seo',
      number: '08',
      title: 'Website Performance and SEO Optimization',
      description:
        'Core layout tuning, asset optimization, semantic markup, and technical SEO fundamentals for faster loads and better search visibility.',
      icon: 'trendingUp',
    },
  ] as ServiceItem[],

  projectsSection: {
    title: 'Project Portfolio',
    status: 'Available Upon Request',
    description:
      'A selection of my WordPress, Shopify, frontend development, and AI-based projects is available upon request. Feel free to contact me for project demonstrations and additional details.',
    ctaLabel: 'Request Project Samples',
    whatsappMessage:
      'Hello Adeel, I visited your portfolio website and would like to request project samples and demonstrations of your WordPress, Shopify, and frontend work.',
    focusAreas: [
      'WordPress & Elementor Pro',
      'Shopify Customization',
      'Frontend Development',
      'AI-Based Workflows',
    ],
  },

  // Populate this array with real projects whenever you are ready to display live cards.
  // Keeping it empty displays the "Available Upon Request" showcase cleanly with zero fake data.
  projects: [] as ProjectItem[],

  contact: {
    headline: "Let's build something dependable together.",
    description:
      'Open to full-time roles, remote positions, freelance engagements, and international collaborations. Reach out by email or WhatsApp for a direct conversation.',
    whatsappGreeting:
      'Hello Adeel, I saw your portfolio and would like to discuss a potential opportunity.',
  },
};
