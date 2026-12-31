import { unstable_noStore as noStore } from 'next/cache';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SKILLS,
  DEFAULT_SOCIAL_LINKS,
} from './defaults';
import { createServerSupabaseClient, isSupabaseServerConfigured } from './supabase/server';
import type {
  ContactMessage,
  PortfolioData,
  Profile,
  Project,
  Service,
  Skill,
  SocialLink,
} from '@/types/database';

export async function getPublicPortfolioData(): Promise<PortfolioData> {
  noStore();

  if (!isSupabaseServerConfigured()) {
    return {
      profile: DEFAULT_PROFILE,
      services: DEFAULT_SERVICES,
      skills: DEFAULT_SKILLS,
      projects: DEFAULT_PROJECTS,
      socialLinks: DEFAULT_SOCIAL_LINKS,
      isConfigured: false,
    };
  }

  try {
    const supabase = await createServerSupabaseClient();

    const [profileRes, servicesRes, skillsRes, projectsRes, socialsRes] =
      await Promise.all([
        supabase.from('profile').select('*').limit(1).maybeSingle(),
        supabase.from('services').select('*').order('sort_order', { ascending: true }),
        supabase.from('skills').select('*').order('sort_order', { ascending: true }),
        supabase
          .from('projects')
          .select('*')
          .eq('status', 'published')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
        supabase.from('social_links').select('*').order('sort_order', { ascending: true }),
      ]);

    return {
      profile: (profileRes.data as Profile | null) ?? DEFAULT_PROFILE,
      services:
        servicesRes.data && servicesRes.data.length > 0
          ? (servicesRes.data as Service[])
          : DEFAULT_SERVICES,
      skills:
        skillsRes.data && skillsRes.data.length > 0
          ? (skillsRes.data as Skill[])
          : DEFAULT_SKILLS,
      projects:
        projectsRes.data && projectsRes.data.length > 0
          ? (projectsRes.data as Project[])
          : DEFAULT_PROJECTS,
      socialLinks:
        socialsRes.data && socialsRes.data.length > 0
          ? (socialsRes.data as SocialLink[])
          : DEFAULT_SOCIAL_LINKS,
      isConfigured: true,
    };
  } catch {
    return {
      profile: DEFAULT_PROFILE,
      services: DEFAULT_SERVICES,
      skills: DEFAULT_SKILLS,
      projects: DEFAULT_PROJECTS,
      socialLinks: DEFAULT_SOCIAL_LINKS,
      isConfigured: false,
    };
  }
}

export async function getPublishedProjectBySlug(slug: string): Promise<Project | null> {
  noStore();

  if (!isSupabaseServerConfigured()) {
    return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();

    if (error || !data) {
      return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
    }

    return data as Project;
  } catch {
    return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
  }
}

export async function getAdminDashboardData() {
  noStore();

  const supabase = await createServerSupabaseClient();

  const [projectsRes, messagesRes, profileRes, servicesRes, skillsRes, socialsRes] =
    await Promise.all([
      supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false }),
      supabase.from('profile').select('*').limit(1).maybeSingle(),
      supabase.from('services').select('*').order('sort_order', { ascending: true }),
      supabase.from('skills').select('*').order('sort_order', { ascending: true }),
      supabase.from('social_links').select('*').order('sort_order', { ascending: true }),
    ]);

  const projects = (projectsRes.data as Project[] | null) ?? [];
  const messages = (messagesRes.data as ContactMessage[] | null) ?? [];
  const unreadMessages = messages.filter((m) => !m.is_read).length;

  return {
    stats: {
      totalProjects: projects.length,
      publishedProjects: projects.filter((p) => p.status === 'published').length,
      totalMessages: messages.length,
      unreadMessages,
    },
    projects,
    messages,
    profile: (profileRes.data as Profile | null) ?? DEFAULT_PROFILE,
    services: (servicesRes.data as Service[] | null) ?? [],
    skills: (skillsRes.data as Skill[] | null) ?? [],
    socialLinks: (socialsRes.data as SocialLink[] | null) ?? [],
  };
}
