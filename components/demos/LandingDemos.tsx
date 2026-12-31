'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Layers,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

/* ============================================================================
   8. Premium SaaS Landing Page — "PulseFlow AI"
   ============================================================================ */
export function PremiumSaasLandingDemo() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="min-h-screen bg-[#070913] text-slate-100">
      <header className="border-b border-white/[0.07] bg-[#070913]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="flex items-center gap-2 font-display text-lg font-bold">
            <Zap className="h-5 w-5 text-cyan-400" />
            PulseFlow
          </span>
          <nav className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
            <a href="#saas-features" className="hover:text-white">
              Features
            </a>
            <a href="#saas-pricing" className="hover:text-white">
              Pricing
            </a>
          </nav>
          <a
            href="#saas-pricing"
            className="rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-xs font-semibold text-white"
          >
            Start Free Trial
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/[0.07] py-16 sm:py-24">
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[640px] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[130px]" />
        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1 text-xs font-medium text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            Automated Product Telemetry
          </span>
          <h1 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
            Turn Live Product Signals Into{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Instant Team Clarity.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-400">
            Unify release velocity, error spikes, and user funnels in one
            real-time command center built for modern engineering teams.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="#saas-pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20"
            >
              <span>Deploy Workspace</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#saas-features"
              className="rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-200 hover:bg-white/[0.07]"
            >
              Explore Features
            </a>
          </div>

          {/* Product UI Visual */}
          <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#0E1324] p-2 shadow-2xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
              <Image
                src="/images/photos/saas-team.jpg"
                alt="PulseFlow AI telemetry dashboard"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="saas-features" className="border-b border-white/[0.07] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Bot,
                title: 'AI Anomaly Triage',
                desc: 'Automatically groups noisy alerts and pinpoints the exact commit behind regressions.',
              },
              {
                icon: BarChart3,
                title: 'Sub-Second Funnels',
                desc: 'Slice conversion journeys across releases, devices, and feature flags in real time.',
              },
              {
                icon: Shield,
                title: 'SOC2-Ready Audit Logs',
                desc: 'Role-based permissions, SSO, and encrypted event pipelines out of the box.',
              },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-white/10 bg-[#0E1324] p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="saas-pricing" className="border-b border-white/[0.07] py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold text-white">
            Simple, Predictable Pricing
          </h2>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E1324] p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium ${
                !annual ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium ${
                annual ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>

          <div className="mt-10 grid gap-6 text-left md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#0E1324] p-7">
              <p className="text-sm font-semibold text-cyan-300">Starter</p>
              <p className="mt-3 font-display text-4xl font-bold">
                ${annual ? 24 : 29}
                <span className="text-sm font-normal text-slate-400"> / mo</span>
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" /> Up to 5 team seats
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" /> 1M monthly events
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-cyan-400/40 bg-gradient-to-b from-[#131B33] to-[#0E1324] p-7">
              <p className="text-sm font-semibold text-cyan-300">Growth</p>
              <p className="mt-3 font-display text-4xl font-bold">
                ${annual ? 79 : 99}
                <span className="text-sm font-normal text-slate-400"> / mo</span>
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" /> Unlimited seats
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan-400" /> AI Anomaly Triage
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-slate-500">
        &copy; 2026 PulseFlow AI &bull; Product Telemetry Platform
      </footer>
    </div>
  );
}

/* ============================================================================
   9. Modern Digital Agency Landing Page — "Vanguard Digital"
   ============================================================================ */
export function ModernDigitalAgencyDemo() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FAFAFA]">
      <header className="border-b border-white/10 bg-[#0A0A0A]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span className="font-display text-lg font-bold tracking-tight">
            VANGUARD<span className="text-[#D9F99D]">.</span>
          </span>
          <nav className="hidden items-center gap-6 text-xs uppercase tracking-widest text-zinc-400 md:flex">
            <a href="#agency-work" className="hover:text-white">
              Capabilities
            </a>
            <a href="#agency-cta" className="hover:text-white">
              Contact
            </a>
          </nav>
          <a
            href="#agency-cta"
            className="rounded-full bg-[#D9F99D] px-5 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110"
          >
            Start a Project
          </a>
        </div>
      </header>

      <section className="border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full border border-[#D9F99D]/40 px-3.5 py-1 font-mono text-xs text-[#D9F99D]">
              BRAND &bull; PRODUCT &bull; MOTION
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              We Build Digital Brands People{' '}
              <span className="text-[#D9F99D]">Remember.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-zinc-400">
              An independent design and engineering studio partnering with
              ambitious startups on identity systems, flagship websites, and
              interactive products.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#agency-work"
                className="rounded-full bg-[#D9F99D] px-7 py-3.5 text-sm font-bold text-black"
              >
                Our Capabilities
              </a>
              <a
                href="#agency-cta"
                className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/5"
              >
                Book Discovery Call
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/15">
              <Image
                src="/images/photos/agency-studio.jpg"
                alt="Vanguard Digital creative studio"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="agency-work" className="border-b border-white/10 py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6">
          {[
            {
              title: 'Brand Identity & Systems',
              desc: 'Visual language, typography direction, and scalable design tokens.',
              accent: 'text-[#D9F99D]',
            },
            {
              title: 'Flagship Web Experiences',
              desc: 'High-craft marketing sites engineered with fluid motion and speed.',
              accent: 'text-rose-400',
            },
            {
              title: 'Full-Stack Web Apps',
              desc: 'Production React, Next.js, and API architectures built to scale.',
              accent: 'text-sky-400',
            },
          ].map((cap) => (
            <div
              key={cap.title}
              className="rounded-2xl border border-white/10 bg-[#121212] p-7"
            >
              <Layers className={`h-6 w-6 ${cap.accent}`} />
              <h3 className="mt-5 font-display text-xl font-bold">{cap.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{cap.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="agency-cta" className="py-16 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold sm:text-5xl">
            Ready to launch something bold?
          </h2>
          <p className="mt-4 text-xs text-zinc-500">
            &copy; 2026 Vanguard Digital Studio
          </p>
        </div>
      </section>
    </div>
  );
}
