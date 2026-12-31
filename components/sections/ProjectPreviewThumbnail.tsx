import Image from 'next/image';

interface PreviewTheme {
  bg: string;
  accent: string;
  accentText: string;
  brand: string;
  eyebrow: string;
  headline: string;
  cta: string;
  image: string;
  isLight?: boolean;
}

const DEMO_PREVIEWS: Record<string, PreviewTheme> = {
  'modern-luxury-cafe': {
    bg: 'bg-[#120E0C]',
    accent: 'bg-[#D4AF37] text-[#120E0C]',
    accentText: 'text-[#D4AF37]',
    brand: 'MAISON VELOURS',
    eyebrow: 'Parisian Patisserie & Salon',
    headline: 'Morning Rituals as Timeless Art.',
    cta: 'Reserve Table',
    image: '/images/photos/cafe-luxury.jpg',
  },
  'premium-coffee-shop': {
    bg: 'bg-[#FAF6F0]',
    accent: 'bg-[#C86D51] text-white',
    accentText: 'text-[#B45338]',
    brand: 'ROAST & RITUAL',
    eyebrow: 'Specialty Roastery',
    headline: 'Crafted Slowly. Poured Fresh.',
    cta: 'Order Ahead',
    image: '/images/photos/coffee-shop.jpg',
    isLight: true,
  },
  'modern-healthcare-hospital': {
    bg: 'bg-[#F0FDFA]',
    accent: 'bg-teal-600 text-white',
    accentText: 'text-teal-700',
    brand: 'AURELIA MEDICAL',
    eyebrow: '24/7 Multi-Specialty Care',
    headline: 'Compassionate Modern Medicine.',
    cta: 'Book Visit',
    image: '/images/photos/hospital-hero.jpg',
    isLight: true,
  },
  'luxury-resort-hotel': {
    bg: 'bg-[#0B131E]',
    accent: 'bg-[#C9A96E] text-[#0B131E]',
    accentText: 'text-[#C9A96E]',
    brand: 'SERENITY COVE',
    eyebrow: 'Private Coastal Sanctuary',
    headline: 'Horizon Meets Effortless Luxury.',
    cta: 'Book Stay',
    image: '/images/photos/resort-hero.jpg',
  },
  'modern-boutique-hotel': {
    bg: 'bg-[#F5F2ED]',
    accent: 'bg-[#6B705C] text-white',
    accentText: 'text-[#6B705C]',
    brand: 'THE MERCER HOUSE',
    eyebrow: 'SoHo Townhouse Hotel',
    headline: 'Quiet Design in SoHo.',
    cta: 'Explore Rooms',
    image: '/images/photos/boutique-hotel.jpg',
    isLight: true,
  },
  'premium-online-business': {
    bg: 'bg-[#0F172A]',
    accent: 'bg-blue-600 text-white',
    accentText: 'text-blue-400',
    brand: 'KINETIX.',
    eyebrow: 'Workspace Hardware',
    headline: 'Precision Tools for Deep Work.',
    cta: 'Shop Collection',
    image: '/images/photos/business-desk.jpg',
  },
  'modern-ecommerce-business': {
    bg: 'bg-[#FAFAFA]',
    accent: 'bg-emerald-600 text-white',
    accentText: 'text-emerald-700',
    brand: 'LUMINA LIVING',
    eyebrow: 'Autumn Home Collection',
    headline: 'Thoughtful Objects for Calm.',
    cta: 'Shop Now',
    image: '/images/photos/ecommerce-home.jpg',
    isLight: true,
  },
  'premium-saas-landing': {
    bg: 'bg-[#070913]',
    accent: 'bg-cyan-500 text-slate-950',
    accentText: 'text-cyan-400',
    brand: 'PULSEFLOW',
    eyebrow: 'Product Telemetry AI',
    headline: 'Live Signals to Team Clarity.',
    cta: 'Start Trial',
    image: '/images/photos/saas-team.jpg',
  },
  'modern-digital-agency': {
    bg: 'bg-[#0A0A0A]',
    accent: 'bg-[#D9F99D] text-black',
    accentText: 'text-[#D9F99D]',
    brand: 'VANGUARD.',
    eyebrow: 'Brand • Product • Motion',
    headline: 'Brands People Remember.',
    cta: 'Start Project',
    image: '/images/photos/agency-studio.jpg',
  },
  'luxury-fashion-store': {
    bg: 'bg-[#FAF9F6]',
    accent: 'bg-[#111111] text-white',
    accentText: 'text-neutral-600',
    brand: 'ATELIER NOIR',
    eyebrow: 'Autumn / Winter Lookbook',
    headline: 'Monochrome Tailoring.',
    cta: 'Shop Lookbook',
    image: '/images/photos/fashion-luxury.jpg',
    isLight: true,
  },
  'modern-streetwear-store': {
    bg: 'bg-[#111215]',
    accent: 'bg-orange-500 text-black',
    accentText: 'text-orange-400',
    brand: 'NORTHSIDE',
    eyebrow: 'Capsule 04 // Utility',
    headline: 'Built for Concrete Sessions.',
    cta: 'Cop Drop 04',
    image: '/images/photos/streetwear-hero.jpg',
  },
};

export function ProjectPreviewThumbnail({
  slug,
  title,
  coverImage,
  priority = false,
}: {
  slug: string;
  title: string;
  coverImage: string | null;
  priority?: boolean;
}) {
  const theme = DEMO_PREVIEWS[slug];

  // If this is a custom-uploaded image (not one of the old SVG placeholders), render it directly
  if (
    !theme ||
    (coverImage &&
      !coverImage.startsWith('/images/demos/') &&
      !coverImage.startsWith('/images/project-'))
  ) {
    return coverImage ? (
      <Image
        src={coverImage}
        alt={title}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    ) : null;
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden ${theme.bg} transition-transform duration-500 group-hover:scale-[1.03]`}
    >
      {/* Mini Browser Chrome */}
      <div
        className={`flex items-center justify-between border-b px-3 py-1.5 text-[9px] ${
          theme.isLight
            ? 'border-black/10 bg-white/80 text-zinc-500'
            : 'border-white/10 bg-black/30 text-zinc-400'
        }`}
      >
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className={`font-mono text-[8px] font-semibold tracking-wider ${theme.accentText}`}>
          {theme.brand}
        </span>
        <span className="opacity-60">LIVE</span>
      </div>

      {/* Mini Website Hero Preview */}
      <div className="relative grid flex-1 grid-cols-12 items-center gap-2 p-3.5 sm:p-4">
        <div className="col-span-6 flex flex-col justify-center">
          <span
            className={`text-[8px] font-semibold uppercase tracking-wider ${theme.accentText}`}
          >
            {theme.eyebrow}
          </span>
          <p
            className={`mt-1 font-display text-xs font-bold leading-tight sm:text-sm ${
              theme.isLight ? 'text-zinc-900' : 'text-white'
            }`}
          >
            {theme.headline}
          </p>
          <span
            className={`mt-2.5 inline-block w-fit rounded-md px-2.5 py-1 text-[9px] font-semibold ${theme.accent}`}
          >
            {theme.cta}
          </span>
        </div>

        <div className="relative col-span-6 h-full min-h-[110px] overflow-hidden rounded-lg shadow-md">
          <Image
            src={theme.image}
            alt={title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 50vw, 220px"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
