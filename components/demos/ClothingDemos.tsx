'use client';

import { ShoppingBag, Trash2, X } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

interface FashionItem {
  id: string;
  name: string;
  category: string;
  price: number;
  sizes: string[];
  desc: string;
}

/* ============================================================================
   10. Luxury Fashion Clothing Store — "ATELIER NOIR"
   ============================================================================ */
const ATELIER_ITEMS: FashionItem[] = [
  {
    id: 'an1',
    name: 'Double-Breasted Cashmere Coat',
    category: 'Outerwear',
    price: 1290,
    sizes: ['S', 'M', 'L'],
    desc: 'Italian brushed cashmere-wool blend with peak lapels and horn buttons.',
  },
  {
    id: 'an2',
    name: 'Architectural Silk Shirt',
    category: 'Tailoring',
    price: 420,
    sizes: ['XS', 'S', 'M', 'L'],
    desc: 'Fluid mulberry silk with concealed placket and elongated cuffs.',
  },
  {
    id: 'an3',
    name: 'Pleated Wool Trousers',
    category: 'Tailoring',
    price: 490,
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'High-waisted wide-leg silhouette tailored in virgin merino wool.',
  },
  {
    id: 'an4',
    name: 'Sculpted Calfskin Tote',
    category: 'Accessories',
    price: 760,
    sizes: ['One Size'],
    desc: 'Full-grain Italian calfskin with suede lining and brushed palladium hardware.',
  },
];

export function LuxuryFashionStoreDemo() {
  const [cat, setCat] = useState('All');
  const [bag, setBag] = useState<{ item: FashionItem; size: string }[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  const visible =
    cat === 'All'
      ? ATELIER_ITEMS
      : ATELIER_ITEMS.filter((i) => i.category === cat);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111]">
      <header className="border-b border-[#E5E5E0] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="font-serif text-lg tracking-[0.25em]">
            ATELIER NOIR
          </span>
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="inline-flex items-center gap-2 border border-[#111111] px-4 py-1.5 text-xs uppercase tracking-widest hover:bg-[#111111] hover:text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Bag ({bag.length})</span>
          </button>
        </div>
      </header>

      <section className="border-b border-[#E5E5E0] py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
              Autumn / Winter Lookbook
            </p>
            <h1 className="mt-4 font-serif text-4xl font-light leading-tight sm:text-6xl">
              Monochrome Tailoring &amp; Quiet Permanence.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-600">
              Architectural silhouettes cut from natural Italian textiles, designed
              to outlast seasonal trends.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/images/photos/fashion-luxury.jpg"
                alt="Atelier Noir luxury fashion campaign"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5E5E0] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap gap-2">
            {['All', 'Outerwear', 'Tailoring', 'Accessories'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-4 py-1.5 text-xs uppercase tracking-widest transition ${
                  cat === c
                    ? 'bg-[#111111] text-white'
                    : 'border border-[#D4D4CE] text-neutral-600 hover:text-black'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between border border-[#E5E5E0] bg-white p-5"
              >
                <div>
                  <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
                    <Image
                      src="/images/photos/fashion-luxury.jpg"
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 260px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-4 text-[11px] uppercase tracking-widest text-neutral-500">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-serif text-lg">{item.name}</h3>
                  <p className="mt-1 text-xs text-neutral-500">{item.desc}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#E5E5E0] pt-4">
                  <span className="text-sm font-medium">${item.price}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setBag([...bag, { item, size: item.sizes[0] }]);
                      setBagOpen(true);
                    }}
                    className="bg-[#111111] px-3.5 py-1.5 text-[11px] uppercase tracking-widest text-white hover:bg-neutral-800"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-xs uppercase tracking-widest text-neutral-500">
        &copy; 2026 Atelier Noir Paris
      </footer>

      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45">
          <div className="flex h-full w-full max-w-sm flex-col bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#E5E5E0] pb-4">
              <h3 className="font-serif text-lg tracking-wider">SHOPPING BAG</h3>
              <button type="button" onClick={() => setBagOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
              {bag.length === 0 ? (
                <p className="text-sm text-neutral-500">Your bag is empty.</p>
              ) : (
                bag.map((entry, idx) => (
                  <div
                    key={`${entry.item.id}-${idx}`}
                    className="flex items-center justify-between border border-[#E5E5E0] p-3"
                  >
                    <div>
                      <p className="font-serif text-sm">{entry.item.name}</p>
                      <p className="text-xs text-neutral-500">
                        Size {entry.size} &bull; ${entry.item.price}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBag(bag.filter((_, i) => i !== idx))}
                      className="text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="border-t border-[#E5E5E0] pt-4">
              <div className="flex justify-between text-sm font-medium">
                <span>Total</span>
                <span>${bag.reduce((s, e) => s + e.item.price, 0)}</span>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="mt-4 w-full bg-[#111111] py-3 text-xs uppercase tracking-widest text-white"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   11. Modern Streetwear Clothing Store — "NORTHSIDE SUPPLY"
   ============================================================================ */
const STREET_ITEMS: FashionItem[] = [
  {
    id: 'ns1',
    name: 'Heavyweight Boxy Hoodie',
    category: 'Hoodies',
    price: 135,
    sizes: ['M', 'L', 'XL'],
    desc: '520gsm French terry cotton with puff-print back graphic and drop shoulders.',
  },
  {
    id: 'ns2',
    name: 'Ripstop Cargo Pant',
    category: 'Bottoms',
    price: 155,
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'Articulated knees, gusseted utility pockets, and adjustable ankle toggles.',
  },
  {
    id: 'ns3',
    name: 'Distressed Graphic Tee',
    category: 'Tees',
    price: 68,
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'Enzyme-washed vintage charcoal jersey with bold orange chest hit.',
  },
  {
    id: 'ns4',
    name: 'Nylon Technical Cap',
    category: 'Headwear',
    price: 48,
    sizes: ['One Size'],
    desc: 'Water-repellent 6-panel unstructured cap with reflective webbing.',
  },
];

export function ModernStreetwearStoreDemo() {
  const [cat, setCat] = useState('All');
  const [cart, setCart] = useState<{ item: FashionItem; size: string }[]>([]);
  const [open, setOpen] = useState(false);

  const visible =
    cat === 'All'
      ? STREET_ITEMS
      : STREET_ITEMS.filter((i) => i.category === cat);

  return (
    <div className="min-h-screen bg-[#111215] text-white">
      <div className="bg-orange-500 px-4 py-1.5 text-center font-mono text-[11px] font-bold uppercase tracking-widest text-black">
        DROP 04 LIVE NOW &bull; FREE EXPRESS SHIPPING OVER $150
      </div>

      <header className="border-b border-white/10 bg-[#111215]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="font-display text-lg font-black tracking-tight">
            NORTHSIDE<span className="text-orange-500">.</span>SUPPLY
          </span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold uppercase text-black hover:bg-orange-400"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Cart ({cart.length})</span>
          </button>
        </div>
      </header>

      <section className="border-b border-white/10 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="rounded bg-orange-500/20 px-2.5 py-1 font-mono text-xs font-semibold text-orange-400">
              CAPSULE 04 // WINTER UTILITY
            </span>
            <h1 className="mt-4 font-display text-4xl font-black uppercase tracking-tight sm:text-6xl">
              Built for Concrete &amp; Late-Night Sessions.
            </h1>
            <p className="mt-4 max-w-xl text-sm text-zinc-400">
              Heavyweight fleece, technical ripstop silhouettes, and limited-run
              graphic essentials.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/images/photos/streetwear-hero.jpg"
                alt="Northside Supply streetwear capsule"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap gap-2">
            {['All', 'Hoodies', 'Bottoms', 'Tees', 'Headwear'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-lg px-4 py-1.5 font-mono text-xs font-bold uppercase transition ${
                  cat === c
                    ? 'bg-orange-500 text-black'
                    : 'border border-white/15 text-zinc-400 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#18191E] p-5"
              >
                <div>
                  <div className="relative aspect-square overflow-hidden rounded-lg">
                    <Image
                      src="/images/photos/streetwear-hero.jpg"
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 260px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-4 font-mono text-[11px] uppercase text-orange-400">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">{item.desc}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-mono text-base font-bold">
                    ${item.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setCart([...cart, { item, size: item.sizes[0] }]);
                      setOpen(true);
                    }}
                    className="rounded-lg bg-orange-500 px-3.5 py-1.5 text-xs font-bold uppercase text-black hover:bg-orange-400"
                  >
                    Cop Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 text-center font-mono text-xs text-zinc-500">
        &copy; 2026 NORTHSIDE SUPPLY
      </footer>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70">
          <div className="flex h-full w-full max-w-sm flex-col bg-[#18191E] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-display text-lg font-bold uppercase">
                Your Cart
              </h3>
              <button type="button" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="text-sm text-zinc-400">Cart is empty.</p>
              ) : (
                cart.map((entry, idx) => (
                  <div
                    key={`${entry.item.id}-${idx}`}
                    className="flex items-center justify-between rounded-lg bg-[#111215] p-3"
                  >
                    <div>
                      <p className="text-sm font-bold">{entry.item.name}</p>
                      <p className="font-mono text-xs text-zinc-400">
                        {entry.size} &bull; ${entry.item.price}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCart(cart.filter((_, i) => i !== idx))}
                      className="text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="flex justify-between font-mono text-sm font-bold">
                <span>TOTAL</span>
                <span>${cart.reduce((s, e) => s + e.item.price, 0)}</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-4 w-full rounded-lg bg-orange-500 py-3 text-xs font-bold uppercase text-black"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
