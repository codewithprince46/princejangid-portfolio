'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/IconMap';
import type { Service } from '@/types/database';

export function ServicesSection({ services }: { services: Service[] }) {
  // Enforce showing at most the 3 core services
  const displayServices = services.slice(0, 3);

  return (
    <section id="services" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-400">
            Services
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Focused Craft Across Design &amp; Engineering
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            End-to-end execution from initial wireframes and visual direction to
            production-ready web applications.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {displayServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="glass-card glass-card-hover group flex flex-col rounded-2xl p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300 transition group-hover:border-purple-400/50 group-hover:bg-purple-500/20">
                <DynamicIcon name={service.icon} className="h-6 w-6" />
              </div>

              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {service.description}
              </p>

              {service.highlights && service.highlights.length > 0 && (
                <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs text-zinc-300 sm:text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
