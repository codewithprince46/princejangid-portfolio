export type ProjectStatus = 'draft' | 'published';

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string | null;
  cover_image: string | null;
  technologies: string[];
  category: string;
  project_url: string | null;
  github_url: string | null;
  featured: boolean;
  status: ProjectStatus;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface Profile {
  id: string;
  name: string;
  role: string;
  hero_heading: string;
  hero_subtitle: string;
  availability_status: string;
  is_available: boolean;
  about_title: string;
  about_intro: string;
  about_background: string;
  about_approach: string;
  profile_image: string | null;
  contact_email: string;
  location: string | null;
  updated_at: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  highlights: string[];
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  icon: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface PortfolioData {
  profile: Profile;
  services: Service[];
  skills: Skill[];
  projects: Project[];
  socialLinks: SocialLink[];
  isConfigured: boolean;
}
