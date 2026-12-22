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
    badge: 'Server & APIs',
    isLearning: false,
    icon: 'Server',
    items: ['Node.js', 'REST APIs', 'Backend fundamentals'],
  },
  {
    id: 'database',
    title: 'Database',
    badge: 'Data Layer',
    isLearning: false,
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
    id: 'melt-and-mellow',
    number: '04',
    category: 'Live Small-Batch Creamery Site',
    title: 'Melt & Mellow — Ice Cream Shop',
    description:
      'Playful small-batch creamery website showcasing artisanal ice cream flavours, catering, story sections, and a Scoop Box storefront experience.',
    image: '/images/project-ice-cream.jpg',
    imageWebp: '/images/project-ice-cream.webp',
    imageAlt: 'Live screenshot of Melt & Mellow artisanal ice cream shop website',
    liveUrl: 'https://ice-cream-shop-tau.vercel.app/',
    tags: ['Brand UI', 'Responsive Design', 'Interactive Showcase', 'Vercel'],
    highlights: [
      'Warm pastel visual direction tailored for a small-batch creamery brand',
      'Flavour exploration, story presentation, catering, and Scoop Box showcase',
      'Deployed live on Vercel at ice-cream-shop-tau.vercel.app',
    ],
    note: 'Live project deployed at ice-cream-shop-tau.vercel.app.',
  },
  {
    id: 'noire-coffee',
    number: '05',
    category: 'Live Artisanal Coffee Site',
    title: 'Noiré Coffee',
    description:
      'Atmospheric dark-roast specialty coffee experience combining warm editorial typography, menu exploration, brand origin storytelling, and table reservation UI.',
    image: '/images/project-coffee.jpg',
    imageWebp: '/images/project-coffee.webp',
    imageAlt: 'Live screenshot of Noiré Coffee website',
    imageWidth: 1024,
    imageHeight: 484,
    liveUrl: 'https://coffee-shop-bay-tau.vercel.app/',
    tags: ['Dark Editorial UI', 'Hospitality Web', 'Responsive Layout', 'Vercel'],
    highlights: [
      'Rich espresso-toned editorial visual hierarchy with menu and story navigation',
      'Dedicated sections for collection, origin, gallery, reserve, and bag interactions',
      'Deployed live on Vercel at coffee-shop-bay-tau.vercel.app',
    ],
    note: 'Live project deployed at coffee-shop-bay-tau.vercel.app.',
  },
  {
    id: 'velane-couture',
    number: '06',
    category: 'Live Luxury Couture Boutique',
    title: 'VÉLANE — Couture House',
    description:
      'High-fashion luxury couture storefront featuring dramatic editorial typography, interactive liquid-silk drag motion, curated Men and Women collections, and atelier storytelling.',
    image: '/images/project-velane.jpg',
    imageWebp: '/images/project-velane.webp',
    imageAlt: 'Live screenshot of VÉLANE luxury couture boutique website',
    imagePosition: 'left top',
    imageWidth: 1024,
    imageHeight: 485,
    liveUrl: 'https://velane-six.vercel.app/',
    tags: ['Luxury E-Commerce', 'Editorial UI', 'Interactive Motion', 'Vercel'],
    highlights: [
      'Dark couture editorial showcase with liquid-silk click-and-drag hero motion',
      'Curated Collections, Men, Women, and Our Story navigation with boutique bag & wishlist UI',
      'Deployed live on Vercel at velane-six.vercel.app',
    ],
    note: 'Live project deployed at velane-six.vercel.app.',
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
