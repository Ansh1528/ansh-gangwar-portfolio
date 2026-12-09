import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Download, FileText, X } from 'lucide-react';
import { profileConfig } from '@/data/profile';
import { educationList } from '@/data/education';
import { experienceList } from '@/data/experience';
import { projectsList } from '@/data/projects';
import { certificationsList } from '@/data/certifications';

interface ResumeModalProps {
  open: boolean;
  pdfAvailable: boolean | null;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, pdfAvailable, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-sky-400/25 bg-white shadow-2xl dark:bg-[#0B1120] dark:text-slate-100"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-sky-400" />
                <div>
                  <h3 id="resume-modal-title" className="font-display text-lg font-bold">
                    {profileConfig.name} — Resume Viewer
                  </h3>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {profileConfig.assets.resumePdfPath}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {pdfAvailable && (
                  <a
                    href={profileConfig.assets.resumePdfPath}
                    download={profileConfig.assets.resumeFileName}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 text-slate-600 hover:border-sky-400 dark:border-slate-700 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {pdfAvailable ? (
                <iframe
                  title="Ansh Gangwar Resume PDF"
                  src={profileConfig.assets.resumePdfPath}
                  className="h-[72vh] w-full rounded-2xl border border-slate-200 bg-white dark:border-slate-800"
                />
              ) : (
                <div className="space-y-6">
                  <div className="flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-200">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <div>
                      <p className="font-semibold">Resume PDF file not uploaded yet</p>
                      <p className="mt-1 text-xs leading-relaxed opacity-90">
                        Place your verified PDF at{' '}
                        <code className="rounded bg-black/15 px-1.5 py-0.5 font-mono">
                          public/resume/Ansh-Gangwar-Resume.pdf
                        </code>
                        . Once present, both the PDF viewer and the Download Resume button will serve your file directly. Below is the structured resume preview from your verified profile configuration:
                      </p>
                    </div>
                  </div>

                  {/* Verified Structured Preview */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-[#050816]/80">
                    <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
                      <h4 className="font-display text-2xl font-bold">{profileConfig.name}</h4>
                      <p className="mt-1 font-mono text-xs text-sky-500">
                        {profileConfig.professionalTitle} · {profileConfig.educationSummary} ·{' '}
                        {profileConfig.location}
                      </p>
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        {profileConfig.email} · github.com/Ansh1528 · linkedin.com/in/anshgangwar1402
                      </p>
                    </div>

                    <div className="mt-4 space-y-5 text-sm">
                      <div>
                        <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-500">
                          Summary
                        </h5>
                        <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-300">
                          {profileConfig.summary}
                        </p>
                      </div>

                      <div>
                        <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-500">
                          Experience
                        </h5>
                        {experienceList.map((exp) => (
                          <div key={exp.id} className="mt-2">
                            <div className="flex flex-wrap justify-between font-semibold">
                              <span>
                                {exp.role} — {exp.company}
                              </span>
                              <span className="font-mono text-xs text-slate-500">{exp.duration}</span>
                            </div>
                            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-300">
                              {exp.responsibilities.map((r, i) => (
                                <li key={i}>{r}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      <div>
                        <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-500">
                          Featured Project
                        </h5>
                        {projectsList.map((proj) => (
                          <div key={proj.id} className="mt-2">
                            <p className="font-semibold">
                              {proj.title} – {proj.subtitle}
                            </p>
                            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                              {proj.description}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-500">
                            Education
                          </h5>
                          {educationList.map((edu) => (
                            <div key={edu.id} className="mt-2 text-xs">
                              <p className="font-semibold">{edu.degree}</p>
                              <p className="text-slate-500">
                                {edu.institution}, {edu.location} ({edu.period})
                              </p>
                            </div>
                          ))}
                        </div>
                        <div>
                          <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-500">
                            Certifications
                          </h5>
                          <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                            {certificationsList.map((cert) => (
                              <li key={cert.id}>
                                • {cert.title} ({cert.organization})
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
