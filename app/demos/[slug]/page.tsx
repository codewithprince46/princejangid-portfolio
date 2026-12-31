import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ModernEcommerceBusinessDemo,
  PremiumOnlineBusinessDemo,
} from '@/components/demos/BusinessDemos';
import {
  ModernLuxuryCafeDemo,
  PremiumCoffeeShopDemo,
} from '@/components/demos/CafeDemos';
import {
  LuxuryFashionStoreDemo,
  ModernStreetwearStoreDemo,
} from '@/components/demos/ClothingDemos';
import { DemoBanner } from '@/components/demos/DemoBanner';
import { ModernHealthcareHospitalDemo } from '@/components/demos/HospitalDemo';
import {
  LuxuryResortHotelDemo,
  ModernBoutiqueHotelDemo,
} from '@/components/demos/HotelDemos';
import {
  ModernDigitalAgencyDemo,
  PremiumSaasLandingDemo,
} from '@/components/demos/LandingDemos';
import { DEFAULT_PROJECTS } from '@/lib/defaults';

const DEMO_COMPONENTS = {
  'modern-luxury-cafe': ModernLuxuryCafeDemo,
  'premium-coffee-shop': PremiumCoffeeShopDemo,
  'modern-healthcare-hospital': ModernHealthcareHospitalDemo,
  'luxury-resort-hotel': LuxuryResortHotelDemo,
  'modern-boutique-hotel': ModernBoutiqueHotelDemo,
  'premium-online-business': PremiumOnlineBusinessDemo,
  'modern-ecommerce-business': ModernEcommerceBusinessDemo,
  'premium-saas-landing': PremiumSaasLandingDemo,
  'modern-digital-agency': ModernDigitalAgencyDemo,
  'luxury-fashion-store': LuxuryFashionStoreDemo,
  'modern-streetwear-store': ModernStreetwearStoreDemo,
} as const;

type DemoSlug = keyof typeof DEMO_COMPONENTS;

export function generateStaticParams() {
  return Object.keys(DEMO_COMPONENTS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = DEFAULT_PROJECTS.find((p) => p.slug === slug);
  if (!meta) {
    return { title: 'Live Demo' };
  }
  return {
    title: `${meta.title} — Live Concept Demo`,
    description: meta.description,
  };
}

export default async function DemoPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!(slug in DEMO_COMPONENTS)) {
    notFound();
  }

  const DemoComponent = DEMO_COMPONENTS[slug as DemoSlug];
  const meta = DEFAULT_PROJECTS.find((p) => p.slug === slug);

  return (
    <div>
      <DemoBanner
        title={meta?.title ?? slug}
        category={meta?.category ?? 'Concept Demo'}
        slug={slug}
      />
      <DemoComponent />
    </div>
  );
}
