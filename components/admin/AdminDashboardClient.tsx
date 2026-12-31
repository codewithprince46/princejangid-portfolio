'use client';

import {
  ArrowUpRight,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  MailOpen,
  Plus,
  Settings,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { cn, formatDateTime } from '@/lib/utils';
import type {
  ContactMessage,
  Profile,
  Project,
  Service,
  Skill,
  SocialLink,
} from '@/types/database';
import { ContentManager } from './ContentManager';
import { MessagesManager } from './MessagesManager';
import { ProjectsManager } from './ProjectsManager';

type Tab = 'overview' | 'projects' | 'messages' | 'content';

interface AdminDashboardClientProps {
  adminEmail: string;
  initialData: {
    stats: {
      totalProjects: number;
      publishedProjects: number;
      totalMessages: number;
      unreadMessages: number;
    };
    projects: Project[];
    messages: ContactMessage[];
    profile: Profile;
    services: Service[];
    skills: Skill[];
    socialLinks: SocialLink[];
  };
}

export function AdminDashboardClient({
  adminEmail,
  initialData,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [projects, setProjects] = useState<Project[]>(initialData.projects);
  const [messages, setMessages] = useState<ContactMessage[]>(
    initialData.messages
  );
  const [profile, setProfile] = useState<Profile>(initialData.profile);
  const [services, setServices] = useState<Service[]>(initialData.services);
  const [skills, setSkills] = useState<Skill[]>(initialData.skills);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(
    initialData.socialLinks
  );

  const unreadCount = messages.filter((m) => !m.is_read).length;

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban, badge: projects.length },
    { id: 'messages', label: 'Messages', icon: Mail, badge: unreadCount },
    { id: 'content', label: 'Site Content', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#09090D] text-[#F4F4F6]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#09090D]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-300">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white sm:text-base">
                {profile.name} Admin
              </p>
              <p className="hidden text-xs text-zinc-400 sm:block">
                Signed in as {adminEmail}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-purple-400/40"
            >
              <span>View Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-200 transition hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition sm:text-sm',
                  active
                    ? 'border border-purple-400/30 bg-purple-500/15 text-white'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                )}
              >
                <Icon className="h-4 w-4 text-purple-300" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="rounded-full bg-purple-500/25 px-2 py-0.5 font-mono text-[11px] text-purple-200">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="glass-card rounded-2xl p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Total Projects
                </p>
                <p className="mt-3 font-display text-3xl font-bold text-white">
                  {projects.length}
                </p>
                <p className="mt-1 text-xs text-purple-300">
                  {projects.filter((p) => p.status === 'published').length}{' '}
                  published
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Total Messages
                </p>
                <p className="mt-3 font-display text-3xl font-bold text-white">
                  {messages.length}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Contact form inquiries
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Unread Messages
                </p>
                <p className="mt-3 font-display text-3xl font-bold text-purple-300">
                  {unreadCount}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Awaiting review
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                  Availability Status
                </p>
                <p className="mt-3 text-sm font-semibold text-white">
                  {profile.availability_status}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('content')}
                  className="mt-2 text-xs text-purple-300 hover:underline"
                >
                  Update status &rarr;
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Quick Actions
                </h2>
                <p className="text-xs text-zinc-400">
                  Jump directly to common portfolio management tasks.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('projects')}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-4 py-2.5 text-xs font-semibold text-white shadow-glow-sm hover:brightness-110"
                >
                  <Plus className="h-4 w-4" />
                  <span>Manage Projects</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('messages')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-purple-400/40"
                >
                  <MailOpen className="h-4 w-4 text-purple-300" />
                  <span>Read Messages</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('content')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-purple-400/40"
                >
                  <Settings className="h-4 w-4 text-purple-300" />
                  <span>Edit Site Content</span>
                </button>
              </div>
            </div>

            {/* Recent Messages */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <h2 className="font-display text-lg font-semibold text-white">
                  Recent Messages
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('messages')}
                  className="text-xs font-medium text-purple-300 hover:underline"
                >
                  View all &rarr;
                </button>
              </div>

              {messages.length === 0 ? (
                <p className="py-8 text-center text-sm text-zinc-400">
                  No contact submissions yet.
                </p>
              ) : (
                <div className="divide-y divide-white/[0.06]">
                  {messages.slice(0, 5).map((msg) => (
                    <div
                      key={msg.id}
                      className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          {!msg.is_read && (
                            <span className="h-2 w-2 rounded-full bg-purple-400" />
                          )}
                          <p className="font-medium text-white">{msg.name}</p>
                          <span className="text-xs text-zinc-400">
                            ({msg.email})
                          </span>
                        </div>
                        <p className="mt-1 truncate text-sm text-zinc-300">
                          {msg.subject}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-zinc-500">
                        {formatDateTime(msg.created_at)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <ProjectsManager
            projects={projects}
            onProjectsChange={setProjects}
          />
        )}

        {activeTab === 'messages' && (
          <MessagesManager
            messages={messages}
            onMessagesChange={setMessages}
          />
        )}

        {activeTab === 'content' && (
          <ContentManager
            profile={profile}
            services={services}
            skills={skills}
            socialLinks={socialLinks}
            onProfileChange={setProfile}
            onServicesChange={setServices}
            onSkillsChange={setSkills}
            onSocialLinksChange={setSocialLinks}
          />
        )}
      </main>
    </div>
  );
}
