'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import type { Profile } from '@/types/database';

export function HeroSection({ profile }: { profile: Profile }) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#09090D] pb-24 pt-20 sm:pb-32 sm:pt-28">
      {/* Animated Purple Background Gradients */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid-subtle absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.35, 0.5, 0.35],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-purple-600/25 blur-[130px]"
        />
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[10%] top-24 h-64 w-64 rounded-full bg-violet-500/15 blur-[100px]"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-1.5 text-xs font-medium text-purple-200 sm:text-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            {profile.is_available && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            )}
            <span
              className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                profile.is_available ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
          </span>
          <span>{profile.availability_status}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-8"
        >
          <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-purple-300 sm:text-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {profile.name} &mdash; {profile.role}
            </span>
          </p>

          <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="text-gradient">{profile.hero_heading}</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          {profile.hero_subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 sm:text-base"
          >
            <span>Explore My Work</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-zinc-100 transition hover:border-purple-400/40 hover:bg-purple-500/10 sm:text-base"
          >
            Let&apos;s Collaborate
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
