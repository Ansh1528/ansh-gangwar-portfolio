import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import { GithubIcon } from '@/components/ui/SocialIcons';
import type { ProjectItem } from '@/data/projects';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-sky-400/25 bg-white p-5 text-slate-900 shadow-2xl sm:p-8 dark:bg-[#0B1120] dark:text-slate-100"
          >
            {/* Sticky Header */}
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-600 dark:text-sky-300">
                  Detailed Architecture Case Study
                </span>
                <h3
                  id="case-study-modal-title"
                  className="mt-2 font-display text-2xl font-bold sm:text-3xl"
                >
                  {project.title} – {project.subtitle}
                </h3>
                <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-300 text-slate-600 transition-colors hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-8">
              {/* Problem Statement & Objectives */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
                  <h4 className="flex items-center gap-2 font-display text-lg font-semibold text-sky-600 dark:text-sky-300">
                    <Target className="h-4 w-4" />
                    Problem Statement
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.caseStudy.problemStatement}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
                  <h4 className="flex items-center gap-2 font-display text-lg font-semibold text-violet-600 dark:text-violet-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Project Objectives
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {project.caseStudy.objectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Proposed Solution */}
              <div className="rounded-2xl border border-sky-400/20 bg-gradient-to-br from-sky-500/8 to-violet-500/8 p-5">
                <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Proposed Solution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.caseStudy.proposedSolution}
                </p>
              </div>

              {/* Animated Technology Architecture Diagram */}
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold">
                  <Layers className="h-4 w-4 text-sky-400" />
                  Technology Architecture
                </h4>
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-950 p-4 dark:border-slate-800">
                  <div className="flex min-w-max items-center gap-2">
                    {project.caseStudy.architectureDiagram.map((node, idx) => (
                      <React.Fragment key={node.label}>
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.06 }}
                          className="w-36 rounded-xl border border-sky-400/30 bg-[#0B1120] p-3 text-center"
                        >
                          <p className="font-display text-xs font-semibold text-slate-100">
                            {node.label}
                          </p>
                          <p className="mt-1 font-mono text-[10px] text-sky-300">
                            {node.sublabel}
                          </p>
                        </motion.div>
                        {idx < project.caseStudy.architectureDiagram.length - 1 && (
                          <ArrowRight className="h-4 w-4 shrink-0 text-cyan-400" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Data-Processing Workflow & Key Features */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
                  <h4 className="flex items-center gap-2 font-display text-lg font-semibold">
                    <Cpu className="h-4 w-4 text-cyan-400" />
                    Data-Processing Workflow
                  </h4>
                  <ol className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                    {project.caseStudy.dataProcessingWorkflow.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-sky-500">
                          0{idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
                  <h4 className="font-display text-lg font-semibold">Key Features</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.keyFeatures.map((feat) => (
                      <span
                        key={feat}
                        className="rounded-lg border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 text-xs font-medium text-sky-700 dark:text-sky-200"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technical Implementation */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/50">
                <h4 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <Wrench className="h-4 w-4 text-violet-400" />
                  Technical Implementation
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {project.caseStudy.technicalImplementation.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges & Solutions */}
              <div>
                <h4 className="mb-3 font-display text-lg font-semibold">
                  Challenges & Solutions
                </h4>
                <div className="grid gap-4 md:grid-cols-3">
                  {project.caseStudy.challengesAndSolutions.map((entry, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                    >
                      <p className="font-mono text-[11px] font-semibold uppercase text-amber-500">
                        Challenge {idx + 1}
                      </p>
                      <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-100">
                        {entry.challenge}
                      </p>
                      <p className="mt-3 font-mono text-[11px] font-semibold uppercase text-emerald-500">
                        Solution
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {entry.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dashboard Screenshots / Asset Placeholders */}
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold">
                  <ImageIcon className="h-4 w-4 text-sky-400" />
                  Dashboard Screenshots
                </h4>
                <div className="grid gap-4 sm:grid-cols-3">
                  {project.caseStudy.screenshots.map((shot) => (
                    <div
                      key={shot.title}
                      className="overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-slate-100/70 p-4 dark:border-slate-700 dark:bg-slate-900/60"
                    >
                      {shot.imagePath ? (
                        <img
                          src={shot.imagePath}
                          alt={shot.title}
                          className="h-36 w-full rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-36 flex-col items-center justify-center rounded-xl bg-slate-950/60 px-3 text-center">
                          <ImageIcon className="mb-2 h-6 w-6 text-sky-400/70" />
                          <span className="font-mono text-[11px] text-slate-300">
                            Screenshot Slot
                          </span>
                        </div>
                      )}
                      <p className="mt-3 text-sm font-semibold">{shot.title}</p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {shot.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcomes */}
              <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/5 p-5">
                <h4 className="font-display text-lg font-semibold text-emerald-600 dark:text-emerald-300">
                  Project Outcomes
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {project.caseStudy.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Links */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div className="flex flex-wrap gap-3">
                  {project.githubRepoUrl ? (
                    <a
                      href={project.githubRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-100 px-4 py-2 text-sm font-medium transition-colors hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800"
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span>View GitHub</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-2 font-mono text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                      <GithubIcon className="h-4 w-4" />
                      <span>Repository URL placeholder (src/data/projects.ts)</span>
                    </span>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl bg-slate-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
                >
                  Close Case Study
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
