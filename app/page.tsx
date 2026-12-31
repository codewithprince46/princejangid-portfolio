import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { CtaSection } from '@/components/sections/CtaSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsShowcase } from '@/components/sections/ProjectsShowcase';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { getPublicPortfolioData } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Prince — Web Designer & Full-Stack Developer',
  description:
    'Designing Digital Experiences That Stand Out. Explore Prince’s freelance UI/UX Design, Website Design, and Website Development portfolio.',
};

export default async function HomePage() {
  const { profile, services, skills, projects, socialLinks } =
    await getPublicPortfolioData();

  return (
    <div className="flex min-h-screen flex-col bg-[#09090D]">
      <Navbar brandName={profile.name} />
      <main className="flex-1">
        <HeroSection profile={profile} />
        <ServicesSection services={services} />
        <ProjectsShowcase
          projects={projects}
          showViewAllLink={true}
        />
        <SkillsSection skills={skills} />
        <CtaSection profile={profile} />
      </main>
      <Footer profile={profile} socialLinks={socialLinks} />
    </div>
  );
}
