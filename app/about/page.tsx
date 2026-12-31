import { ArrowRight, Compass, Layers, MapPin, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { CtaSection } from '@/components/sections/CtaSection';
import { getPublicPortfolioData } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Prince — background, design philosophy, and full-stack web development approach.',
};

export default async function AboutPage() {
  const { profile, socialLinks } = await getPublicPortfolioData();

  return (
    <div className="flex min-h-screen flex-col bg-[#09090D]">
      <Navbar brandName={profile.name} />
      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-white/[0.06] py-16 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[620px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[120px]"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-400">
                  About Me
                </p>
                <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  {profile.about_title}
                </h1>
                <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
                  {profile.about_intro}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
                  {profile.location && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5">
                      <MapPin className="h-4 w-4 text-purple-400" />
                      {profile.location}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-1.5 text-purple-200">
                    <Sparkles className="h-4 w-4" />
                    {profile.availability_status}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-glow-sm transition hover:brightness-110"
                  >
                    <span>Explore My Work</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-purple-400/40 hover:bg-purple-500/10"
                  >
                    <span>Get in Touch</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="glass-card relative mx-auto max-w-sm overflow-hidden rounded-3xl p-3">
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#13131E]">
                    <Image
                      src={profile.profile_image || '/images/avatar-placeholder.svg'}
                      alt={`${profile.name} portrait`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-2 pb-1">
                    <div>
                      <p className="font-display text-base font-semibold text-white">
                        {profile.name}
                      </p>
                      <p className="text-xs text-zinc-400">{profile.role}</p>
                    </div>
                    <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3 py-1 font-mono text-[11px] text-purple-200">
                      {profile.is_available ? 'Open to Work' : 'Booked'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-white/[0.06] py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            <div className="glass-card rounded-2xl p-7 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
                <Layers className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold text-white">
                Background &amp; Experience
              </h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-400 sm:text-base">
                {profile.about_background}
              </p>
            </div>

            <div className="glass-card rounded-2xl p-7 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold text-white">
                Design &amp; Development Approach
              </h2>
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-400 sm:text-base">
                {profile.about_approach}
              </p>
            </div>
          </div>
        </section>

        <CtaSection profile={profile} />
      </main>
      <Footer profile={profile} socialLinks={socialLinks} />
    </div>
  );
}
