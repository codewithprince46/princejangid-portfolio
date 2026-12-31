'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import Link from 'next/link';
import type { Profile } from '@/types/database';

export function CtaSection({ profile }: { profile: Profile }) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-purple-400/25 bg-gradient-to-br from-purple-900/25 via-[#111119] to-violet-950/20 p-8 sm:p-12 lg:p-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-purple-500/20 blur-[90px]"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-300">
                Start a Project
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Have a project in mind? Let&apos;s build something remarkable.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                Whether you need a complete brand website, a refined UI/UX system, or
                a full-stack web application, I&apos;m ready to help bring it to life.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${profile.contact_email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-zinc-200 transition hover:border-purple-400/40 hover:text-white"
              >
                <Mail className="h-4 w-4 text-purple-300" />
                <span>Email Directly</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
