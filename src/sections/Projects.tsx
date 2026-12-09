import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Check,
  Database,
  ExternalLink,
  FileSpreadsheet,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { GithubIcon } from '@/components/ui/SocialIcons';
import { projectsList, type ProjectItem } from '@/data/projects';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TiltCard } from '@/components/ui/TiltCard';
import { CaseStudyModal } from '@/components/ui/CaseStudyModal';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

type PreviewTab = 'profile' | 'sql' | 'charts' | 'export';

const PREVIEW_TABS: { id: PreviewTab; label: string }[] = [
  { id: 'profile', label: 'Profiling & Cleaning' },
  { id: 'sql', label: 'NL-to-SQL' },
  { id: 'charts', label: '6 Chart Views' },
  { id: 'export', label: 'Report Export' },
];

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [previewTab, setPreviewTab] = useState<PreviewTab>('profile');

  return (
    <section id="projects" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 · Featured Engineering & Analytics"
          title="From Data to Decisions"
          subtitle="Full-stack analytics tooling engineered to move seamlessly from raw multi-format ingestion to SQL exploration, interactive charts, and executive reporting."
        />

        <div className="space-y-8">
          {projectsList.map((project) => (
            <RevealOnScroll key={project.id}>
              <TiltCard
                maxTilt={3}
                className="border border-sky-400/25 p-6 sm:p-8 lg:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                  {/* Left: Project Summary, Features, Stack & CTAs */}
                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.featured && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/12 px-3 py-1 font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-300">
                          <Sparkles className="h-3.5 w-3.5" />
                          Featured Platform
                        </span>
                      )}
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {project.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs font-medium text-sky-700 dark:text-sky-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Key Capabilities Grid */}
                    <div className="mt-6">
                      <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Core Capabilities
                      </p>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {project.keyFeatures.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_10px_28px_-8px_rgba(56,189,248,0.55)] transition-all hover:brightness-110"
                      >
                        <BookOpen className="h-4 w-4" />
                        <span>View Case Study</span>
                      </button>

                      {project.githubRepoUrl ? (
                        <a
                          href={project.githubRepoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
                        >
                          <GithubIcon className="h-4 w-4" />
                          <span>View GitHub</span>
                        </a>
                      ) : (
                        <span
                          title="Add the repository URL in src/data/projects.ts when published"
                          className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-2.5 font-mono text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400"
                        >
                          <GithubIcon className="h-4 w-4" />
                          <span>View GitHub (Repo Link Pending)</span>
                        </span>
                      )}

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-400/12 px-4 py-2.5 text-sm font-medium text-sky-700 transition-colors hover:border-sky-400 dark:text-sky-300"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: Interactive UI Mockup Preview */}
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#050816] text-slate-100 shadow-2xl dark:border-slate-700/80">
                      {/* Mockup Window Chrome */}
                      <div className="flex items-center justify-between border-b border-slate-800 bg-[#0B1120] px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="font-mono text-[11px] text-sky-300">
                          InsightFlow Workspace Preview (UI Mockup)
                        </span>
                        <span className="font-mono text-[10px] text-slate-500">DuckDB + FastAPI</span>
                      </div>

                      {/* Interactive Preview Tabs */}
                      <div className="flex flex-wrap gap-1.5 border-b border-slate-800 bg-slate-950/60 px-4 py-2.5">
                        {PREVIEW_TABS.map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setPreviewTab(tab.id)}
                            className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                              previewTab === tab.id
                                ? 'bg-sky-400/20 text-sky-300 border border-sky-400/40'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      {/* Interactive Preview Body */}
                      <div className="min-h-[260px] p-5">
                        {previewTab === 'profile' && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-4"
                          >
                            <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                              <div className="flex items-center gap-2.5">
                                <FileSpreadsheet className="h-4 w-4 text-cyan-400" />
                                <span className="font-mono text-xs text-slate-200">
                                  Supported Ingestion: CSV · XLSX · JSON
                                </span>
                              </div>
                              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                                Schema Verified
                              </span>
                            </div>
                            <div className="grid grid-cols-3 gap-2.5">
                              {[
                                { label: 'Data Profiling', desc: 'Types, Nulls, Cardinality' },
                                { label: 'Auto Cleaning', desc: 'Trim, Dedupe, Impute' },
                                { label: 'Anomaly Check', desc: 'Outlier Flagging' },
                              ].map((card) => (
                                <div
                                  key={card.label}
                                  className="rounded-xl border border-slate-800 bg-[#0B1120] p-3"
                                >
                                  <p className="font-display text-xs font-semibold text-sky-300">
                                    {card.label}
                                  </p>
                                  <p className="mt-1 font-mono text-[10px] text-slate-400">
                                    {card.desc}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {previewTab === 'sql' && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-3"
                          >
                            <div className="flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-400/10 px-3 py-2 font-mono text-xs text-sky-200">
                              <Terminal className="h-4 w-4 shrink-0 text-cyan-400" />
                              <span>“Show total revenue and order count grouped by region”</span>
                            </div>
                            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-[11px] leading-relaxed text-slate-300">
                              <span className="text-violet-400">SELECT</span> region,{' '}
                              <span className="text-cyan-300">SUM</span>(revenue) AS total_revenue,
                              <br />
                              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                              <span className="text-cyan-300">COUNT</span>(*) AS order_count
                              <br />
                              <span className="text-violet-400">FROM</span> uploaded_dataset
                              <br />
                              <span className="text-violet-400">GROUP BY</span> region
                              <br />
                              <span className="text-violet-400">ORDER BY</span> total_revenue{' '}
                              <span className="text-violet-400">DESC</span>;
                            </div>
                          </motion.div>
                        )}

                        {previewTab === 'charts' && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-4"
                          >
                            <div className="flex items-center justify-between font-mono text-xs text-slate-300">
                              <span className="flex items-center gap-1.5">
                                <Layers className="h-4 w-4 text-sky-400" />
                                Six Interactive Chart Types · Cross-Filtering
                              </span>
                              <span className="text-cyan-400">Correlation & EDA</span>
                            </div>
                            <div className="grid grid-cols-6 items-end gap-2 rounded-xl border border-slate-800 bg-[#0B1120] p-4 pt-6">
                              {[38, 62, 54, 82, 68, 92].map((val, i) => (
                                <div key={i} className="flex flex-col items-center gap-1.5">
                                  <div
                                    className="w-full rounded-t-md bg-gradient-to-t from-sky-500/40 via-cyan-400/70 to-violet-400"
                                    style={{ height: `${val}px` }}
                                  />
                                  <span className="font-mono text-[9px] text-slate-500">
                                    C{i + 1}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {previewTab === 'export' && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-3"
                          >
                            <p className="font-mono text-xs text-slate-400">
                              Automated multi-format stakeholder deliverables:
                            </p>
                            <div className="grid grid-cols-3 gap-3">
                              {[
                                { ext: '.XLSX', name: 'Excel Workbook', color: 'text-emerald-400 border-emerald-400/30' },
                                { ext: '.PDF', name: 'Executive PDF', color: 'text-sky-400 border-sky-400/30' },
                                { ext: '.PPTX', name: 'Slide Deck', color: 'text-violet-400 border-violet-400/30' },
                              ].map((fmt) => (
                                <div
                                  key={fmt.ext}
                                  className={`rounded-xl border bg-[#0B1120] p-3 text-center ${fmt.color}`}
                                >
                                  <p className="font-mono text-sm font-bold">{fmt.ext}</p>
                                  <p className="mt-1 text-[11px] text-slate-300">{fmt.name}</p>
                                </div>
                              ))}
                            </div>
                            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 font-mono text-[11px] text-slate-400">
                              <Database className="h-3.5 w-3.5 text-sky-400" />
                              <span>Backed by DuckDB analytical tables & SQLite session metadata</span>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Animated Architecture Diagram Strip */}
                <div className="mt-8 border-t border-slate-200/80 pt-6 dark:border-slate-800">
                  <p className="mb-3 font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    System Architecture Pipeline
                  </p>
                  <div className="overflow-x-auto pb-2">
                    <div className="flex min-w-max items-center gap-2">
                      {project.caseStudy.architectureDiagram.map((step, idx) => (
                        <React.Fragment key={step.label}>
                          <div className="rounded-xl border border-slate-200/80 bg-white/80 px-3.5 py-2.5 text-center dark:border-slate-800 dark:bg-[#050816]/85">
                            <p className="font-display text-xs font-bold text-slate-900 dark:text-slate-100">
                              {step.label}
                            </p>
                            <p className="mt-0.5 font-mono text-[10px] text-sky-600 dark:text-sky-400">
                              {step.sublabel}
                            </p>
                          </div>
                          {idx < project.caseStudy.architectureDiagram.length - 1 && (
                            <ArrowRight className="h-4 w-4 shrink-0 text-cyan-400" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
