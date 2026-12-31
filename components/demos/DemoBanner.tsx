import { ArrowLeft, Sparkles } from 'lucide-react';
import Link from 'next/link';

export function DemoBanner({
  title,
  category,
  slug,
}: {
  title: string;
  category: string;
  slug: string;
}) {
  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-[#09090D]/95 px-4 py-2.5 text-xs text-zinc-200 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 font-medium text-white transition hover:border-purple-400/50 hover:bg-purple-500/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>
          <span className="hidden items-center gap-1.5 text-zinc-400 sm:inline-flex">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>Concept / Demo Project:</span>
            <strong className="font-semibold text-white">{title}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-0.5 font-mono text-[11px] text-purple-200">
            {category}
          </span>
          <Link
            href={`/projects/${slug}`}
            className="rounded-lg bg-purple-600 px-2.5 py-1 font-medium text-white transition hover:bg-purple-500"
          >
            Case Details
          </Link>
        </div>
      </div>
    </div>
  );
}
