'use client';

import { motion } from 'framer-motion';
import { DynamicIcon } from '@/components/ui/IconMap';
import type { Skill } from '@/types/database';

export function SkillsSection({ skills }: { skills: Skill[] }) {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="skills" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-400">
            Skills &amp; Stack
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tools &amp; Technologies I Work With
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            A modern toolkit for designing cohesive interfaces and shipping fast,
            accessible full-stack products.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {categories.map((category, catIdx) => {
            const items = skills.filter((s) => s.category === category);
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: catIdx * 0.08 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {category}
                  </h3>
                  <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-2.5 py-0.5 font-mono text-xs text-purple-300">
                    {items.length}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {items.map((skill) => (
                    <div key={skill.id}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 font-medium text-zinc-200">
                          <DynamicIcon
                            name={skill.icon}
                            className="h-4 w-4 text-purple-400"
                          />
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-zinc-400">
                          {skill.proficiency}%
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.proficiency}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-purple-600 via-purple-400 to-violet-300"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
