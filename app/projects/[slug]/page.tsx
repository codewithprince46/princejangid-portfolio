import { ArrowLeft, Calendar, ExternalLink, FolderKanban, Github } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { CtaSection } from '@/components/sections/CtaSection';
import { ProjectPreviewThumbnail } from '@/components/sections/ProjectPreviewThumbnail';
import { getPublicPortfolioData, getPublishedProjectBySlug } from '@/lib/queries';
import { formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, portfolio] = await Promise.all([
    getPublishedProjectBySlug(slug),
    getPublicPortfolioData(),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#09090D]">
      <Navbar brandName={portfolio.profile.name} />
      <main className="flex-1">
        <article className="border-b border-white/[0.06] py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition hover:text-purple-300"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Projects</span>
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1 text-xs font-medium text-purple-200">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(project.created_at)}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.project_url && (
                project.project_url.startsWith('/') ? (
                  <Link
                    href={project.project_url}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-glow-sm transition hover:brightness-110"
                  >
                    <span>View Live Project</span>
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                ) : (
                  <a
                    href={project.project_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-glow-sm transition hover:brightness-110"
                  >
                    <span>View Live Project</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-purple-400/40 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source</span>
                </a>
              )}
            </div>

            {/* Cover Image / Interactive Preview */}
            <div className="glass-card relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-2xl">
              {project.cover_image || project.project_url?.startsWith('/demos/') ? (
                <ProjectPreviewThumbnail
                  slug={project.slug}
                  title={project.title}
                  coverImage={project.cover_image}
                  priority={true}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-950/50 via-[#12121B] to-violet-950/40">
                  <FolderKanban className="h-14 w-14 text-purple-400/40" />
                </div>
              )}
            </div>

            {/* Technologies */}
            <div className="mt-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-purple-400">
                Technologies Used
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Detailed Overview */}
            {project.content && (
              <div className="glass-card mt-10 rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-white">
                  Project Overview
                </h2>
                <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.content}
                </div>
              </div>
            )}
          </div>
        </article>

        <CtaSection profile={portfolio.profile} />
      </main>
      <Footer profile={portfolio.profile} socialLinks={portfolio.socialLinks} />
    </div>
  );
}
