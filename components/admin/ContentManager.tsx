'use client';

import {
  CheckCircle2,
  ImagePlus,
  Loader2,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { slugify } from '@/lib/utils';
import type { Profile, Service, Skill, SocialLink } from '@/types/database';

interface ContentManagerProps {
  profile: Profile;
  services: Service[];
  skills: Skill[];
  socialLinks: SocialLink[];
  onProfileChange: (p: Profile) => void;
  onServicesChange: (s: Service[]) => void;
  onSkillsChange: (s: Skill[]) => void;
  onSocialLinksChange: (s: SocialLink[]) => void;
}

export function ContentManager({
  profile,
  services,
  skills,
  socialLinks,
  onProfileChange,
  onServicesChange,
  onSkillsChange,
  onSocialLinksChange,
}: ContentManagerProps) {
  const [profileForm, setProfileForm] = useState<Profile>(profile);
  const [savingProfile, setSavingProfile] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [statusNote, setStatusNote] = useState<string>('');

  // New Skill state
  const [newSkill, setNewSkill] = useState({
    name: '',
    category: 'Frontend',
    proficiency: 90,
    icon: 'Code2',
  });

  // New Social Link state
  const [newSocial, setNewSocial] = useState({
    platform: '',
    url: '',
    icon: 'Globe',
  });

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    setStatusNote('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', 'profile');
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        setProfileForm({ ...profileForm, profile_image: data.url });
      }
    } finally {
      setUploadingAvatar(false);
    }
  };

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setStatusNote('');
    try {
      const res = await fetch('/api/admin/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profileForm.name,
          role: profileForm.role,
          hero_heading: profileForm.hero_heading,
          hero_subtitle: profileForm.hero_subtitle,
          availability_status: profileForm.availability_status,
          is_available: profileForm.is_available,
          about_title: profileForm.about_title,
          about_intro: profileForm.about_intro,
          about_background: profileForm.about_background,
          about_approach: profileForm.about_approach,
          profile_image: profileForm.profile_image || null,
          contact_email: profileForm.contact_email,
          location: profileForm.location || null,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        onProfileChange(data.profile);
        setProfileForm(data.profile);
        setStatusNote('Profile & Hero settings saved.');
      } else {
        setStatusNote(data.error || 'Failed to save profile.');
      }
    } finally {
      setSavingProfile(false);
    }
  };

  const saveService = async (service: Service) => {
    const res = await fetch(`/api/admin/services/${service.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: service.title,
        slug: slugify(service.title),
        description: service.description,
        icon: service.icon,
        highlights: service.highlights,
        sort_order: service.sort_order,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      onServicesChange(
        services.map((s) => (s.id === service.id ? data.service : s))
      );
      setStatusNote(`Updated service "${service.title}".`);
    }
  };

  const addSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.name.trim()) return;
    const res = await fetch('/api/admin/skills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...newSkill,
        sort_order: skills.length + 1,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      onSkillsChange([...skills, data.skill]);
      setNewSkill({ name: '', category: 'Frontend', proficiency: 90, icon: 'Code2' });
      setStatusNote('Skill added.');
    }
  };

  const deleteSkill = async (id: string) => {
    const res = await fetch(`/api/admin/skills/${id}`, { method: 'DELETE' });
    if (res.ok) {
      onSkillsChange(skills.filter((s) => s.id !== id));
    }
  };

  const addSocial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSocial.platform.trim() || !newSocial.url.trim()) return;
    const res = await fetch('/api/admin/social-links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...newSocial,
        sort_order: socialLinks.length + 1,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      onSocialLinksChange([...socialLinks, data.socialLink]);
      setNewSocial({ platform: '', url: '', icon: 'Globe' });
      setStatusNote('Social link added.');
    }
  };

  const deleteSocial = async (id: string) => {
    const res = await fetch(`/api/admin/social-links/${id}`, { method: 'DELETE' });
    if (res.ok) {
      onSocialLinksChange(socialLinks.filter((s) => s.id !== id));
    }
  };

  return (
    <div className="space-y-10">
      {statusNote && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{statusNote}</span>
        </div>
      )}

      {/* 1. Profile, Hero & About */}
      <form onSubmit={saveProfile} className="glass-card space-y-5 rounded-2xl p-6 sm:p-8">
        <div className="border-b border-white/[0.08] pb-4">
          <h2 className="font-display text-xl font-bold text-white">
            Profile, Hero &amp; About Content
          </h2>
          <p className="text-xs text-zinc-400">
            Changes update the public Home, About, Contact, and Footer immediately.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Display Name
            </label>
            <input
              type="text"
              value={profileForm.name}
              onChange={(e) =>
                setProfileForm({ ...profileForm, name: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Role / Title
            </label>
            <input
              type="text"
              value={profileForm.role}
              onChange={(e) =>
                setProfileForm({ ...profileForm, role: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
            Hero Heading
          </label>
          <input
            type="text"
            value={profileForm.hero_heading}
            onChange={(e) =>
              setProfileForm({ ...profileForm, hero_heading: e.target.value })
            }
            className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
            Hero Subtitle
          </label>
          <textarea
            rows={2}
            value={profileForm.hero_subtitle}
            onChange={(e) =>
              setProfileForm({ ...profileForm, hero_subtitle: e.target.value })
            }
            className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Availability Text
            </label>
            <input
              type="text"
              value={profileForm.availability_status}
              onChange={(e) =>
                setProfileForm({
                  ...profileForm,
                  availability_status: e.target.value,
                })
              }
              className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Contact Email
            </label>
            <input
              type="email"
              value={profileForm.contact_email}
              onChange={(e) =>
                setProfileForm({ ...profileForm, contact_email: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Location
            </label>
            <input
              type="text"
              value={profileForm.location ?? ''}
              onChange={(e) =>
                setProfileForm({ ...profileForm, location: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
            />
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-zinc-300">
          <input
            type="checkbox"
            checked={profileForm.is_available}
            onChange={(e) =>
              setProfileForm({ ...profileForm, is_available: e.target.checked })
            }
            className="h-4 w-4 accent-purple-500"
          />
          <span>Show active availability pulse indicator</span>
        </label>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
            Profile Image URL (or Upload)
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={profileForm.profile_image ?? ''}
              onChange={(e) =>
                setProfileForm({ ...profileForm, profile_image: e.target.value })
              }
              placeholder="https://..."
              className="flex-1 rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
            />
            <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-purple-400/30 bg-purple-500/15 px-4 py-2.5 text-xs font-semibold text-purple-200 hover:bg-purple-500/25">
              {uploadingAvatar ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ImagePlus className="h-4 w-4" />
              )}
              <span>{uploadingAvatar ? 'Uploading...' : 'Upload Photo'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
            About Section Heading
          </label>
          <input
            type="text"
            value={profileForm.about_title}
            onChange={(e) =>
              setProfileForm({ ...profileForm, about_title: e.target.value })
            }
            className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
            About Introduction
          </label>
          <textarea
            rows={3}
            value={profileForm.about_intro}
            onChange={(e) =>
              setProfileForm({ ...profileForm, about_intro: e.target.value })
            }
            className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Background &amp; Experience
            </label>
            <textarea
              rows={4}
              value={profileForm.about_background}
              onChange={(e) =>
                setProfileForm({
                  ...profileForm,
                  about_background: e.target.value,
                })
              }
              className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              Design &amp; Development Approach
            </label>
            <textarea
              rows={4}
              value={profileForm.about_approach}
              onChange={(e) =>
                setProfileForm({ ...profileForm, about_approach: e.target.value })
              }
              className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={savingProfile}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow-sm transition hover:brightness-110"
          >
            {savingProfile ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>Save Profile &amp; About</span>
          </button>
        </div>
      </form>

      {/* 2. Services Editor */}
      <div className="glass-card space-y-5 rounded-2xl p-6 sm:p-8">
        <div className="border-b border-white/[0.08] pb-4">
          <h2 className="font-display text-xl font-bold text-white">
            Services (UI/UX Design, Website Design, Website Development)
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="space-y-3 rounded-xl border border-white/10 bg-white/[0.02] p-4"
            >
              <input
                type="text"
                value={service.title}
                onChange={(e) =>
                  onServicesChange(
                    services.map((s) =>
                      s.id === service.id ? { ...s, title: e.target.value } : s
                    )
                  )
                }
                className="w-full rounded-lg border border-white/10 bg-[#09090D] px-3 py-2 text-sm font-semibold text-white"
              />
              <textarea
                rows={4}
                value={service.description}
                onChange={(e) =>
                  onServicesChange(
                    services.map((s) =>
                      s.id === service.id
                        ? { ...s, description: e.target.value }
                        : s
                    )
                  )
                }
                className="w-full rounded-lg border border-white/10 bg-[#09090D] px-3 py-2 text-xs text-zinc-300"
              />
              <button
                type="button"
                onClick={() => saveService(service)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-purple-500/20 py-2 text-xs font-semibold text-purple-200 hover:bg-purple-500/30"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Update Service</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Skills Manager */}
      <div className="glass-card space-y-5 rounded-2xl p-6 sm:p-8">
        <div className="border-b border-white/[0.08] pb-4">
          <h2 className="font-display text-xl font-bold text-white">Skills</h2>
        </div>

        <form onSubmit={addSkill} className="grid gap-3 sm:grid-cols-4">
          <input
            type="text"
            placeholder="Skill name (e.g. Next.js)"
            value={newSkill.name}
            onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
            className="rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white"
          />
          <select
            value={newSkill.category}
            onChange={(e) =>
              setNewSkill({ ...newSkill, category: e.target.value })
            }
            className="rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white"
          >
            <option value="Frontend">Frontend</option>
            <option value="Design">Design</option>
            <option value="Backend">Backend</option>
          </select>
          <input
            type="number"
            min={0}
            max={100}
            value={newSkill.proficiency}
            onChange={(e) =>
              setNewSkill({ ...newSkill, proficiency: Number(e.target.value) })
            }
            className="rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-500"
          >
            <Plus className="h-4 w-4" />
            <span>Add Skill</span>
          </button>
        </form>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5"
            >
              <div>
                <p className="text-sm font-medium text-white">{skill.name}</p>
                <p className="text-xs text-zinc-400">
                  {skill.category} &bull; {skill.proficiency}%
                </p>
              </div>
              <button
                type="button"
                onClick={() => deleteSkill(skill.id)}
                aria-label={`Delete ${skill.name}`}
                className="rounded-lg p-1.5 text-rose-400 hover:bg-rose-500/15"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Social Links Manager */}
      <div className="glass-card space-y-5 rounded-2xl p-6 sm:p-8">
        <div className="border-b border-white/[0.08] pb-4">
          <h2 className="font-display text-xl font-bold text-white">
            Social Media Links
          </h2>
        </div>

        <form onSubmit={addSocial} className="grid gap-3 sm:grid-cols-4">
          <input
            type="text"
            placeholder="Platform (e.g. GitHub)"
            value={newSocial.platform}
            onChange={(e) =>
              setNewSocial({ ...newSocial, platform: e.target.value })
            }
            className="rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white"
          />
          <input
            type="url"
            placeholder="https://github.com/username"
            value={newSocial.url}
            onChange={(e) => setNewSocial({ ...newSocial, url: e.target.value })}
            className="sm:col-span-2 rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-500"
          >
            <Plus className="h-4 w-4" />
            <span>Add Link</span>
          </button>
        </form>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {socialLinks.map((link) => (
            <div
              key={link.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-white">{link.platform}</p>
                <p className="truncate text-xs text-purple-300">{link.url}</p>
              </div>
              <button
                type="button"
                onClick={() => deleteSocial(link.id)}
                aria-label={`Delete ${link.platform}`}
                className="rounded-lg p-1.5 text-rose-400 hover:bg-rose-500/15"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
