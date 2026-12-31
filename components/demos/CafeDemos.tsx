'use client';

import { motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Coffee,
  MapPin,
  Phone,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

/* ============================================================================
   1. Modern Luxury Cafe Website — "Maison Velours"
   ============================================================================ */
const LUXURY_MENU = {
  'Signature Coffee': [
    {
      name: 'Velours Gold Espresso',
      desc: 'Single-origin Ethiopian ristretto layered with Madagascar vanilla cream and 24k gold leaf.',
      price: '$9',
    },
    {
      name: 'Saffron Cardamom Latte',
      desc: 'Velvety oat milk infused with Kashmiri saffron threads and freshly cracked green cardamom.',
      price: '$10',
    },
    {
      name: 'Smoked Maple Cortado',
      desc: 'Double espresso balanced with barrel-aged Vermont maple and micro-foam.',
      price: '$8',
    },
    {
      name: 'Nitro Bourbon Cold Brew',
      desc: '18-hour Kyoto cold extraction finished with Madagascar vanilla bean foam.',
      price: '$9.50',
    },
  ],
  'Artisanal Patisserie': [
    {
      name: 'Pistachio Rose Mille-Feuille',
      desc: 'Caramelized puff pastry, Bronte pistachio mousseline, and Damascus rose glaze.',
      price: '$14',
    },
    {
      name: 'Noir Hazelnut Tartlet',
      desc: '70% Valrhona dark chocolate ganache over roasted Piedmont hazelnut praline.',
      price: '$13',
    },
    {
      name: 'Truffle Brioche Croissant',
      desc: 'Cultured Normandy butter laminated dough with subtle black truffle honey.',
      price: '$11',
    },
    {
      name: 'Gold-Dusted Opera Cake',
      desc: 'Almond Joconde sponge soaked in espresso syrup with dark chocolate glaze.',
      price: '$15',
    },
  ],
  'All-Day Brunch': [
    {
      name: 'Brioche Eggs Royale',
      desc: 'Poached organic eggs, smoked Loch Duart salmon, and champagne hollandaise.',
      price: '$24',
    },
    {
      name: 'Burrata & Fig Tartine',
      desc: 'Sourdough country loaf, Pugliese burrata, roasted figs, and aged balsamic.',
      price: '$19',
    },
  ],
};

export function ModernLuxuryCafeDemo() {
  const [activeTab, setActiveTab] =
    useState<keyof typeof LUXURY_MENU>('Signature Coffee');
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserved, setReserved] = useState(false);

  return (
    <div className="min-h-screen bg-[#120E0C] text-[#F5EFE6] selection:bg-[#D4AF37]/30">
      <header className="border-b border-[#D4AF37]/15 bg-[#120E0C]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="font-serif text-xl tracking-[0.22em] text-[#D4AF37]">
            MAISON VELOURS
          </span>
          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.18em] text-[#D6CBBF] md:flex">
            <a href="#menu" className="hover:text-[#D4AF37]">
              Menu
            </a>
            <a href="#gallery" className="hover:text-[#D4AF37]">
              Gallery
            </a>
            <a href="#visit" className="hover:text-[#D4AF37]">
              Location
            </a>
          </nav>
          <button
            type="button"
            onClick={() => {
              setReserved(false);
              setReserveOpen(true);
            }}
            className="rounded-full border border-[#D4AF37] px-5 py-2 text-xs font-semibold uppercase tracking-widest text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-[#120E0C]"
          >
            Reserve Table
          </button>
        </div>
      </header>

      {/* Cinematic Full-Bleed Hero */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/15">
        <div className="absolute inset-0">
          <Image
            src="/images/photos/cafe-luxury.jpg"
            alt="Maison Velours luxury Parisian cafe interior"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#120E0C] via-[#120E0C]/85 to-[#120E0C]/40" />
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[#D4AF37]">
              Parisian Patisserie &amp; Espresso Salon
            </p>
            <h1 className="mt-4 font-serif text-4xl font-light leading-tight text-[#FAF4EB] sm:text-6xl">
              Where Morning Rituals Become{' '}
              <span className="italic text-[#D4AF37]">Timeless Art.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D6CBBF]">
              Rare single-origin micro-lots, French-inspired patisserie baked at
              dawn, and an intimate candlelit salon crafted for unhurried
              conversation.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#menu"
                className="rounded-full bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#120E0C] transition hover:brightness-110"
              >
                Explore the Menu
              </a>
              <button
                type="button"
                onClick={() => {
                  setReserved(false);
                  setReserveOpen(true);
                }}
                className="rounded-full border border-[#D4AF37]/60 bg-[#120E0C]/60 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#F5EFE6] backdrop-blur-sm transition hover:border-[#D4AF37]"
              >
                Book a Salon Table
              </button>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#191310]/90 p-3 shadow-2xl backdrop-blur-md">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/photos/cafe-pastry.jpg"
                  alt="Artisanal pastries at Maison Velours"
                  fill
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-3 pb-2 pt-4">
                <div>
                  <p className="font-serif text-lg text-[#FAF4EB]">
                    Reserve Tasting Flight
                  </p>
                  <p className="text-xs text-[#B5A798]">
                    Three curated pours + seasonal patisserie
                  </p>
                </div>
                <span className="font-serif text-lg text-[#D4AF37]">$28</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="border-b border-[#D4AF37]/15 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
              Curated Offerings
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#FAF4EB] sm:text-4xl">
              Food &amp; Beverage Menu
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {(Object.keys(LUXURY_MENU) as (keyof typeof LUXURY_MENU)[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    activeTab === tab
                      ? 'bg-[#D4AF37] text-[#120E0C]'
                      : 'border border-[#D4AF37]/25 text-[#D6CBBF] hover:border-[#D4AF37]'
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {LUXURY_MENU[activeTab].map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/15 bg-[#191310] p-6 transition hover:border-[#D4AF37]/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-xl text-[#FAF4EB]">
                    {item.name}
                  </h3>
                  <span className="font-serif text-lg text-[#D4AF37]">
                    {item.price}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#B5A798]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery & Location */}
      <section id="gallery" className="border-b border-[#D4AF37]/15 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#D4AF37]/15 bg-[#191310] p-8">
            <UtensilsCrossed className="h-6 w-6 text-[#D4AF37]" />
            <h2 className="mt-4 font-serif text-2xl text-[#FAF4EB]">
              Our Culinary Philosophy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C2B6A8]">
              Maison Velours sources micro-lot harvests roasted in small batches
              and pairs them with classic French viennoiserie crafted using
              cultured Normandy butter and stone-milled flour.
            </p>
          </div>

          <div
            id="visit"
            className="rounded-2xl border border-[#D4AF37]/15 bg-[#191310] p-8"
          >
            <MapPin className="h-6 w-6 text-[#D4AF37]" />
            <h2 className="mt-4 font-serif text-2xl text-[#FAF4EB]">
              Visit the Salon
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-[#C2B6A8]">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#D4AF37]" />
                <span>418 Aurelia Boulevard, Design District</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#D4AF37]" />
                <span>Mon &ndash; Sun: 7:30 AM &ndash; 9:00 PM</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                <span>+1 (555) 234-8890</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-[#8C7F70]">
        &copy; 2026 Maison Velours &bull; Parisian Patisserie &amp; Espresso Salon
      </footer>

      {reserveOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#D4AF37]/30 bg-[#191310] p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl text-[#FAF4EB]">
                Reserve a Table
              </h3>
              <button
                type="button"
                onClick={() => setReserveOpen(false)}
                className="text-[#B5A798] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {reserved ? (
              <div className="mt-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#D4AF37]" />
                <p className="mt-3 font-serif text-lg text-white">
                  Reservation Confirmed
                </p>
                <p className="mt-1 text-xs text-[#C2B6A8]">
                  We look forward to welcoming you at Maison Velours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setReserved(true);
                }}
                className="mt-5 space-y-4"
              >
                <input
                  required
                  type="text"
                  placeholder="Guest Name"
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#120E0C] px-4 py-2.5 text-sm text-white outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    type="date"
                    className="rounded-xl border border-[#D4AF37]/25 bg-[#120E0C] px-3 py-2.5 text-sm text-white outline-none"
                  />
                  <select className="rounded-xl border border-[#D4AF37]/25 bg-[#120E0C] px-3 py-2.5 text-sm text-white outline-none">
                    <option>2 Guests</option>
                    <option>4 Guests</option>
                    <option>6 Guests</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] py-3 text-xs font-semibold uppercase tracking-widest text-[#120E0C]"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Confirm Table</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   2. Premium Coffee Shop Website — "Roast & Ritual"
   ============================================================================ */
const COFFEE_ITEMS = [
  {
    id: 'c1',
    name: 'Kyoto Cold Drip',
    category: 'Cold Brew',
    notes: 'Dark cocoa, bergamot, silky finish',
    price: 6.5,
  },
  {
    id: 'c2',
    name: 'Oat Honey Flat White',
    category: 'Espresso',
    notes: 'Wildflower honey, toasted oat, double ristretto',
    price: 5.75,
  },
  {
    id: 'c3',
    name: 'Colombia Pink Bourbon V60',
    category: 'Filter',
    notes: 'Blood orange, jasmine, cane sugar',
    price: 7.0,
  },
  {
    id: 'c4',
    name: 'Cardamom Morning Bun',
    category: 'Bakery',
    notes: 'Flaky laminated pastry, brown butter glaze',
    price: 5.25,
  },
  {
    id: 'c5',
    name: 'Matcha Yuzu Tonic',
    category: 'Cold Brew',
    notes: 'Ceremonial Uji matcha, sparkling yuzu',
    price: 6.75,
  },
  {
    id: 'c6',
    name: 'Almond Frangipane Tart',
    category: 'Bakery',
    notes: 'Roasted almond cream, flaky crust',
    price: 6.0,
  },
];

export function PremiumCoffeeShopDemo() {
  const [cat, setCat] = useState('All');
  const [bagCount, setBagCount] = useState(0);
  const categories = ['All', 'Espresso', 'Filter', 'Cold Brew', 'Bakery'];
  const visible =
    cat === 'All'
      ? COFFEE_ITEMS
      : COFFEE_ITEMS.filter((i) => i.category === cat);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2C1D14]">
      <header className="border-b border-[#E7DDD1] bg-[#FAF6F0]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="font-display text-lg font-bold tracking-tight text-[#2C1D14]">
            ROAST &amp; RITUAL
          </span>
          <nav className="hidden items-center gap-6 text-sm font-medium text-[#6B5649] md:flex">
            <a href="#coffee-menu" className="hover:text-[#C86D51]">
              Menu
            </a>
            <a href="#roastery" className="hover:text-[#C86D51]">
              Roastery
            </a>
            <a href="#locations" className="hover:text-[#C86D51]">
              Locations
            </a>
          </nav>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#2C1D14] px-4 py-2 text-xs font-semibold text-[#FAF6F0]">
            <ShoppingBag className="h-3.5 w-3.5 text-[#E5987E]" />
            <span>Order ({bagCount})</span>
          </div>
        </div>
      </header>

      {/* Editorial Hero with Real Photography */}
      <section className="border-b border-[#E7DDD1] py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#C86D51]/15 px-3.5 py-1 text-xs font-semibold text-[#B45338]">
              Small-Batch Specialty Roastery
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-[#2C1D14] sm:text-6xl">
              Crafted Slowly. Poured Fresh Every Morning.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6B5649]">
              Direct-trade coffee roasted weekly in-house, paired with warm
              sourdough pastries and a sunlit neighborhood space.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#coffee-menu"
                className="rounded-xl bg-[#C86D51] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#B45338]"
              >
                Order Ahead
              </a>
              <a
                href="#roastery"
                className="rounded-xl border border-[#D7C8B8] bg-white px-6 py-3.5 text-sm font-semibold text-[#2C1D14] transition hover:border-[#C86D51]"
              >
                Our Brewing Guide
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/photos/coffee-shop.jpg"
                alt="Roast & Ritual specialty coffee bar"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 320px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
                <Image
                  src="/images/photos/coffee-pour.jpg"
                  alt="Artisan pour-over coffee"
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover"
                />
              </div>
              <div className="rounded-3xl bg-[#2C1D14] p-6 text-[#FAF6F0]">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#E5987E]">
                  Roast of the Week
                </p>
                <p className="mt-1 font-display text-xl font-bold">
                  Ethiopia Guji Natural
                </p>
                <p className="mt-1 text-xs text-[#D6C6B8]">
                  Blueberry, dark cocoa &amp; floral bergamot.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="coffee-menu" className="border-b border-[#E7DDD1] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold">Daily Menu</h2>
              <p className="mt-1 text-sm text-[#6B5649]">
                Tap any drink or pastry to add to your pickup order.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    cat === c
                      ? 'bg-[#2C1D14] text-[#FAF6F0]'
                      : 'border border-[#D7C8B8] bg-white text-[#6B5649] hover:text-[#2C1D14]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E7DDD1] bg-white p-6 transition hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-md bg-[#FAF6F0] px-2.5 py-1 text-[11px] font-semibold text-[#C86D51]">
                      {item.category}
                    </span>
                    <span className="font-display text-lg font-bold">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#6B5649]">{item.notes}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setBagCount((n) => n + 1)}
                  className="mt-5 w-full rounded-xl border border-[#2C1D14]/15 bg-[#FAF6F0] py-2.5 text-xs font-semibold text-[#2C1D14] transition hover:bg-[#2C1D14] hover:text-white"
                >
                  + Add to Order
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roastery & Locations */}
      <section id="roastery" className="border-b border-[#E7DDD1] py-16">
        <div
          id="locations"
          className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2"
        >
          <div className="rounded-2xl border border-[#E7DDD1] bg-white p-7">
            <h3 className="font-display text-xl font-bold">
              Direct-Trade Roastery
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#6B5649]">
              We partner directly with family-owned farms in Colombia, Ethiopia,
              and Guatemala, paying above fair-trade minimums for exceptional
              cup quality.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E7DDD1] bg-white p-7">
            <h3 className="font-display text-xl font-bold">
              Flagship Coffee Bar
            </h3>
            <p className="mt-2 text-sm text-[#6B5649]">
              742 Maple Street, Arts District &bull; Open Daily 6:30 AM &ndash;
              6:00 PM
            </p>
            <p className="mt-1 text-sm text-[#6B5649]">
              Free Wi-Fi, sunlit patio seating, and pour-over bar.
            </p>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-[#7A6557]">
        &copy; 2026 Roast &amp; Ritual Coffee Roasters
      </footer>
    </div>
  );
}
