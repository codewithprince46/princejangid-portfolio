'use client';

import {
  Check,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

interface StoreProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  desc: string;
}

/* ============================================================================
   6. Premium Online Business Website — "Kinetix Workspace"
   ============================================================================ */
const KINETIX_PRODUCTS: StoreProduct[] = [
  {
    id: 'k1',
    name: 'Kinetix Pro Standing Desk',
    category: 'Desks',
    price: 890,
    desc: 'Dual-motor whisper-quiet steel frame with solid walnut surface and hidden cable tray.',
  },
  {
    id: 'k2',
    name: 'AeroMesh Ergonomic Chair',
    category: 'Seating',
    price: 640,
    desc: 'Dynamic lumbar support, 4D armrests, and breathable woven elastomer mesh.',
  },
  {
    id: 'k3',
    name: 'Studio Monitor Riser',
    category: 'Accessories',
    price: 185,
    desc: 'Anodized aluminum shelf with integrated MagSafe dock and felt storage drawer.',
  },
  {
    id: 'k4',
    name: 'Halo Linear Desk Lamp',
    category: 'Lighting',
    price: 220,
    desc: 'CRI 97+ asymmetric LED bar with stepless touch dimming and warm-to-daylight dial.',
  },
];

export function PremiumOnlineBusinessDemo() {
  const [cart, setCart] = useState<{ product: StoreProduct; qty: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<StoreProduct | null>(null);
  const [search, setSearch] = useState('');

  const addToCart = (product: StoreProduct) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const filtered = KINETIX_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const total = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100">
      <header className="border-b border-slate-800 bg-[#0F172A]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="font-display text-lg font-bold tracking-tight text-white">
            KINETIX<span className="text-blue-500">.</span>
          </span>
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#kinetix-products" className="hover:text-white">
              Hardware
            </a>
            <a href="#kinetix-features" className="hover:text-white">
              Engineering
            </a>
          </nav>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart ({cart.reduce((s, i) => s + i.qty, 0)})</span>
          </button>
        </div>
      </header>

      <section className="border-b border-slate-800 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              Modular Workspace Hardware
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
              Precision Tools for Deep Creative Work.
            </h1>
            <p className="mt-5 max-w-xl text-base text-slate-400">
              Engineered desks, ergonomic seating, and desk architecture built
              for software engineers, designers, and modern studios.
            </p>
            <div className="mt-8">
              <a
                href="#kinetix-products"
                className="inline-block rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-500"
              >
                Shop Workspace Collection
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-700 shadow-2xl">
              <Image
                src="/images/photos/business-desk.jpg"
                alt="Kinetix Workspace hardware setup"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="kinetix-products" className="border-b border-slate-800 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="font-display text-3xl font-bold text-white">
              Featured Hardware
            </h2>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search hardware..."
                className="w-full rounded-xl border border-slate-700 bg-[#162033] py-2 pl-9 pr-3 text-xs text-white outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#162033] p-5"
              >
                <div>
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <Image
                      src="/images/photos/business-desk.jpg"
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 260px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-4 text-xs font-medium text-blue-400">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-400">{item.desc}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
                  <span className="font-display text-lg font-bold">
                    ${item.price}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProduct(item)}
                      className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kinetix-features" className="border-b border-slate-800 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6">
          <div className="rounded-2xl border border-slate-800 bg-[#162033] p-6">
            <Check className="h-5 w-5 text-blue-400" />
            <h3 className="mt-3 font-semibold text-white">10-Year Warranty</h3>
            <p className="mt-1 text-xs text-slate-400">
              Industrial-grade motors and solid hardwood surfaces.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#162033] p-6">
            <Package className="h-5 w-5 text-blue-400" />
            <h3 className="mt-3 font-semibold text-white">Free Studio Delivery</h3>
            <p className="mt-1 text-xs text-slate-400">
              Carbon-neutral shipping with 30-day workspace trial.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#162033] p-6">
            <Sparkles className="h-5 w-5 text-blue-400" />
            <h3 className="mt-3 font-semibold text-white">Cable-Free Setup</h3>
            <p className="mt-1 text-xs text-slate-400">
              Magnetic channels and integrated power delivery.
            </p>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-slate-500">
        &copy; 2026 Kinetix Workspace Hardware
      </footer>

      {activeProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#162033] p-6">
            <div className="flex justify-between">
              <h3 className="font-display text-xl font-bold text-white">
                {activeProduct.name}
              </h3>
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-300">{activeProduct.desc}</p>
            <div className="mt-6 flex items-center justify-between">
              <span className="font-display text-2xl font-bold text-blue-400">
                ${activeProduct.price}
              </span>
              <button
                type="button"
                onClick={() => {
                  addToCart(activeProduct);
                  setActiveProduct(null);
                }}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/65">
          <div className="flex h-full w-full max-w-sm flex-col bg-[#162033] p-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="font-display text-lg font-bold">Your Cart</h3>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="text-sm text-slate-400">Your cart is empty.</p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between rounded-xl bg-[#0F172A] p-3"
                  >
                    <div>
                      <p className="text-sm font-semibold">{item.product.name}</p>
                      <p className="text-xs text-slate-400">
                        ${item.product.price} &times; {item.qty}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setCart(cart.filter((c) => c.product.id !== item.product.id))
                      }
                      className="text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="border-t border-slate-800 pt-4">
              <div className="flex justify-between text-sm font-semibold">
                <span>Subtotal</span>
                <span>${total}</span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-4 w-full rounded-xl bg-blue-600 py-3 text-xs font-semibold text-white"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   7. Modern E-commerce Business Website — "Lumina Home & Living"
   ============================================================================ */
const LUMINA_ITEMS: StoreProduct[] = [
  {
    id: 'l1',
    name: 'Ceramic Pour-Over Set',
    category: 'Kitchen',
    price: 78,
    desc: 'Matte stoneware carafe and dripper glazed in warm alabaster.',
  },
  {
    id: 'l2',
    name: 'Woven Linen Throw',
    category: 'Textiles',
    price: 115,
    desc: '100% European flax linen throw with subtle sage stripe.',
  },
  {
    id: 'l3',
    name: 'Sculptural Oak Table Lamp',
    category: 'Lighting',
    price: 165,
    desc: 'Turned white oak base with diffused pleated rice-paper shade.',
  },
  {
    id: 'l4',
    name: 'Botanical Soy Candle',
    category: 'Fragrance',
    price: 42,
    desc: 'Cedarwood, bergamot, and wild fig hand-poured in smoked glass.',
  },
];

export function ModernEcommerceBusinessDemo() {
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<{ product: StoreProduct; qty: number }[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  const visible = LUMINA_ITEMS.filter(
    (i) =>
      (cat === 'All' || i.category === cat) &&
      i.name.toLowerCase().includes(search.toLowerCase())
  );

  const add = (p: StoreProduct) => {
    setCart((prev) => {
      const found = prev.find((i) => i.product.id === p.id);
      if (found) {
        return prev.map((i) =>
          i.product.id === p.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product: p, qty: 1 }];
    });
    setBagOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-zinc-900">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="font-display text-lg font-bold tracking-tight">
            LUMINA LIVING
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Bag ({cart.reduce((s, i) => s + i.qty, 0)})</span>
            </button>
          </div>
        </div>
      </header>

      <section className="border-b border-zinc-200 bg-zinc-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              New Autumn Collection
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Thoughtful Objects for Everyday Calm.
            </h1>
            <p className="mt-4 max-w-xl text-base text-zinc-600">
              Curated ceramics, natural textiles, and warm lighting crafted by
              independent artisans.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-md">
              <Image
                src="/images/photos/ecommerce-home.jpg"
                alt="Lumina Living interior collection"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {['All', 'Kitchen', 'Textiles', 'Lighting', 'Fragrance'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    cat === c
                      ? 'bg-zinc-900 text-white'
                      : 'border border-zinc-300 text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-56">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search homeware..."
                className="w-full rounded-full border border-zinc-300 py-1.5 pl-9 pr-3 text-xs outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 transition hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <Image
                      src="/images/photos/ecommerce-home.jpg"
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 260px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-4 text-xs font-medium text-emerald-700">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500">{item.desc}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
                  <span className="font-semibold">${item.price}</span>
                  <button
                    type="button"
                    onClick={() => add(item)}
                    className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-zinc-500">
        &copy; 2026 Lumina Home &amp; Living
      </footer>

      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45">
          <div className="flex h-full w-full max-w-sm flex-col bg-white p-6">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <h3 className="font-display text-lg font-bold">Shopping Bag</h3>
              <button type="button" onClick={() => setBagOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="text-sm text-zinc-500">Your bag is empty.</p>
              ) : (
                cart.map((i) => (
                  <div
                    key={i.product.id}
                    className="flex items-center justify-between rounded-xl border border-zinc-200 p-3"
                  >
                    <div>
                      <p className="text-sm font-semibold">{i.product.name}</p>
                      <p className="text-xs text-zinc-500">
                        ${i.product.price} &times; {i.qty}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setCart(cart.filter((c) => c.product.id !== i.product.id))
                      }
                      className="text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="border-t border-zinc-200 pt-4">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>
                  ${cart.reduce((s, i) => s + i.product.price * i.qty, 0)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="mt-4 w-full rounded-full bg-emerald-600 py-3 text-xs font-semibold text-white"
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
