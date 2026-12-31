'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, FolderKanban } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ProjectPreviewThumbnail } from '@/components/sections/ProjectPreviewThumbnail';
import { cn } from '@/lib/utils';
import type { Project } from '@/types/database';

interface ProjectsShowcaseProps {
  projects: Project[];
  title?: string;
  subtitle?: string;
  limit?: number;
  showViewAllLink?: boolean;
}

export function ProjectsShowcase({
  projects,
  title = 'Selected Work',
  subtitle = 'Real-world web design and full-stack development projects crafted with attention to detail.',
  limit,
  showViewAllLink = false,
}: ProjectsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === selectedCategory);
    return limit ? base.slice(0, limit) : base;
  }, [projects, selectedCategory, limit]);

  return (
    <section id="projects" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-400">
              Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-base text-zinc-400">{subtitle}</p>
          </div>

          {showViewAllLink && projects.length > 0 && (
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-medium text-purple-300 transition hover:text-purple-200"
            >
              <span>View all projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        {/* Category Filter Pills */}
        {projects.length > 0 && categories.length > 2 && (
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'rounded-full px-4 py-1.5 text-xs font-medium transition sm:text-sm',
                    active
                      ? 'border border-purple-400/50 bg-purple-500/20 text-purple-200 shadow-glow-sm'
                      : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="glass-card mt-12 flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
              <FolderKanban className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-white">
              No published projects yet
            </h3>
            <p className="mt-2 max-w-md text-sm text-zinc-400">
              Projects added and published from the Admin Dashboard will appear here
              automatically.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#12121B]"
                >
                  {project.cover_image || project.project_url?.startsWith('/demos/') ? (
                    <ProjectPreviewThumbnail
                      slug={project.slug}
                      title={project.title}
                      coverImage={project.cover_image}
                      priority={index < 3}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-950/60 via-[#12121B] to-violet-950/40">
                      <FolderKanban className="h-10 w-10 text-purple-400/50" />
                    </div>
                  )}
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-[#09090D]/80 px-3 py-1 text-[11px] font-medium text-purple-200 backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.project_url?.startsWith('/demos/') && (
                      <span className="rounded-full border border-purple-400/30 bg-purple-500/20 px-2.5 py-1 text-[10px] font-medium text-purple-100 backdrop-blur-md">
                        Concept Demo
                      </span>
                    )}
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <Link href={`/projects/${project.slug}`}>
                    <h3 className="font-display text-xl font-semibold text-white transition group-hover:text-purple-300">
                      {project.title}
                    </h3>
                  </Link>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-400">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.06] pt-5">
                    {project.project_url ? (
                      project.project_url.startsWith('/') ? (
                        <Link
                          href={project.project_url}
                          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-violet-500 px-3.5 py-2 text-xs font-semibold text-white shadow-glow-sm transition hover:brightness-110"
                        >
                          <span>View Live Project</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={project.project_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-violet-500 px-3.5 py-2 text-xs font-semibold text-white shadow-glow-sm transition hover:brightness-110"
                        >
                          <span>View Live Project</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )
                    ) : (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-purple-500/15 px-3.5 py-2 text-xs font-semibold text-purple-200 transition hover:bg-purple-500/25"
                      >
                        <span>View Project</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}

                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition hover:text-white"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
