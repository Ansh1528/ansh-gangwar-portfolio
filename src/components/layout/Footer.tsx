import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons';
import { profileConfig } from '@/data/profile';
import { MonogramLogo } from '@/components/ui/MonogramLogo';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200/80 bg-slate-50/70 py-12 dark:border-slate-800/80 dark:bg-[#040713]/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          {/* Identity */}
          <div className="flex items-center gap-3.5">
            <MonogramLogo size={42} />
            <div>
              <p className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {profileConfig.name}
              </p>
              <p className="font-mono text-xs text-sky-600 dark:text-sky-400">
                {profileConfig.professionalTitle}
              </p>
            </div>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center">
            {profileConfig.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Socials & Back to top */}
          <div className="flex items-center gap-3 md:justify-end">
            <a
              href={profileConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ansh Gangwar on GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 text-slate-600 transition-colors hover:border-sky-400/60 hover:text-sky-600 dark:border-slate-700/80 dark:text-slate-300 dark:hover:text-sky-300"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={profileConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ansh Gangwar on LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 text-slate-600 transition-colors hover:border-sky-400/60 hover:text-sky-600 dark:border-slate-700/80 dark:text-slate-300 dark:hover:text-sky-300"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profileConfig.email}`}
              aria-label="Email Ansh Gangwar"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 text-slate-600 transition-colors hover:border-sky-400/60 hover:text-sky-600 dark:border-slate-700/80 dark:text-slate-300 dark:hover:text-sky-300"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-400/10 px-3 py-2 font-mono text-xs font-medium text-sky-700 transition-all hover:border-sky-400/70 hover:-translate-y-0.5 dark:text-sky-300"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400">
          <p className="font-mono text-slate-600 dark:text-slate-300">
            {profileConfig.footer.tagline}
          </p>
          <p>
            © {year} {profileConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
