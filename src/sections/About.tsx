import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, BarChart3, BrainCircuit, Compass, DatabaseZap, GraduationCap, MapPin } from 'lucide-react';
import { profileConfig, type AboutPillar } from '@/data/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PortraitFrame } from '@/components/ui/PortraitFrame';
import { TiltCard } from '@/components/ui/TiltCard';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS: Record<AboutPillar['iconKey'], React.ReactNode> = {
  analysis: <DatabaseZap className="h-5 w-5 text-sky-400" />,
  bi: <Compass className="h-5 w-5 text-cyan-400" />,
  visualization: <BarChart3 className="h-5 w-5 text-violet-400" />,
  problemSolving: <BrainCircuit className="h-5 w-5 text-sky-400" />,
};

export const About: React.FC = () => {
  const pipelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !pipelineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pipeline-stage-card',
        { opacity: 0, y: 24, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: pipelineRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, pipelineRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 · Profile & Methodology"
          title={profileConfig.about.heading}
          subtitle="Bridging analytical rigor, structured SQL modeling, and clear business storytelling."
        />

        {/* Modern Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Portrait & Quick Identity Card */}
          <RevealOnScroll className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-3xl glass-panel p-5">
              <PortraitFrame variant="about" />

              <div className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <GraduationCap className="h-4 w-4 text-sky-400" />
                    Education
                  </span>
                  <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                    MCA (Pursuing)
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <MapPin className="h-4 w-4 text-cyan-400" />
                    Location
                  </span>
                  <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                    {profileConfig.location}
                  </span>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Narrative Bio & 4 Pillars */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            <RevealOnScroll delay={0.06}>
              <div className="rounded-3xl glass-panel p-6 sm:p-8">
                <div className="mb-3 font-mono text-xs uppercase tracking-widest text-sky-600 dark:text-sky-400">
                  Analytical Identity
                </div>
                <p className="text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200">
                  {profileConfig.about.content}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {profileConfig.summary}
                </p>
              </div>
            </RevealOnScroll>

            <div className="grid gap-4 sm:grid-cols-2">
              {profileConfig.about.pillars.map((pillar, idx) => (
                <RevealOnScroll key={pillar.title} delay={0.08 + idx * 0.05}>
                  <TiltCard className="h-full p-5" maxTilt={6}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10">
                        {PILLAR_ICONS[pillar.iconKey]}
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {pillar.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {pillar.description}
                    </p>
                  </TiltCard>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Data-Processing Pipeline */}
        <div ref={pipelineRef} className="mt-10 rounded-3xl glass-panel p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                End-to-End Workflow
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Data-Processing Pipeline
              </h3>
            </div>
            <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-700 dark:text-sky-300">
              Raw Data → Business Insights
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-5">
            {profileConfig.about.pipeline.map((stage, idx) => (
              <div key={stage.step} className="pipeline-stage-card relative flex flex-col">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/75 p-4 transition-all hover:border-sky-400/50 dark:border-slate-800 dark:bg-[#050816]/75">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-sky-500">{stage.step}</span>
                      {idx < profileConfig.about.pipeline.length - 1 && (
                        <ArrowRight className="hidden h-4 w-4 text-cyan-400 md:block" />
                      )}
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      {stage.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {stage.detail}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-slate-200/80 pt-2 font-mono text-[10px] text-violet-600 dark:border-slate-800 dark:text-violet-300">
                    {stage.tools}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
