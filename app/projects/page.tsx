import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { CtaSection } from '@/components/sections/CtaSection';
import { ProjectsShowcase } from '@/components/sections/ProjectsShowcase';
import { getPublicPortfolioData } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Browse Prince’s portfolio of UI/UX design, website design, and full-stack web development projects.',
};

export default async function ProjectsPage() {
  const { profile, projects, socialLinks } = await getPublicPortfolioData();

  return (
    <div className="flex min-h-screen flex-col bg-[#09090D]">
      <Navbar brandName={profile.name} />
      <main className="flex-1">
        <ProjectsShowcase
          projects={projects}
          title="All Projects"
          subtitle="Explore my work across UI/UX Design, Website Design, and Full-Stack Website Development."
        />
        <CtaSection profile={profile} />
      </main>
      <Footer profile={profile} socialLinks={socialLinks} />
    </div>
  );
}
