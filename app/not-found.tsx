import { ArrowLeft, Compass } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#09090D] px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/15 text-purple-300 shadow-glow-sm">
        <Compass className="h-8 w-8" />
      </div>
      <p className="mt-6 font-mono text-sm uppercase tracking-[0.2em] text-purple-400">
        404 &mdash; Page Not Found
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-sm text-zinc-400 sm:text-base">
        The link you followed may be broken or the page has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-glow-sm transition hover:brightness-110"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Home</span>
      </Link>
    </main>
  );
}
