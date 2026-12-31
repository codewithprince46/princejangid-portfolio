import type { Profile, Project, Service, Skill, SocialLink } from '@/types/database';

export const DEFAULT_PROFILE: Profile = {
  id: 'default-profile',
  name: 'Prince',
  role: 'Web Designer & Developer',
  hero_heading: 'Designing Digital Experiences That Stand Out.',
  hero_subtitle:
    'I am a freelance Web Designer and Full-Stack Developer crafting high-performance, visually refined websites and digital products.',
  availability_status: 'Available for freelance projects',
  is_available: true,
  about_title: 'Bridging Aesthetic Design & Clean Engineering',
  about_intro:
    "Hi, I'm Prince — a freelance Web Designer and Web Developer focused on building memorable digital experiences that combine thoughtful UI/UX with reliable, modern web architecture.",
  about_background:
    'With hands-on experience across visual design systems, responsive frontends, and full-stack web applications, I partner with founders, studios, and growing brands to turn complex ideas into fast, intuitive products.',
  about_approach:
    'Every project starts with clarity: understanding user goals, establishing a cohesive visual hierarchy, and writing clean, maintainable code that performs seamlessly across every screen size.',
  profile_image: null,
  contact_email: 'princejangid4664@gmail.com',
  location: 'Remote / Worldwide',
  updated_at: new Date().toISOString(),
};

export const DEFAULT_SERVICES: Service[] = [
  {
    id: 'service-uiux',
    title: 'UI/UX Design',
    slug: 'ui-ux-design',
    description:
      'User-centered interface and experience design focused on clarity, intuitive flows, and cohesive design systems that elevate digital products.',
    icon: 'Palette',
    highlights: [
      'Wireframing & Prototyping',
      'Design Systems & Tokens',
      'User Flows & Information Architecture',
      'Interactive UI Craft',
    ],
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'service-webdesign',
    title: 'Website Design',
    slug: 'website-design',
    description:
      'Bespoke, conversion-focused website visual design with modern typography, balanced spacing, and responsive layouts tailored to your brand.',
    icon: 'Layout',
    highlights: [
      'High-Fidelity Visual Design',
      'Responsive Multi-Device Layouts',
      'Brand-Aligned Typography & Color',
      'Motion & Micro-interaction Direction',
    ],
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'service-webdev',
    title: 'Website Development',
    slug: 'website-development',
    description:
      'Production-ready full-stack web development using modern frameworks, clean TypeScript architecture, database integration, and SEO best practices.',
    icon: 'Code2',
    highlights: [
      'Next.js & React Engineering',
      'TypeScript & Tailwind CSS',
      'Backend APIs & PostgreSQL',
      'Performance & SEO Optimization',
    ],
    sort_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const DEFAULT_SKILLS: Skill[] = [
  { id: 's1', name: 'Next.js (App Router)', category: 'Frontend', proficiency: 95, icon: 'Code2', sort_order: 1, created_at: '', updated_at: '' },
  { id: 's2', name: 'TypeScript', category: 'Frontend', proficiency: 92, icon: 'FileCode', sort_order: 2, created_at: '', updated_at: '' },
  { id: 's3', name: 'React', category: 'Frontend', proficiency: 95, icon: 'Atom', sort_order: 3, created_at: '', updated_at: '' },
  { id: 's4', name: 'Tailwind CSS', category: 'Frontend', proficiency: 96, icon: 'Wind', sort_order: 4, created_at: '', updated_at: '' },
  { id: 's5', name: 'Framer Motion', category: 'Frontend', proficiency: 88, icon: 'Sparkles', sort_order: 5, created_at: '', updated_at: '' },
  { id: 's6', name: 'UI/UX Design', category: 'Design', proficiency: 94, icon: 'Palette', sort_order: 6, created_at: '', updated_at: '' },
  { id: 's7', name: 'Figma', category: 'Design', proficiency: 92, icon: 'Figma', sort_order: 7, created_at: '', updated_at: '' },
  { id: 's8', name: 'Design Systems', category: 'Design', proficiency: 90, icon: 'Layers', sort_order: 8, created_at: '', updated_at: '' },
  { id: 's9', name: 'Responsive Design', category: 'Design', proficiency: 96, icon: 'MonitorSmartphone', sort_order: 9, created_at: '', updated_at: '' },
  { id: 's10', name: 'PostgreSQL & Supabase', category: 'Backend', proficiency: 90, icon: 'Database', sort_order: 10, created_at: '', updated_at: '' },
  { id: 's11', name: 'Node.js & REST APIs', category: 'Backend', proficiency: 88, icon: 'Server', sort_order: 11, created_at: '', updated_at: '' },
  { id: 's12', name: 'Authentication & RLS', category: 'Backend', proficiency: 89, icon: 'ShieldCheck', sort_order: 12, created_at: '', updated_at: '' },
];

export const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  { id: 'soc1', platform: 'GitHub', url: 'https://github.com', icon: 'Github', sort_order: 1, created_at: '', updated_at: '' },
  { id: 'soc2', platform: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin', sort_order: 2, created_at: '', updated_at: '' },
  { id: 'soc3', platform: 'X / Twitter', url: 'https://x.com', icon: 'Twitter', sort_order: 3, created_at: '', updated_at: '' },
  { id: 'soc4', platform: 'Dribbble', url: 'https://dribbble.com', icon: 'Dribbble', sort_order: 4, created_at: '', updated_at: '' },
];

const NOW = '2026-12-30T10:00:00.000Z';

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'demo-1',
    title: 'Modern Luxury Cafe Website — Maison Velours',
    slug: 'modern-luxury-cafe',
    description:
      'Concept website for a Parisian patisserie & espresso salon featuring champagne-gold typography, tabbed menu, and table reservation modal.',
    content:
      'Concept / Demo Project: Designed with an obsidian & champagne-gold palette, Maison Velours showcases a curated tasting flight hero, interactive Food & Beverage menu tabs, culinary story, location details, and a table reservation modal.',
    cover_image: '/images/demos/modern-luxury-cafe.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    category: 'Cafe',
    project_url: '/demos/modern-luxury-cafe',
    github_url: null,
    featured: true,
    status: 'published',
    sort_order: 1,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'demo-2',
    title: 'Premium Coffee Shop Website — Roast & Ritual',
    slug: 'premium-coffee-shop',
    description:
      'Concept website for a specialty coffee roastery with warm cream aesthetics, filterable drink & bakery menu, and interactive pickup order counter.',
    content:
      'Concept / Demo Project: Built around a sunlit cream and roasted-walnut palette, Roast & Ritual highlights single-origin roast profiles, category-filtered espresso & pastry items, and a quick-order interaction.',
    cover_image: '/images/demos/premium-coffee-shop.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'UI/UX Design'],
    category: 'Cafe',
    project_url: '/demos/premium-coffee-shop',
    github_url: null,
    featured: true,
    status: 'published',
    sort_order: 2,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'demo-3',
    title: 'Modern Healthcare & Hospital Website — Aurelia Medical',
    slug: 'modern-healthcare-hospital',
    description:
      'Concept hospital portal with 24/7 emergency strip, clinical departments, filterable specialist directory, and interactive appointment booking.',
    content:
      'Concept / Demo Project: Engineered for trust and accessibility with crisp clinical white, deep navy, and teal accents. Includes department cards, doctor specialty filtering, and an interactive appointment request form.',
    cover_image: '/images/demos/modern-healthcare-hospital.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Healthcare UI'],
    category: 'Hospital',
    project_url: '/demos/modern-healthcare-hospital',
    github_url: null,
    featured: true,
    status: 'published',
    sort_order: 3,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'demo-4',
    title: 'Luxury Resort & Hotel Website — Serenity Cove',
    slug: 'luxury-resort-hotel',
    description:
      'Concept coastal resort experience featuring sand-gold accents, interactive availability bar, suite listings, and room detail modals.',
    content:
      'Concept / Demo Project: A coastal dark-slate hospitality showcase with an interactive check-in/out availability bar, suite cards, and detailed room amenity modals.',
    cover_image: '/images/demos/luxury-resort-hotel.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Hospitality UI'],
    category: 'Hotel',
    project_url: '/demos/luxury-resort-hotel',
    github_url: null,
    featured: true,
    status: 'published',
    sort_order: 4,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'demo-5',
    title: 'Modern Boutique Hotel Website — The Mercer House',
    slug: 'modern-boutique-hotel',
    description:
      'Concept architectural townhouse hotel with warm stone & olive tones, editorial grid layout, and instant room selection.',
    content:
      'Concept / Demo Project: Inspired by SoHo architectural townhouses, featuring warm stone surfaces, curated room listings, amenities, and interactive room selection.',
    cover_image: '/images/demos/modern-boutique-hotel.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Editorial Design'],
    category: 'Hotel',
    project_url: '/demos/modern-boutique-hotel',
    github_url: null,
    featured: false,
    status: 'published',
    sort_order: 5,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'demo-6',
    title: 'Premium Online Business Website — Kinetix Workspace',
    slug: 'premium-online-business',
    description:
      'Concept D2C hardware storefront with slate-blue dark UI, product detail modal, and working slide-over shopping cart.',
    content:
      'Concept / Demo Project: Designed for a modular workspace hardware brand with product cards, specifications modal, and a live shopping cart drawer.',
    cover_image: '/images/demos/premium-online-business.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'E-commerce UI'],
    category: 'Online Business',
    project_url: '/demos/premium-online-business',
    github_url: null,
    featured: true,
    status: 'published',
    sort_order: 6,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'demo-7',
    title: 'Modern E-commerce Business Website — Lumina Living',
    slug: 'modern-ecommerce-business',
    description:
      'Concept homeware e-commerce storefront featuring category filtering, clean product presentation, and interactive shopping bag.',
    content:
      'Concept / Demo Project: A bright, minimalist home goods storefront with category tabs, product cards, and a slide-out shopping bag with live total calculation.',
    cover_image: '/images/demos/modern-ecommerce-business.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Cart State'],
    category: 'Online Business',
    project_url: '/demos/modern-ecommerce-business',
    github_url: null,
    featured: false,
    status: 'published',
    sort_order: 7,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'demo-8',
    title: 'Premium SaaS Landing Page — PulseFlow AI',
    slug: 'premium-saas-landing',
    description:
      'Concept SaaS product landing page with cyan-indigo gradients, animated feature cards, and monthly/annual pricing toggle.',
    content:
      'Concept / Demo Project: High-converting SaaS landing page featuring a telemetry hero, Framer Motion feature cards, and an interactive billing toggle.',
    cover_image: '/images/demos/premium-saas-landing.svg',
    technologies: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    category: 'Landing Page',
    project_url: '/demos/premium-saas-landing',
    github_url: null,
    featured: true,
    status: 'published',
    sort_order: 8,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'demo-9',
    title: 'Modern Digital Agency Landing Page — Vanguard Digital',
    slug: 'modern-digital-agency',
    description:
      'Concept creative studio landing page with bold brutalist-editorial typography and acid-lime accent highlights.',
    content:
      'Concept / Demo Project: Built for an independent digital brand & engineering studio with oversized editorial headlines and capability pillars.',
    cover_image: '/images/demos/modern-digital-agency.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Brand Design'],
    category: 'Landing Page',
    project_url: '/demos/modern-digital-agency',
    github_url: null,
    featured: false,
    status: 'published',
    sort_order: 9,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'demo-10',
    title: 'Luxury Fashion Clothing Store — ATELIER NOIR',
    slug: 'luxury-fashion-store',
    description:
      'Concept luxury fashion house storefront with monochrome editorial styling, category filters, and slide-out shopping bag.',
    content:
      'Concept / Demo Project: Monochrome ivory and onyx fashion storefront featuring lookbook hero, outerwear/tailoring/accessories filtering, and shopping bag.',
    cover_image: '/images/demos/luxury-fashion-store.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Fashion UI'],
    category: 'Clothing Store',
    project_url: '/demos/luxury-fashion-store',
    github_url: null,
    featured: false,
    status: 'published',
    sort_order: 10,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'demo-11',
    title: 'Modern Streetwear Clothing Store — NORTHSIDE SUPPLY',
    slug: 'modern-streetwear-store',
    description:
      'Concept streetwear drop storefront with dark charcoal & orange accents, capsule banner, category filter, and interactive cart.',
    content:
      'Concept / Demo Project: High-energy streetwear capsule storefront with drop announcement banner, category filtering, and interactive shopping cart drawer.',
    cover_image: '/images/demos/modern-streetwear-store.svg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'E-commerce'],
    category: 'Clothing Store',
    project_url: '/demos/modern-streetwear-store',
    github_url: null,
    featured: false,
    status: 'published',
    sort_order: 11,
    created_at: NOW,
    updated_at: NOW,
  },
];
