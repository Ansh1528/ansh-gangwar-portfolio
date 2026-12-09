import React from 'react';
import { CheckCircle2, Download, Eye, FileText } from 'lucide-react';
import { profileConfig } from '@/data/profile';
import { experienceList } from '@/data/experience';
import { educationList } from '@/data/education';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

interface ResumeProps {
  pdfAvailable: boolean | null;
  onViewResume: () => void;
  onDownloadResume: () => void;
}

export const Resume: React.FC<ResumeProps> = ({
  pdfAvailable,
  onViewResume,
  onDownloadResume,
}) => {
  return (
    <section id="resume" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="08 · Curriculum Vitae"
          title="Resume & Credentials"
          subtitle="Preview my verified profile snapshot or download the complete PDF resume directly."
        />

        <RevealOnScroll>
          <div className="grid gap-6 rounded-3xl glass-panel border border-sky-400/25 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            {/* Left: Summary & Actions */}
            <div className="space-y-5 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-600 dark:text-sky-300">
                <FileText className="h-3.5 w-3.5" />
                <span>{profileConfig.assets.resumeFileName}</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Ready for Data Analyst & BI Opportunities
              </h3>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {profileConfig.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_28px_-8px_rgba(56,189,248,0.55)] transition-all hover:brightness-110"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </button>

                <button
                  type="button"
                  onClick={onViewResume}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
                >
                  <Eye className="h-4 w-4 text-sky-400" />
                  <span>View Resume</span>
                </button>
              </div>

              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {pdfAvailable === true
                  ? 'PDF asset detected and ready for direct download.'
                  : 'Place verified PDF at public/resume/Ansh-Gangwar-Resume.pdf for instant PDF serving.'}
              </p>
            </div>

            {/* Right: Crisp Document Preview Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-lg dark:border-slate-800 dark:bg-[#050816]/85">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                  <div>
                    <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {profileConfig.name}
                    </p>
                    <p className="font-mono text-xs text-sky-600 dark:text-sky-400">
                      {profileConfig.professionalTitle} · {profileConfig.location}
                    </p>
                  </div>
                  <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-600 dark:text-emerald-300">
                    RESUME PREVIEW
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    <span>
                      <strong>Experience:</strong> {experienceList[0]?.role} at{' '}
                      {experienceList[0]?.company} ({experienceList[0]?.duration})
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    <span>
                      <strong>Education:</strong> {educationList[0]?.degree} —{' '}
                      {educationList[0]?.institution}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    <span>
                      <strong>Core Stack:</strong> Python, SQL, Power BI, Excel, Pandas, NumPy, DuckDB, FastAPI
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    <span>
                      <strong>Featured Build:</strong> InsightFlow – Data Analytics & BI Platform
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
