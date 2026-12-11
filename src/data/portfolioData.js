export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend',
    badge: 'Core Stack',
    isLearning: false,
    icon: 'Code2',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React'],
  },
  {
    id: 'tools',
    title: 'Tools',
    badge: 'Workflow',
    isLearning: false,
    icon: 'Wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Vercel'],
  },
  {
    id: 'backend',
    title: 'Backend',
    badge: 'Current Learning',
    isLearning: true,
    icon: 'Server',
    items: ['Node.js', 'REST APIs', 'Backend fundamentals'],
  },
  {
    id: 'database',
    title: 'Database',
    badge: 'Current Learning',
    isLearning: true,
    icon: 'Database',
    items: ['SQL', 'MySQL', 'Database fundamentals'],
  },
];

export const PROJECTS = [
  {
    id: 'arvana-sourcing',
    number: '01',
    category: 'Live Web Application',
    title: 'Arvana Sourcing',
    description:
      'Global interior sourcing and furniture procurement platform showcasing end-to-end design, manufacturing, inspection, and delivery across India.',
    image: '/images/project-arvana.jpg',
    imageWebp: '/images/project-arvana.webp',
    imageAlt: 'Live screenshot of Arvana Sourcing global interior procurement website',
    liveUrl: 'https://arvana-sourcing.vercel.app/',
    tags: ['React', 'Responsive Design', 'Procurement UI', 'Vercel'],
    highlights: [
      'Structured global interior sourcing and furniture procurement presentation',
      'Clear workflow breakdown from design and inspection to India delivery',
      'Deployed live on Vercel with responsive cross-device layouts',
    ],
    note: 'Live project deployed at arvana-sourcing.vercel.app.',
  },
  {
    id: 'h2o-tattoos',
    number: '02',
    category: 'Live Brand & Studio Site',
    title: 'H2O Tattoo Studio & Vlogs',
    description:
      'A luxury dark-themed tattoo studio and YouTube creator identity built around bespoke tattooing, realistic portraiture, black & grey mastery, and story-driven ink culture.',
    image: '/images/project-h2o.jpg',
    imageWebp: '/images/project-h2o.webp',
    imageAlt: 'Live screenshot of H2O Tattoo Studio & Vlogs website',
    liveUrl: 'https://tattoo-henna-eta.vercel.app/',
    tags: ['Dark UI', 'Studio Showcase', 'Responsive Layout', 'Vercel'],
    highlights: [
      'Dark luxury aesthetic tailored for a tattoo studio and creator brand',
      'Showcases specialties including realistic portraiture and fine-line work',
      'Deployed live on Vercel for mobile and desktop visitors',
    ],
    note: 'Live project deployed at tattoo-henna-eta.vercel.app.',
  },
  {
    id: 'pothi',
    number: '03',
    category: 'Live Festive Gifting Site',
    title: 'Pothi — Onam Hampers',
    description:
      'Handcrafted Onam hampers and celebration gifting experience from Kerala, designed with warm traditional aesthetics and curated festive presentation.',
    image: '/images/project-pothi.jpg',
    imageWebp: '/images/project-pothi.webp',
    imageAlt: 'Live screenshot of Pothi handcrafted Onam hampers website',
    liveUrl: 'https://pothi.vercel.app/',
    tags: ['E-Commerce UI', 'Festive Branding', 'Responsive Web', 'Vercel'],
    highlights: [
      'Warm Kerala-inspired gifting presentation tailored for Onam hampers',
      'Clean product curation and enquiry-friendly responsive interface',
      'Deployed live on Vercel at pothi.vercel.app',
    ],
    note: 'Live project deployed at pothi.vercel.app.',
  },
  {
    id: 'developer-portfolio',
    number: '04',
    category: 'Personal Project',
    title: 'Personal Developer Portfolio',
    description:
      'A custom personal portfolio showcasing professional identity, technical skills, and selected work.',
    image: '/images/project-portfolio.jpg',
    imageWebp: '/images/project-portfolio.webp',
    imageAlt: 'Live screenshot of Bharath Sundaramani personal developer portfolio',
    tags: ['React', 'JavaScript', 'CSS Animations', 'Vite'],
    highlights: [
      'Editorial dark aesthetic with bespoke studio portrait presentation',
      'Motion choreography powered by CSS transitions and Intersection Observer',
      'Reusable component architecture built for speed and accessibility',
    ],
    note: 'Personal project — live experience on this site.',
    isCurrentSite: true,
  },
];

export const SERVICES = [
  {
    number: '01',
    title: 'Website Development',
    description: 'Responsive and professional websites for businesses.',
  },
  {
    number: '02',
    title: 'Frontend Development',
    description: 'Modern and interactive user interfaces using React.',
  },
  {
    number: '03',
    title: 'Landing Page Development',
    description: 'Engaging landing pages for products, services, and campaigns.',
  },
  {
    number: '04',
    title: 'Website Maintenance',
    description: 'Website updates, improvements, and ongoing maintenance.',
  },
];

export const CONTACT_LINKS = [
  {
    id: 'email',
    label: 'Email',
    hint: 'bharathsundaramani@gmail.com',
    href: 'mailto:bharathsundaramani@gmail.com',
    icon: 'Mail',
    isExternal: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    hint: 'linkedin.com/in/bharath-sundaramani',
    href: 'https://www.linkedin.com/in/bharath-sundaramani-bb29a9314/',
    icon: 'Linkedin',
    isExternal: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    hint: 'github.com/Bharath-ux-ai',
    href: 'https://github.com/Bharath-ux-ai',
    icon: 'Github',
    isExternal: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    hint: '+91 93453 64017',
    href: 'https://wa.me/919345364017',
    icon: 'MessageCircle',
    isExternal: true,
  },
];
