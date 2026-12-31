-- =============================================================================
-- Prince Portfolio — Initial Seed Data (with 11 Concept/Demo Projects)
-- =============================================================================
-- Run this after database/schema.sql in the Supabase SQL Editor.

-- 1. Profile
INSERT INTO public.profile (
  name,
  role,
  hero_heading,
  hero_subtitle,
  availability_status,
  is_available,
  about_title,
  about_intro,
  about_background,
  about_approach,
  contact_email,
  location
)
SELECT
  'Prince',
  'Web Designer & Developer',
  'Designing Digital Experiences That Stand Out.',
  'I am a freelance Web Designer and Full-Stack Developer crafting high-performance, visually refined websites and digital products.',
  'Available for freelance projects',
  true,
  'Bridging Aesthetic Design & Clean Engineering',
  'Hi, I''m Prince — a freelance Web Designer and Web Developer focused on building memorable digital experiences that combine thoughtful UI/UX with reliable, modern web architecture.',
  'With hands-on experience across visual design systems, responsive frontends, and full-stack web applications, I partner with founders, studios, and growing brands to turn complex ideas into fast, intuitive products.',
  'Every project starts with clarity: understanding user goals, establishing a cohesive visual hierarchy, and writing clean, maintainable code that performs seamlessly across every screen size.',
  'princejangid4664@gmail.com',
  'Remote / Worldwide'
WHERE NOT EXISTS (SELECT 1 FROM public.profile);

-- 2. Services (Strictly the 3 requested services)
INSERT INTO public.services (title, slug, description, icon, highlights, sort_order)
VALUES
  (
    'UI/UX Design',
    'ui-ux-design',
    'User-centered interface and experience design focused on clarity, intuitive flows, and cohesive design systems that elevate digital products.',
    'Palette',
    ARRAY['Wireframing & Prototyping', 'Design Systems & Tokens', 'User Flows & Information Architecture', 'Interactive UI Craft'],
    1
  ),
  (
    'Website Design',
    'website-design',
    'Bespoke, conversion-focused website visual design with modern typography, balanced spacing, and responsive layouts tailored to your brand.',
    'Layout',
    ARRAY['High-Fidelity Visual Design', 'Responsive Multi-Device Layouts', 'Brand-Aligned Typography & Color', 'Motion & Micro-interaction Direction'],
    2
  ),
  (
    'Website Development',
    'website-development',
    'Production-ready full-stack web development using modern frameworks, clean TypeScript architecture, database integration, and SEO best practices.',
    'Code2',
    ARRAY['Next.js & React Engineering', 'TypeScript & Tailwind CSS', 'Backend APIs & PostgreSQL', 'Performance & SEO Optimization'],
    3
  )
ON CONFLICT (slug) DO NOTHING;

-- 3. Skills
INSERT INTO public.skills (name, category, proficiency, icon, sort_order)
SELECT v.name, v.category, v.proficiency, v.icon, v.sort_order
FROM (
  VALUES
    ('Next.js (App Router)', 'Frontend', 95, 'Code2', 1),
    ('TypeScript', 'Frontend', 92, 'FileCode', 2),
    ('React', 'Frontend', 95, 'Atom', 3),
    ('Tailwind CSS', 'Frontend', 96, 'Wind', 4),
    ('Framer Motion', 'Frontend', 88, 'Sparkles', 5),
    ('UI/UX Design', 'Design', 94, 'Palette', 6),
    ('Figma', 'Design', 92, 'Figma', 7),
    ('Design Systems', 'Design', 90, 'Layers', 8),
    ('Responsive Design', 'Design', 96, 'MonitorSmartphone', 9),
    ('PostgreSQL & Supabase', 'Backend', 90, 'Database', 10),
    ('Node.js & REST APIs', 'Backend', 88, 'Server', 11),
    ('Authentication & RLS', 'Backend', 89, 'ShieldCheck', 12)
) AS v(name, category, proficiency, icon, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.skills);

-- 4. Social Links
INSERT INTO public.social_links (platform, url, icon, sort_order)
SELECT v.platform, v.url, v.icon, v.sort_order
FROM (
  VALUES
    ('GitHub', 'https://github.com', 'Github', 1),
    ('LinkedIn', 'https://linkedin.com', 'Linkedin', 2),
    ('X / Twitter', 'https://x.com', 'Twitter', 3),
    ('Dribbble', 'https://dribbble.com', 'Dribbble', 4)
) AS v(platform, url, icon, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.social_links);

-- 5. 11 Concept / Demo Portfolio Projects
INSERT INTO public.projects (
  title,
  slug,
  description,
  content,
  cover_image,
  technologies,
  category,
  project_url,
  github_url,
  featured,
  status,
  sort_order
)
VALUES
  (
    'Modern Luxury Cafe Website — Maison Velours',
    'modern-luxury-cafe',
    'Concept website for a Parisian patisserie & espresso salon featuring champagne-gold typography, tabbed menu, and table reservation modal.',
    'Concept / Demo Project: Designed with an obsidian & champagne-gold palette, Maison Velours showcases a curated tasting flight hero, interactive Food & Beverage menu tabs, culinary story, location details, and a table reservation modal.',
    '/images/demos/modern-luxury-cafe.svg',
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    'Cafe',
    '/demos/modern-luxury-cafe',
    NULL,
    true,
    'published',
    1
  ),
  (
    'Premium Coffee Shop Website — Roast & Ritual',
    'premium-coffee-shop',
    'Concept website for a specialty coffee roastery with warm cream aesthetics, filterable drink & bakery menu, and interactive pickup order counter.',
    'Concept / Demo Project: Built around a sunlit cream and roasted-walnut palette, Roast & Ritual highlights single-origin roast profiles, category-filtered espresso & pastry items, and a quick-order interaction.',
    '/images/demos/premium-coffee-shop.svg',
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'UI/UX Design'],
    'Cafe',
    '/demos/premium-coffee-shop',
    NULL,
    true,
    'published',
    2
  ),
  (
    'Modern Healthcare & Hospital Website — Aurelia Medical',
    'modern-healthcare-hospital',
    'Concept hospital portal with 24/7 emergency strip, clinical departments, filterable specialist directory, and interactive appointment booking.',
    'Concept / Demo Project: Engineered for trust and accessibility with crisp clinical white, deep navy, and teal accents. Includes department cards, doctor specialty filtering, and an interactive appointment request form.',
    '/images/demos/modern-healthcare-hospital.svg',
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Healthcare UI'],
    'Hospital',
    '/demos/modern-healthcare-hospital',
    NULL,
    true,
    'published',
    3
  ),
  (
    'Luxury Resort & Hotel Website — Serenity Cove',
    'luxury-resort-hotel',
    'Concept coastal resort experience featuring sand-gold accents, interactive availability bar, suite listings, and room detail modals.',
    'Concept / Demo Project: A coastal dark-slate hospitality showcase with an interactive check-in/out availability bar, suite cards, and detailed room amenity modals.',
    '/images/demos/luxury-resort-hotel.svg',
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Hospitality UI'],
    'Hotel',
    '/demos/luxury-resort-hotel',
    NULL,
    true,
    'published',
    4
  ),
  (
    'Modern Boutique Hotel Website — The Mercer House',
    'modern-boutique-hotel',
    'Concept architectural townhouse hotel with warm stone & olive tones, editorial grid layout, and instant room selection.',
    'Concept / Demo Project: Inspired by SoHo architectural townhouses, featuring warm stone surfaces, curated room listings, amenities, and interactive room selection.',
    '/images/demos/modern-boutique-hotel.svg',
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Editorial Design'],
    'Hotel',
    '/demos/modern-boutique-hotel',
    NULL,
    false,
    'published',
    5
  ),
  (
    'Premium Online Business Website — Kinetix Workspace',
    'premium-online-business',
    'Concept D2C hardware storefront with slate-blue dark UI, product detail modal, and working slide-over shopping cart.',
    'Concept / Demo Project: Designed for a modular workspace hardware brand with product cards, specifications modal, and a live shopping cart drawer.',
    '/images/demos/premium-online-business.svg',
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'E-commerce UI'],
    'Online Business',
    '/demos/premium-online-business',
    NULL,
    true,
    'published',
    6
  ),
  (
    'Modern E-commerce Business Website — Lumina Living',
    'modern-ecommerce-business',
    'Concept homeware e-commerce storefront featuring category filtering, clean product presentation, and interactive shopping bag.',
    'Concept / Demo Project: A bright, minimalist home goods storefront with category tabs, product cards, and a slide-out shopping bag with live total calculation.',
    '/images/demos/modern-ecommerce-business.svg',
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Cart State'],
    'Online Business',
    '/demos/modern-ecommerce-business',
    NULL,
    false,
    'published',
    7
  ),
  (
    'Premium SaaS Landing Page — PulseFlow AI',
    'premium-saas-landing',
    'Concept SaaS product landing page with cyan-indigo gradients, animated feature cards, and monthly/annual pricing toggle.',
    'Concept / Demo Project: High-converting SaaS landing page featuring a telemetry hero, Framer Motion feature cards, and an interactive billing toggle.',
    '/images/demos/premium-saas-landing.svg',
    ARRAY['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    'Landing Page',
    '/demos/premium-saas-landing',
    NULL,
    true,
    'published',
    8
  ),
  (
    'Modern Digital Agency Landing Page — Vanguard Digital',
    'modern-digital-agency',
    'Concept creative studio landing page with bold brutalist-editorial typography and acid-lime accent highlights.',
    'Concept / Demo Project: Built for an independent digital brand & engineering studio with oversized editorial headlines and capability pillars.',
    '/images/demos/modern-digital-agency.svg',
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Brand Design'],
    'Landing Page',
    '/demos/modern-digital-agency',
    NULL,
    false,
    'published',
    9
  ),
  (
    'Luxury Fashion Clothing Store — ATELIER NOIR',
    'luxury-fashion-store',
    'Concept luxury fashion house storefront with monochrome editorial styling, category filters, and slide-out shopping bag.',
    'Concept / Demo Project: Monochrome ivory and onyx fashion storefront featuring lookbook hero, outerwear/tailoring/accessories filtering, and shopping bag.',
    '/images/demos/luxury-fashion-store.svg',
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Fashion UI'],
    'Clothing Store',
    '/demos/luxury-fashion-store',
    NULL,
    false,
    'published',
    10
  ),
  (
    'Modern Streetwear Clothing Store — NORTHSIDE SUPPLY',
    'modern-streetwear-store',
    'Concept streetwear drop storefront with dark charcoal & orange accents, capsule banner, category filter, and interactive cart.',
    'Concept / Demo Project: High-energy streetwear capsule storefront with drop announcement banner, category filtering, and interactive shopping cart drawer.',
    '/images/demos/modern-streetwear-store.svg',
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'E-commerce'],
    'Clothing Store',
    '/demos/modern-streetwear-store',
    NULL,
    false,
    'published',
    11
  )
ON CONFLICT (slug) DO NOTHING;
