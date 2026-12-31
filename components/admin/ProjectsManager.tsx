'use client';

import {
  Edit3,
  ExternalLink,
  FolderKanban,
  ImagePlus,
  Loader2,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { cn, slugify } from '@/lib/utils';
import type { Project, ProjectStatus } from '@/types/database';

interface ProjectsManagerProps {
  projects: Project[];
  onProjectsChange: (projects: Project[]) => void;
}

interface ProjectDraft {
  id?: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  cover_image: string;
  technologiesText: string;
  category: string;
  project_url: string;
  github_url: string;
  featured: boolean;
  status: ProjectStatus;
  sort_order: number;
}

const EMPTY_DRAFT: ProjectDraft = {
  title: '',
  slug: '',
  description: '',
  content: '',
  cover_image: '',
  technologiesText: 'Next.js, TypeScript, Tailwind CSS',
  category: 'Website Development',
  project_url: '',
  github_url: '',
  featured: false,
  status: 'published',
  sort_order: 0,
};

export function ProjectsManager({
  projects,
  onProjectsChange,
}: ProjectsManagerProps) {
  const [editing, setEditing] = useState<ProjectDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const openCreate = () => {
    setErrorMsg('');
    setEditing({ ...EMPTY_DRAFT, sort_order: projects.length + 1 });
  };

  const openEdit = (project: Project) => {
    setErrorMsg('');
    setEditing({
      id: project.id,
      title: project.title,
      slug: project.slug,
      description: project.description,
      content: project.content ?? '',
      cover_image: project.cover_image ?? '',
      technologiesText: project.technologies.join(', '),
      category: project.category,
      project_url: project.project_url ?? '',
      github_url: project.github_url ?? '',
      featured: project.featured,
      status: project.status,
      sort_order: project.sort_order,
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    setErrorMsg('');

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', 'projects');

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Image upload failed.');
        return;
      }
      setEditing({ ...editing, cover_image: data.url });
    } catch {
      setErrorMsg('Failed to upload image.');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setErrorMsg('');

    const technologies = editing.technologiesText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title: editing.title,
      slug: editing.slug || slugify(editing.title),
      description: editing.description,
      content: editing.content || null,
      cover_image: editing.cover_image || null,
      technologies,
      category: editing.category,
      project_url: editing.project_url || null,
      github_url: editing.github_url || null,
      featured: editing.featured,
      status: editing.status,
      sort_order: Number(editing.sort_order) || 0,
    };

    try {
      const isUpdate = Boolean(editing.id);
      const url = isUpdate
        ? `/api/admin/projects/${editing.id}`
        : '/api/admin/projects';
      const method = isUpdate ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Unable to save project.');
        return;
      }

      if (isUpdate) {
        onProjectsChange(
          projects.map((p) => (p.id === data.project.id ? data.project : p))
        );
      } else {
        onProjectsChange([data.project, ...projects]);
      }

      setEditing(null);
    } catch {
      setErrorMsg('Network error while saving project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    const res = await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
    if (res.ok) {
      onProjectsChange(projects.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">
            Projects
          </h2>
          <p className="text-sm text-zinc-400">
            Create, edit, publish, or save portfolio projects as drafts.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white shadow-glow-sm transition hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          <span>Add Project</span>
        </button>
      </div>

      {/* Editor Modal / Panel */}
      {editing && (
        <div className="glass-card rounded-2xl border-purple-400/30 p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <h3 className="font-display text-lg font-semibold text-white">
              {editing.id ? 'Edit Project' : 'New Project'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              aria-label="Close project editor"
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Project Title
                </label>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setEditing({
                      ...editing,
                      title,
                      slug: editing.id ? editing.slug : slugify(title),
                    });
                  }}
                  className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  URL Slug
                </label>
                <input
                  type="text"
                  required
                  value={editing.slug}
                  onChange={(e) =>
                    setEditing({ ...editing, slug: slugify(e.target.value) })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 font-mono text-sm text-white outline-none focus:border-purple-400/60"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Category
                </label>
                <select
                  value={editing.category}
                  onChange={(e) =>
                    setEditing({ ...editing, category: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
                >
                  <option value="Cafe">Cafe</option>
                  <option value="Hospital">Hospital</option>
                  <option value="Hotel">Hotel</option>
                  <option value="Online Business">Online Business</option>
                  <option value="Landing Page">Landing Page</option>
                  <option value="Clothing Store">Clothing Store</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Website Design">Website Design</option>
                  <option value="Website Development">
                    Website Development
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Visibility Status
                </label>
                <select
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      status: e.target.value as ProjectStatus,
                    })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#09090D] px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Sort Order
                </label>
                <input
                  type="number"
                  min={0}
                  value={editing.sort_order}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      sort_order: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Short Description
              </label>
              <textarea
                rows={2}
                required
                value={editing.description}
                onChange={(e) =>
                  setEditing({ ...editing, description: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Detailed Case Study / Overview (Optional)
              </label>
              <textarea
                rows={4}
                value={editing.content}
                onChange={(e) =>
                  setEditing({ ...editing, content: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Technologies (comma-separated)
              </label>
              <input
                type="text"
                required
                value={editing.technologiesText}
                onChange={(e) =>
                  setEditing({ ...editing, technologiesText: e.target.value })
                }
                placeholder="Next.js, TypeScript, Tailwind CSS, Supabase"
                className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Live Project URL or Demo Path
                </label>
                <input
                  type="text"
                  placeholder="https://example.com or /demos/modern-luxury-cafe"
                  value={editing.project_url}
                  onChange={(e) =>
                    setEditing({ ...editing, project_url: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  GitHub URL (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/..."
                  value={editing.github_url}
                  onChange={(e) =>
                    setEditing({ ...editing, github_url: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Cover Image (Upload or URL)
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  placeholder="/images/project-nebula.svg or https://..."
                  value={editing.cover_image}
                  onChange={(e) =>
                    setEditing({ ...editing, cover_image: e.target.value })
                  }
                  className="flex-1 rounded-xl border border-white/10 bg-[#09090D]/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-purple-400/60"
                />
                <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-purple-400/30 bg-purple-500/15 px-4 py-2.5 text-xs font-semibold text-purple-200 transition hover:bg-purple-500/25">
                  {uploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ImagePlus className="h-4 w-4" />
                  )}
                  <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) =>
                  setEditing({ ...editing, featured: e.target.checked })
                }
                className="h-4 w-4 rounded border-white/20 bg-[#09090D] accent-purple-500"
              />
              <span>Mark as Featured Project</span>
            </label>

            {errorMsg && (
              <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
                {errorMsg}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/[0.05]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow-sm transition hover:brightness-110 disabled:opacity-60"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{editing.id ? 'Save Changes' : 'Create Project'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Project List */}
      {projects.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center">
          <FolderKanban className="mx-auto h-10 w-10 text-purple-400/50" />
          <p className="mt-4 font-display text-lg font-semibold text-white">
            No projects yet
          </p>
          <p className="mt-1 text-sm text-zinc-400">
            Click &ldquo;Add Project&rdquo; to publish your first portfolio piece.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-card flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/9] bg-[#12121B]">
                {project.cover_image ? (
                  <Image
                    src={project.cover_image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <FolderKanban className="h-8 w-8 text-purple-400/40" />
                  </div>
                )}
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md',
                      project.status === 'published'
                        ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                        : 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                    )}
                  >
                    {project.status === 'published' ? 'Published' : 'Draft'}
                  </span>
                  <span className="rounded-full border border-white/15 bg-[#09090D]/80 px-2.5 py-1 text-[11px] text-zinc-200 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-purple-400/40"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(project.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>

                  {project.project_url && (
                    <a
                      href={project.project_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-purple-300 hover:text-purple-200"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
