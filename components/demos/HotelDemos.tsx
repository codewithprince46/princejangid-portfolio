'use client';

import {
  Calendar,
  CheckCircle2,
  MapPin,
  Sparkles,
  Utensils,
  Waves,
  Wifi,
  X,
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

/* ============================================================================
   4. Luxury Resort & Hotel Website — "Serenity Cove Resort"
   ============================================================================ */
const RESORT_SUITES = [
  {
    id: 'ocean-villa',
    name: 'Oceanfront Infinity Villa',
    size: '145 m²',
    guests: 'Up to 4 Guests',
    price: '$890 / night',
    image: '/images/photos/resort-suite.jpg',
    desc: 'Private heated plunge pool, panoramic sea terrace, outdoor rain shower, and dedicated butler service.',
    amenities: ['Private Infinity Pool', 'Ocean Terrace', '24h Butler', 'Breakfast Included'],
  },
  {
    id: 'cliff-suite',
    name: 'Cliffside Sunset Suite',
    size: '95 m²',
    guests: 'Up to 2 Guests',
    price: '$620 / night',
    image: '/images/photos/resort-hero.jpg',
    desc: 'Elevated coastal views, handcrafted teak interiors, freestanding soaking tub, and private dining loggia.',
    amenities: ['Sunset Balcony', 'Deep Soaking Tub', 'Espresso Bar', 'Spa Access'],
  },
  {
    id: 'garden-pavilion',
    name: 'Botanical Garden Pavilion',
    size: '80 m²',
    guests: 'Up to 3 Guests',
    price: '$480 / night',
    image: '/images/photos/resort-suite.jpg',
    desc: 'Secluded tropical courtyard, floor-to-ceiling glass doors, and tranquil koi pond walkway.',
    amenities: ['Private Courtyard', 'King Canopy Bed', 'High-Speed Wi-Fi', 'Yoga Deck'],
  },
];

export function LuxuryResortHotelDemo() {
  const [selectedSuite, setSelectedSuite] = useState<
    (typeof RESORT_SUITES)[number] | null
  >(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B131E] text-[#F4EFE6]">
      <header className="border-b border-[#C9A96E]/20 bg-[#0B131E]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="font-serif text-xl tracking-[0.2em] text-[#C9A96E]">
            SERENITY COVE
          </span>
          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.18em] text-slate-300 md:flex">
            <a href="#suites" className="hover:text-[#C9A96E]">
              Suites
            </a>
            <a href="#amenities" className="hover:text-[#C9A96E]">
              Amenities
            </a>
            <a href="#resort-contact" className="hover:text-[#C9A96E]">
              Contact
            </a>
          </nav>
          <a
            href="#booking-bar"
            className="rounded-lg bg-[#C9A96E] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B131E] transition hover:brightness-110"
          >
            Book Stay
          </a>
        </div>
      </header>

      {/* Full-Width Cinematic Resort Photography Hero */}
      <section className="relative overflow-hidden border-b border-[#C9A96E]/15 py-24 sm:py-32">
        <div className="absolute inset-0">
          <Image
            src="/images/photos/resort-hero.jpg"
            alt="Serenity Cove coastal luxury resort"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B131E]/75 via-[#0B131E]/70 to-[#0B131E]" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9A96E]">
            Private Coastal Sanctuary
          </p>
          <h1 className="mt-4 font-serif text-4xl font-light leading-tight text-white sm:text-6xl">
            Where the Horizon Meets{' '}
            <span className="italic text-[#C9A96E]">Effortless Luxury.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-200">
            Architectural cliffside villas, Michelin-inspired coastal dining,
            and holistic spa rituals overlooking turquoise waters.
          </p>

          <form
            id="booking-bar"
            onSubmit={(e) => {
              e.preventDefault();
              setBookingConfirmed(true);
            }}
            className="mx-auto mt-12 grid max-w-4xl gap-3 rounded-2xl border border-[#C9A96E]/35 bg-[#111C2D]/90 p-4 text-left backdrop-blur-md sm:grid-cols-4"
          >
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#C9A96E]">
                Check-In
              </label>
              <input
                type="date"
                required
                className="mt-1 w-full rounded-lg bg-[#0B131E] px-3 py-2 text-xs text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#C9A96E]">
                Check-Out
              </label>
              <input
                type="date"
                required
                className="mt-1 w-full rounded-lg bg-[#0B131E] px-3 py-2 text-xs text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#C9A96E]">
                Guests
              </label>
              <select className="mt-1 w-full rounded-lg bg-[#0B131E] px-3 py-2 text-xs text-white outline-none">
                <option>2 Adults</option>
                <option>2 Adults, 1 Child</option>
                <option>4 Adults</option>
              </select>
            </div>
            <button
              type="submit"
              className="mt-auto flex h-10 items-center justify-center gap-2 rounded-lg bg-[#C9A96E] text-xs font-semibold uppercase tracking-wider text-[#0B131E] transition hover:brightness-110"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Check Availability</span>
            </button>
          </form>

          {bookingConfirmed && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs text-emerald-200">
              <CheckCircle2 className="h-4 w-4" />
              <span>Suites are available for your selected dates!</span>
            </p>
          )}
        </div>
      </section>

      {/* Suites */}
      <section id="suites" className="border-b border-[#C9A96E]/15 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl text-white sm:text-4xl">
            Villas &amp; Suites
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {RESORT_SUITES.map((suite) => (
              <div
                key={suite.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C9A96E]/20 bg-[#111C2D] transition hover:border-[#C9A96E]/50"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={suite.image}
                      alt={suite.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs text-[#C9A96E]">
                      <span>{suite.size}</span>
                      <span>{suite.guests}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl text-white">
                      {suite.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {suite.desc}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                  <span className="font-serif text-lg text-[#C9A96E]">
                    {suite.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedSuite(suite)}
                    className="rounded-lg border border-[#C9A96E]/40 px-3.5 py-1.5 text-xs font-medium text-[#F4EFE6] transition hover:bg-[#C9A96E] hover:text-[#0B131E]"
                  >
                    Room Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities & Contact */}
      <section id="amenities" className="border-b border-[#C9A96E]/15 py-16">
        <div
          id="resort-contact"
          className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6"
        >
          <div className="rounded-2xl border border-[#C9A96E]/20 bg-[#111C2D] p-6">
            <Waves className="h-6 w-6 text-[#C9A96E]" />
            <h3 className="mt-3 font-serif text-lg text-white">
              Infinity Lagoon &amp; Spa
            </h3>
            <p className="mt-1.5 text-xs text-slate-300">
              Heated saltwater infinity pools and holistic thalassotherapy.
            </p>
          </div>
          <div className="rounded-2xl border border-[#C9A96E]/20 bg-[#111C2D] p-6">
            <Utensils className="h-6 w-6 text-[#C9A96E]" />
            <h3 className="mt-3 font-serif text-lg text-white">
              Coastal Fine Dining
            </h3>
            <p className="mt-1.5 text-xs text-slate-300">
              Ocean-to-table tasting menus and sommelier cellar pairings.
            </p>
          </div>
          <div className="rounded-2xl border border-[#C9A96E]/20 bg-[#111C2D] p-6">
            <MapPin className="h-6 w-6 text-[#C9A96E]" />
            <h3 className="mt-3 font-serif text-lg text-white">
              Concierge &amp; Arrival
            </h3>
            <p className="mt-1.5 text-xs text-slate-300">
              Amalfi Coastline Drive &bull; Private yacht &amp; helipad transfer.
            </p>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-slate-400">
        &copy; 2026 Serenity Cove Resort &bull; Coastal Sanctuary
      </footer>

      {selectedSuite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-[#C9A96E]/35 bg-[#111C2D] p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#C9A96E]">
                  {selectedSuite.size} &bull; {selectedSuite.guests}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-white">
                  {selectedSuite.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSuite(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selectedSuite.desc}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {selectedSuite.amenities.map((a) => (
                <div
                  key={a}
                  className="flex items-center gap-2 rounded-lg bg-[#0B131E] px-3 py-2 text-xs text-slate-200"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#C9A96E]" />
                  <span>{a}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="font-serif text-xl text-[#C9A96E]">
                {selectedSuite.price}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedSuite(null);
                  setBookingConfirmed(true);
                }}
                className="rounded-xl bg-[#C9A96E] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B131E]"
              >
                Reserve Suite
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   5. Modern Boutique Hotel Website — "The Mercer House"
   ============================================================================ */
const BOUTIQUE_ROOMS = [
  {
    name: 'Atelier Loft King',
    rate: '$340 / night',
    image: '/images/photos/boutique-room.jpg',
    desc: 'High-timber ceilings, Belgian linen bedding, and curated local art.',
  },
  {
    name: 'Courtyard Terrace Suite',
    rate: '$460 / night',
    image: '/images/photos/boutique-hotel.jpg',
    desc: 'Private Juliet balcony overlooking our olive-tree inner courtyard.',
  },
  {
    name: 'Penthouse Studio',
    rate: '$680 / night',
    image: '/images/photos/boutique-room.jpg',
    desc: 'Wrap-around city skyline views, vinyl listening corner, and wet bar.',
  },
];

export function ModernBoutiqueHotelDemo() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#1A1A1A]">
      <header className="border-b border-[#E2DDD5] bg-[#F5F2ED]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="font-serif text-lg font-medium tracking-wider">
            THE MERCER HOUSE
          </span>
          <nav className="hidden items-center gap-6 text-xs uppercase tracking-widest text-[#525252] md:flex">
            <a href="#mercer-rooms" className="hover:text-[#1A1A1A]">
              Rooms
            </a>
            <a href="#mercer-gallery" className="hover:text-[#1A1A1A]">
              Amenities
            </a>
          </nav>
          <a
            href="#mercer-rooms"
            className="rounded-md bg-[#6B705C] px-4 py-2 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#585C4B]"
          >
            Reserve
          </a>
        </div>
      </header>

      <section className="border-b border-[#E2DDD5] py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.25em] text-[#6B705C]">
              Architectural Boutique Stay
            </p>
            <h1 className="mt-3 font-serif text-4xl font-light leading-tight sm:text-6xl">
              Quiet Design in the Heart of SoHo.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#525252]">
              An intimate 28-room townhouse hotel blending tactile natural
              materials, a private rooftop conservatory, and neighborhood warmth.
            </p>
            <div className="mt-8 flex gap-3">
              <a
                href="#mercer-rooms"
                className="rounded-md bg-[#1A1A1A] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#333333]"
              >
                Explore Rooms
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-md">
              <Image
                src="/images/photos/boutique-hotel.jpg"
                alt="The Mercer House courtyard lounge"
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 300px"
                className="object-cover"
              />
            </div>
            <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-xl shadow-md">
              <Image
                src="/images/photos/boutique-room.jpg"
                alt="The Mercer House suite interior"
                fill
                sizes="(max-width: 1024px) 50vw, 300px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="mercer-rooms" className="border-b border-[#E2DDD5] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl">Curated Rooms &amp; Suites</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {BOUTIQUE_ROOMS.map((room) => (
              <div
                key={room.name}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#E2DDD5] bg-white"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl">{room.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#525252]">
                      {room.desc}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[#E2DDD5] px-6 py-4">
                  <span className="text-sm font-semibold">{room.rate}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedRoom(room.name)}
                    className="rounded-md bg-[#6B705C] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#585C4B]"
                  >
                    Book Room
                  </button>
                </div>
              </div>
            ))}
          </div>

          {selectedRoom && (
            <div className="mt-6 flex items-center justify-between rounded-xl border border-[#6B705C]/30 bg-white px-5 py-3 text-sm">
              <span>
                Selected <strong>{selectedRoom}</strong> &mdash; Instant
                confirmation available.
              </span>
              <button
                type="button"
                onClick={() => setSelectedRoom(null)}
                className="text-xs text-[#6B705C] underline"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </section>

      <section id="mercer-gallery" className="border-b border-[#E2DDD5] py-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 text-sm text-[#525252] sm:px-6">
          <span className="flex items-center gap-2">
            <Wifi className="h-4 w-4 text-[#6B705C]" /> Fiber Wi-Fi
          </span>
          <span className="flex items-center gap-2">
            <Utensils className="h-4 w-4 text-[#6B705C]" /> In-Room Dining
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#6B705C]" /> 142 Mercer Street, NY
          </span>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-[#737373]">
        &copy; 2026 The Mercer House &bull; SoHo Boutique Hotel
      </footer>
    </div>
  );
}
