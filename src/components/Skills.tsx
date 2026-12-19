import {useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {portfolioConfig} from '../config/portfolio';
import {filterSkillCategories} from '../utils/portfolioHelpers';
import {SkillIcon} from './Icons';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories = useMemo(
    () => filterSkillCategories(portfolioConfig.skills, selectedCategory),
    [selectedCategory],
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent-ink)]">
              Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-tight text-[var(--text-primary)]"
            >
              Tools and technologies I build with every day.
            </h2>
          </div>

          {/* Interactive Category Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                selectedCategory === 'all'
                  ? 'bg-[var(--accent-solid)] text-[var(--accent-on-solid)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              All Skills
            </button>
            {portfolioConfig.skills.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[var(--accent-solid)] text-[var(--accent-on-solid)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category.label.replace(' Development', '').replace(' Skills', '')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Organized Skill Category Rows */}
        <div className="mt-12 space-y-6">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                className="grid gap-6 border-t border-[var(--border-hairline)] pt-8 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {category.label}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
                    {category.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 transition-colors duration-150 hover:border-[var(--accent-solid)]/60"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-ink)] transition-colors duration-150 group-hover:bg-[var(--accent-solid)] group-hover:text-[var(--accent-on-solid)]">
                        <SkillIcon name={skill.icon} className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
