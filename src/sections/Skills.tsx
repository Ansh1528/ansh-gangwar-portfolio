import React, { Suspense, lazy, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  orbitTechnologies,
  skillCategoryFilters,
  skillsList,
  type SkillCategoryId,
} from '@/data/skills';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TiltCard } from '@/components/ui/TiltCard';
import { TechIcon } from '@/components/ui/TechIcon';
import { CanvasErrorBoundary } from '@/components/ui/CanvasErrorBoundary';
import { usePerformanceMode } from '@/hooks/usePerformanceMode';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

const TechOrbitScene = lazy(() => import('@/components/three/TechOrbitScene'));

const OrbitFallback: React.FC = () => (
  <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-sky-400/20 bg-slate-950/75 p-6 text-center">
    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/40 bg-sky-400/10 font-mono text-xs font-bold text-cyan-300">
      BI CORE
    </div>
    <div className="flex flex-wrap justify-center gap-2">
      {orbitTechnologies.map((tech) => (
        <span
          key={tech.name}
          className="rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200"
          style={{ borderColor: `${tech.color}55` }}
        >
          {tech.name}
        </span>
      ))}
    </div>
  </div>
);

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);
  const perf = usePerformanceMode();

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return skillsList;
    return skillsList.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="skills" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 · Capabilities & Stack"
          title="My Technical Arsenal"
          subtitle="Tools, databases, Python libraries, and analytical disciplines applied across exploratory analysis, reporting, and BI platforms."
        />

        {/* Orbit + Filter Intro Row */}
        <div className="mb-10 grid items-center gap-6 lg:grid-cols-12">
          <RevealOnScroll className="lg:col-span-5">
            <div className="relative h-[300px] overflow-hidden rounded-3xl glass-panel sm:h-[340px]">
              <div className="pointer-events-none absolute top-3 left-4 z-10 font-mono text-[11px] tracking-wider text-sky-600 uppercase dark:text-sky-300">
                Technology Orbit
              </div>
              {perf.enable3D ? (
                <CanvasErrorBoundary fallback={<OrbitFallback />}>
                  <Suspense fallback={<OrbitFallback />}>
                    <TechOrbitScene dpr={perf.dpr} />
                  </Suspense>
                </CanvasErrorBoundary>
              ) : (
                <OrbitFallback />
              )}
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08} className="lg:col-span-7">
            <div className="rounded-3xl glass-panel p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-violet-600 dark:text-violet-300">
                Filter by Discipline
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                Organized Across the Analytics Lifecycle
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Hover or tap any skill card to inspect how it supports data ingestion, cleaning, SQL querying, statistical exploration, and dashboard delivery.
              </p>

              {/* Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="mt-5 flex flex-wrap gap-2"
              >
                {skillCategoryFilters.map((cat) => {
                  const selected = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`rounded-xl px-3.5 py-2 font-mono text-xs font-medium transition-all ${
                        selected
                          ? 'border border-sky-400 bg-sky-400/18 text-sky-700 shadow-[0_0_16px_rgba(56,189,248,0.2)] dark:text-sky-200'
                          : 'border border-slate-300/70 bg-white/60 text-slate-600 hover:border-sky-400/50 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Interactive Skill Cards Grid */}
        <motion.div
          layout={!perf.reducedMotion}
          className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {filteredSkills.map((skill, idx) => {
            const isHovered = hoveredSkillId === skill.id;
            return (
              <motion.div
                key={skill.id}
                layout={!perf.reducedMotion}
                initial={perf.reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.28) }}
                onMouseEnter={() => setHoveredSkillId(skill.id)}
                onMouseLeave={() => setHoveredSkillId(null)}
                onFocus={() => setHoveredSkillId(skill.id)}
                onBlur={() => setHoveredSkillId(null)}
              >
                <TiltCard
                  glowColor={`${skill.accentColor}36`}
                  className="group h-full border border-slate-200/80 p-4 hover:border-sky-400/60 dark:border-slate-800/90"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 dark:border-slate-700/70 dark:bg-slate-900/85">
                      <TechIcon iconKey={skill.iconKey} className="h-6 w-6" />
                    </div>
                    <span className="rounded-md border border-slate-200/80 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      {skill.categoryLabel}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {skill.name}
                  </h4>

                  <p
                    className={`mt-2 text-xs leading-relaxed transition-colors ${
                      isHovered
                        ? 'text-slate-700 dark:text-slate-200'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {skill.tooltip}
                  </p>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
