import { Mail } from 'lucide-react';
import Link from 'next/link';
import { DynamicIcon } from '@/components/ui/IconMap';
import type { Profile, SocialLink } from '@/types/database';

export function Footer({
  profile,
  socialLinks,
}: {
  profile: Profile;
  socialLinks: SocialLink[];
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#09090D]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link
              href="/"
              className="font-display text-xl font-semibold tracking-tight text-white"
            >
              {profile.name}
              <span className="text-purple-400">.</span>
            </Link>
            <p className="mt-2 max-w-sm text-sm text-zinc-400">
              {profile.role} crafting modern, high-impact digital experiences.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.contact_email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-zinc-300 transition hover:border-purple-400/40 hover:text-white"
            >
              <Mail className="h-4 w-4 text-purple-400" />
              <span>{profile.contact_email}</span>
            </a>

            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.platform}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-300"
              >
                <DynamicIcon name={link.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/about" className="transition hover:text-zinc-300">
              About
            </Link>
            <Link href="/projects" className="transition hover:text-zinc-300">
              Projects
            </Link>
            <Link href="/contact" className="transition hover:text-zinc-300">
              Contact
            </Link>
            <Link href="/admin/login" className="transition hover:text-purple-300">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
