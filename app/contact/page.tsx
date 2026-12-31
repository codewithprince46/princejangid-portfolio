import { Mail, MapPin, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ContactForm } from '@/components/sections/ContactForm';
import { DynamicIcon } from '@/components/ui/IconMap';
import { getPublicPortfolioData } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Prince to discuss your web design, UI/UX, or full-stack web development project.',
};

export default async function ContactPage() {
  const { profile, socialLinks } = await getPublicPortfolioData();

  return (
    <div className="flex min-h-screen flex-col bg-[#09090D]">
      <Navbar brandName={profile.name} />
      <main className="flex-1">
        <section className="relative overflow-hidden py-16 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[120px]"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-400">
                Contact
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Let&apos;s Collaborate on Your Next Project
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                Share a few details about your goals, timeline, and scope. Your
                message is delivered directly to my Gmail inbox.
              </p>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="glass-card space-y-6 rounded-2xl p-6 sm:p-8">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-3.5 py-1 text-xs font-medium text-purple-200">
                      <Sparkles className="h-3.5 w-3.5" />
                      {profile.availability_status}
                    </span>
                    <h2 className="mt-4 font-display text-xl font-semibold text-white">
                      Direct Contact Details
                    </h2>
                    <p className="mt-2 text-sm text-zinc-400">
                      Prefer email or social channels? Reach out directly anytime.
                    </p>
                  </div>

                  <div className="space-y-4 border-t border-white/[0.06] pt-6">
                    <a
                      href={`mailto:${profile.contact_email}`}
                      className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-zinc-200 transition hover:border-purple-400/40 hover:bg-purple-500/10"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs text-zinc-400">Email</p>
                        <p className="font-medium text-white">
                          {profile.contact_email}
                        </p>
                      </div>
                    </a>

                    {profile.location && (
                      <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-zinc-200">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
                          <MapPin className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs text-zinc-400">Location</p>
                          <p className="font-medium text-white">
                            {profile.location}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {socialLinks.length > 0 && (
                    <div className="border-t border-white/[0.06] pt-6">
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                        Connect Online
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {socialLinks.map((link) => (
                          <a
                            key={link.id}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-purple-400/40 hover:text-white"
                          >
                            <DynamicIcon name={link.icon} className="h-3.5 w-3.5 text-purple-400" />
                            <span>{link.platform}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer profile={profile} socialLinks={socialLinks} />
    </div>
  );
}
