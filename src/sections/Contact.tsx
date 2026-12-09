import React, { Suspense, lazy, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons';
import { profileConfig } from '@/data/profile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CanvasErrorBoundary } from '@/components/ui/CanvasErrorBoundary';
import { usePerformanceMode } from '@/hooks/usePerformanceMode';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

const ContactNetworkScene = lazy(() => import('@/components/three/ContactNetworkScene'));

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field for spam protection
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID &&
    EMAILJS_TEMPLATE_ID &&
    EMAILJS_PUBLIC_KEY &&
    !EMAILJS_SERVICE_ID.includes('your_') &&
    !EMAILJS_TEMPLATE_ID.includes('your_') &&
    !EMAILJS_PUBLIC_KEY.includes('your_')
);

export const Contact: React.FC = () => {
  const perf = usePerformanceMode();
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | 'info' | null;
    message: string;
  }>({ type: null, message: '' });
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number>(0);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: null, message: '' });

    // Honeypot spam check
    if (form.website.trim() !== '') {
      setStatus({ type: 'success', message: 'Thank you for your message.' });
      return;
    }

    // Basic anti-spam cooldown (15 seconds between sends)
    const now = Date.now();
    if (now - lastSubmittedAt < 15000) {
      setStatus({
        type: 'error',
        message: 'Please wait a few seconds before sending another message.',
      });
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!isEmailJsConfigured) {
      setStatus({
        type: 'info',
        message:
          'EmailJS environment credentials are not configured yet. You can reach me directly via the Email button below.',
      });
      return;
    }

    setSubmitting(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID!,
        EMAILJS_TEMPLATE_ID!,
        {
          from_name: form.fullName.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          to_name: profileConfig.name,
        },
        { publicKey: EMAILJS_PUBLIC_KEY! }
      );

      setLastSubmittedAt(Date.now());
      setForm({ fullName: '', email: '', subject: '', message: '', website: '' });
      setStatus({
        type: 'success',
        message: 'Message delivered successfully. Thank you for reaching out!',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send right now. Please try again or reach out directly via email.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${profileConfig.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    form.message
      ? `Hi Ansh,\n\n${form.message}\n\nBest,\n${form.fullName || ''}`
      : 'Hi Ansh,'
  )}`;

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Background 3D Data Globe */}
      {perf.enable3D && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-55"
        >
          <CanvasErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <ContactNetworkScene dpr={perf.dpr} />
            </Suspense>
          </CanvasErrorBoundary>
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="09 · Connect & Collaborate"
          title={profileConfig.contact.heading}
          subtitle={profileConfig.contact.supportingText}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <RevealOnScroll className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl glass-panel p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Open to Data Analyst internships, entry-level analyst roles, and collaborative BI projects.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${profileConfig.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/75 p-4 transition-all hover:border-sky-400/60 dark:border-slate-800 dark:bg-[#050816]/80"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/15 text-sky-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      {profileConfig.email}
                    </p>
                  </div>
                </a>

                <a
                  href={profileConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/75 p-4 transition-all hover:border-sky-400/60 dark:border-slate-800 dark:bg-[#050816]/80"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                    <LinkedinIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      linkedin.com/in/anshgangwar1402
                    </p>
                  </div>
                </a>

                <a
                  href={profileConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/75 p-4 transition-all hover:border-sky-400/60 dark:border-slate-800 dark:bg-[#050816]/80"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-400">
                    <GithubIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                      GitHub
                    </p>
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      github.com/Ansh1528
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/60 p-4 dark:border-slate-800 dark:bg-[#050816]/60">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {profileConfig.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right: Accessible Contact Form */}
          <RevealOnScroll delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl glass-panel border border-sky-400/25 p-6 sm:p-8"
            >
              {/* Hidden Honeypot Anti-Spam Field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullname"
                    className="mb-1.5 block font-mono text-xs font-medium uppercase text-slate-600 dark:text-slate-300"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-fullname"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullname' : undefined}
                    placeholder="Recruiter or Collaborator Name"
                    className="w-full rounded-xl border border-slate-300 bg-white/85 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
                  />
                  {errors.fullName && (
                    <p id="error-fullname" className="mt-1 text-xs text-rose-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium uppercase text-slate-600 dark:text-slate-300"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-300 bg-white/85 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs font-medium uppercase text-slate-600 dark:text-slate-300"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Data Analyst Opportunity / Project Collaboration"
                  className="w-full rounded-xl border border-slate-300 bg-white/85 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium uppercase text-slate-600 dark:text-slate-300"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Share role details, analytics challenges, or collaboration ideas..."
                  className="w-full resize-y rounded-xl border border-slate-300 bg-white/85 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
                />
                {errors.message && (
                  <p id="error-message" className="mt-1 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status.type && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                    status.type === 'success'
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200'
                      : status.type === 'info'
                        ? 'border-sky-400/35 bg-sky-500/10 text-sky-700 dark:text-sky-200'
                        : 'border-rose-400/35 bg-rose-500/10 text-rose-700 dark:text-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  )}
                  <div className="space-y-1.5">
                    <p>{status.message}</p>
                    {status.type === 'info' && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 font-mono font-semibold underline hover:text-sky-400"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open Email Client ({profileConfig.email})</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_28px_-8px_rgba(56,189,248,0.55)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <a
                  href={mailtoHref}
                  className="font-mono text-xs text-slate-500 underline-offset-4 hover:text-sky-400 hover:underline dark:text-slate-400"
                >
                  Or email directly →
                </a>
              </div>
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
