import React, { useState } from 'react';
import { Award, ExternalLink, Eye, FileBadge2 } from 'lucide-react';
import { certificationsList, type CertificationItem } from '@/data/certifications';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TiltCard } from '@/components/ui/TiltCard';
import { CertificateModal } from '@/components/ui/CertificateModal';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <section id="certifications" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 · Credentials & Simulations"
          title="Certifications"
          subtitle="Completed analytics job simulations and foundational coursework reinforcing practical BI workflows."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {certificationsList.map((cert, idx) => (
            <RevealOnScroll key={cert.id} delay={idx * 0.08}>
              <TiltCard className="flex h-full flex-col justify-between border border-slate-200/80 p-5 dark:border-slate-800/90">
                <div>
                  {/* Certificate Image / Clean Placeholder Frame */}
                  <div className="relative mb-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100/80 dark:border-slate-800 dark:bg-[#050816]/85">
                    {cert.imagePath ? (
                      <img
                        src={cert.imagePath}
                        alt={`${cert.title} certificate`}
                        loading="lazy"
                        className="h-40 w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-40 flex-col items-center justify-center bg-data-grid px-4 text-center">
                        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-400">
                          <Award className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-[11px] font-medium text-slate-600 dark:text-slate-300">
                          {cert.category}
                        </span>
                        <span className="mt-0.5 font-mono text-[10px] text-slate-500">
                          Image slot: public/certificates/
                        </span>
                      </div>
                    )}
                  </div>

                  <span className="font-mono text-xs font-medium text-sky-600 dark:text-sky-400">
                    {cert.organization}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cert.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md border border-slate-200/80 bg-white/70 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-400/12 px-3.5 py-2 text-xs font-semibold text-sky-700 transition-colors hover:border-sky-400 dark:text-sky-200"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </button>

                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:text-slate-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Verify</span>
                    </a>
                  ) : (
                    <span
                      title="Verification URL can be attached in src/data/certifications.ts"
                      className="inline-flex items-center gap-1 rounded-xl border border-dashed border-slate-300 px-2.5 py-2 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:text-slate-400"
                    >
                      <FileBadge2 className="h-3 w-3" />
                      <span>Link pending</span>
                    </span>
                  )}
                </div>
              </TiltCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};
