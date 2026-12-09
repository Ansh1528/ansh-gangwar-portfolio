import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, FileBadge2, X } from 'lucide-react';
import type { CertificationItem } from '@/data/certifications';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-sky-400/25 bg-white p-6 shadow-2xl dark:bg-[#0B1120] dark:text-slate-100"
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  {certificate.organization}
                </span>
                <h3 id="certificate-modal-title" className="mt-1 font-display text-2xl font-bold">
                  {certificate.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 text-slate-600 hover:border-sky-400 dark:border-slate-700 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {certificate.imagePath && !imgError ? (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 dark:border-slate-800">
                <img
                  src={certificate.imagePath}
                  alt={`${certificate.title} certificate from ${certificate.organization}`}
                  onError={() => setImgError(true)}
                  className="max-h-[55vh] w-full object-contain"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-sky-400/35 bg-slate-50 px-6 py-14 text-center dark:bg-[#050816]/80">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-400/10 text-sky-400">
                  <Award className="h-8 w-8" />
                </div>
                <p className="font-display text-lg font-semibold">{certificate.title}</p>
                <p className="mt-1 font-mono text-xs text-sky-500">{certificate.organization}</p>
                <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Certificate image asset is pending upload. Add the verified certificate file inside{' '}
                  <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[11px] dark:bg-slate-800">
                    public/certificates/
                  </code>{' '}
                  and update <code className="font-mono text-[11px]">src/data/certifications.ts</code>.
                </p>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {certificate.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {area}
                  </span>
                ))}
              </div>

              {certificate.verificationUrl ? (
                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Verify Credential</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <FileBadge2 className="h-3.5 w-3.5 text-sky-400" />
                  <span>Verification link not yet attached</span>
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
