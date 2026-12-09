import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { experienceList } from '@/data/experience';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-timeline-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.exp-card-reveal',
        { opacity: 0, x: 24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="experience" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 · Career Timeline"
          title="Professional Experience"
          subtitle="Hands-on data analysis, SQL manipulation, Excel reporting, and visual storytelling in an applied internship setting."
        />

        <div ref={containerRef} className="relative mx-auto max-w-4xl pl-7 sm:pl-10">
          {/* Vertical Glowing Timeline Line */}
          <div
            aria-hidden="true"
            className="exp-timeline-line absolute top-2 bottom-2 left-2.5 w-[2px] origin-top bg-gradient-to-b from-sky-400 via-cyan-400 to-violet-500/40 sm:left-3.5"
          />

          <div className="space-y-8">
            {experienceList.map((exp) => (
              <div key={exp.id} className="exp-card-reveal relative">
                {/* Glowing Milestone Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-sky-400 bg-[#050816] shadow-[0_0_16px_rgba(56,189,248,0.8)] sm:-left-[33px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                </span>

                <article className="rounded-3xl glass-panel border border-sky-400/25 p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-slate-800">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-600 dark:text-sky-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.type}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-1 font-display text-lg font-medium text-sky-600 dark:text-sky-400">
                        {exp.company}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3.5 py-2 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs font-medium text-sky-700 dark:text-sky-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
