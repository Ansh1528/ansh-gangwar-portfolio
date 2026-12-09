import React from 'react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationList } from '@/data/education';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 · Academic Background"
          title="Education"
          subtitle="Structured computer science and applications training supporting quantitative data analysis and modern BI engineering."
        />

        <div className="relative mx-auto max-w-4xl pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-gradient-to-b from-violet-500 via-sky-400 to-cyan-400/30 sm:left-3.5"
          />

          <div className="space-y-8">
            {educationList.map((edu, idx) => (
              <RevealOnScroll key={edu.id} delay={idx * 0.08} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-violet-400 bg-[#050816] shadow-[0_0_14px_rgba(139,92,246,0.75)] sm:-left-[33px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                </span>

                <article className="rounded-3xl glass-panel border border-slate-200/80 p-6 transition-all hover:border-sky-400/50 sm:p-7 dark:border-slate-800/90">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-500 dark:text-violet-300">
                        <GraduationCap className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-base font-medium text-sky-600 dark:text-sky-400">
                          {edu.institution}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                            {edu.location}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono">
                            <Calendar className="h-3.5 w-3.5 text-sky-400" />
                            {edu.period}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 font-mono text-xs font-medium text-sky-700 dark:text-sky-300">
                      {edu.status}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    {edu.highlights.map((line, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
